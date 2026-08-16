import { randomUUID } from 'node:crypto';
import { prisma as defaultPrisma } from '../../config/db.js';
import { env as defaultEnv } from '../../config/env.js';
import { metaConfig as defaultMetaConfig } from '../../config/meta.js';
import { logger, safeError } from '../../config/logger.js';
import { createMetaOAuthClient } from '../../integrations/meta/meta-oauth.client.js';
import { createMetaGraphClient } from '../../integrations/meta/meta-graph.client.js';
import { mapMetaError } from '../../integrations/meta/meta.errors.js';
import { createTokenCrypto } from '../../shared/crypto/token-crypto.js';
import { conflict, invalidOAuthState, notFound, tooManyRequests, unauthorized } from '../../shared/errors/app.error.js';
import { oauthStateService as defaultOAuthStateService } from './oauth-state.service.js';
import { presentInstagramAccount, presentMedia } from './instagram.presenter.js';

const accountSafeSelect = {
  id: true,
  instagramUserId: true,
  instagramWebhookUserId: true,
  username: true,
  connectionStatus: true,
  connectedAt: true,
  lastValidatedAt: true,
  disconnectedAt: true,
};

function allowedRoutes(env) {
  return env.INSTAGRAM_ALLOWED_RETURN_ROUTES.split(',').map((route) => route.trim()).filter(Boolean);
}

function resolveReturnRoute(route, env) {
  const allowed = allowedRoutes(env);
  const candidate = route || env.INSTAGRAM_APP_DEEP_LINK;
  if (!allowed.includes(candidate)) throw conflict('The Instagram return route is not allowed.', 'INVALID_RETURN_ROUTE');
  return candidate;
}

function appendRedirect(route, params) {
  const url = new URL(route);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  return url.toString();
}

function callbackCode(error) {
  const code = error?.code;
  if (['REAUTH_REQUIRED', 'MISSING_SCOPES', 'INELIGIBLE_ACCOUNT', 'ACCOUNT_ALREADY_CONNECTED', 'RECONNECT_ACCOUNT_MISMATCH'].includes(code)) return code;
  if (code === 'META_PROVIDER_UNAVAILABLE' || code === 'SERVICE_UNAVAILABLE') return 'META_PROVIDER_UNAVAILABLE';
  if (code === 'CONFIGURATION_ERROR') return 'CONFIGURATION_ERROR';
  if (code === 'RATE_LIMITED') return 'META_RATE_LIMITED';
  return 'OAUTH_CALLBACK_FAILED';
}

function accountIsEligible(profile) {
  // Instagram Business Login only authorizes Professional accounts. Unlike
  // the older Facebook Login profile contract, its profile response may not
  // include `account_type`; identity plus username is the reliable contract.
  return Boolean(profile?.id && profile?.username);
}

export function createInstagramService({
  prisma = defaultPrisma,
  env = defaultEnv,
  metaConfig = defaultMetaConfig,
  oauthStateStore = defaultOAuthStateService,
  metaOAuth = createMetaOAuthClient({ config: metaConfig }),
  metaGraph = createMetaGraphClient({ config: metaConfig }),
  tokenCrypto = createTokenCrypto({ env }),
  now = () => new Date(),
  resultId = randomUUID,
} = {}) {
  const lastStarts = new Map();

  async function assertActiveUser(userId) {
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, deletedAt: true } });
    if (!user || user.deletedAt) throw unauthorized('This account is no longer active.');
  }

  async function assertOwnedAccount(userId, accountId) {
    const account = await prisma.instagramAccount.findFirst({ where: { id: accountId, userId } });
    if (!account) throw notFound('Instagram account was not found.');
    return account;
  }

  async function pauseRules(tx, accountId) {
    await tx.automationRule.updateMany({
      where: { instagramAccountId: accountId, status: { not: 'ARCHIVED' } },
      data: { status: 'PAUSED' },
    });
    await tx.defaultReplyConfig.updateMany({ where: { instagramAccountId: accountId }, data: { enabled: false } });
  }

  async function markReauth(accountId) {
    await prisma.$transaction(async (tx) => {
      await tx.instagramAccount.update({ where: { id: accountId }, data: { connectionStatus: 'REAUTH_REQUIRED' } });
      await pauseRules(tx, accountId);
    });
  }

  async function getUsableAccessToken(account) {
    const currentTime = now();
    if (account.tokenExpiresAt && account.tokenExpiresAt <= currentTime) {
      await markReauth(account.id);
      throw conflict('Instagram account requires reconnection.', 'REAUTH_REQUIRED');
    }

    let accessToken = tokenCrypto.open(account);
    const refreshWindowMs = 24 * 60 * 60 * 1000;
    if (account.tokenExpiresAt && account.tokenExpiresAt.getTime() - currentTime.getTime() <= refreshWindowMs && typeof metaOAuth.refreshToken === 'function') {
      const refreshed = await metaOAuth.refreshToken({ accessToken });
      const sealed = tokenCrypto.seal(refreshed.accessToken);
      const tokenExpiresAt = refreshed.expiresIn ? new Date(currentTime.getTime() + refreshed.expiresIn * 1000) : account.tokenExpiresAt;
      await prisma.instagramAccount.update({ where: { id: account.id }, data: { ...sealed, tokenExpiresAt, lastValidatedAt: currentTime } });
      accessToken = refreshed.accessToken;
    }
    return accessToken;
  }

  async function start({ userId, returnRoute, accountId = null }) {
    await assertActiveUser(userId);
    if (accountId) await assertOwnedAccount(userId, accountId);
    const lastStart = lastStarts.get(userId);
    if (lastStart && now().getTime() - lastStart < env.INSTAGRAM_OAUTH_START_COOLDOWN_SECONDS * 1000) {
      throw tooManyRequests('Instagram connection was started too recently.');
    }
    const safeRoute = resolveReturnRoute(returnRoute, env);
    const { state, expiresAt } = await oauthStateStore.issue({ userId, returnRoute: safeRoute, accountId });
    lastStarts.set(userId, now().getTime());
    return {
      authorizationUrl: metaOAuth.buildAuthorizationUrl(state),
      expiresAt,
    };
  }

  async function persistConnection({ stateRecord, token, profile }) {
    logger.debug({
      profileKeys: Object.keys(profile ?? {}),
      profileHasId: Boolean(profile?.id),
      profileHasUsername: Boolean(profile?.username),
      tokenHasInstagramUserId: Boolean(token?.instagramUserId),
      identityMatches: Boolean(profile?.id && token?.instagramUserId)
        && String(profile.id) === String(token.instagramUserId),
    }, 'Instagram profile validation');
    if (!accountIsEligible(profile)) throw conflict('The authorized Instagram account is not eligible.', 'INELIGIBLE_ACCOUNT');
    // `/me` is fetched with the newly issued Instagram user token, so its
    // profile ID is the authoritative identity for the persisted account.
    // Meta's code-exchange `user_id` can use a different identifier format.
    const requiredScopes = metaConfig.requiredScopes ?? [];
    // Instagram Login returns granted permissions with the authorization-code
    // exchange. Keep the graph lookup only as a compatibility fallback for
    // older/test clients that do not provide them.
    const grantedScopes = Array.isArray(token.scopes) && token.scopes.length > 0
      ? token.scopes
      : await metaGraph.getGrantedScopes({ accessToken: token.accessToken });
    if (!Array.isArray(grantedScopes) || requiredScopes.some((scope) => !grantedScopes.includes(scope))) {
      throw conflict('The required Instagram permissions were not granted.', 'MISSING_SCOPES');
    }
    const sealed = tokenCrypto.seal(token.accessToken);
    const currentTime = now();
    const tokenExpiresAt = token.expiresIn ? new Date(currentTime.getTime() + token.expiresIn * 1000) : null;
    const webhookUserId = profile.webhookUserId ? String(profile.webhookUserId) : null;

    return prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({ where: { id: stateRecord.userId }, select: { id: true, deletedAt: true } });
      if (!user || user.deletedAt) throw unauthorized('This account is no longer active.');
      if (stateRecord.accountId) {
        const reconnectTarget = await tx.instagramAccount.findFirst({
          where: { id: stateRecord.accountId, userId: stateRecord.userId },
          select: { id: true, instagramUserId: true },
        });
        if (!reconnectTarget || String(reconnectTarget.instagramUserId) !== String(profile.id)) {
          throw conflict('The reconnect target does not match the authorized account.', 'RECONNECT_ACCOUNT_MISMATCH');
        }
      }
      const existing = await tx.instagramAccount.findUnique({ where: { instagramUserId: String(profile.id) } });
      if (existing && existing.userId !== stateRecord.userId) throw conflict('This Instagram account is already connected to another user.', 'ACCOUNT_ALREADY_CONNECTED');
      if (stateRecord.accountId && existing?.id !== stateRecord.accountId) throw conflict('The reconnect target no longer matches the authorized account.', 'RECONNECT_ACCOUNT_MISMATCH');

      const account = await tx.instagramAccount.upsert({
        where: { instagramUserId: String(profile.id) },
        create: {
          userId: stateRecord.userId,
          instagramUserId: String(profile.id),
          instagramWebhookUserId: webhookUserId,
          username: profile.username,
          ...(webhookUserId ? { instagramWebhookUserId: webhookUserId } : {}),
          ...sealed,
          tokenExpiresAt,
          tokenScopes: grantedScopes,
          connectionStatus: 'CONNECTED',
          connectedAt: currentTime,
          lastValidatedAt: currentTime,
          disconnectedAt: null,
        },
        update: {
          username: profile.username,
          ...sealed,
          tokenExpiresAt,
          tokenScopes: grantedScopes,
          connectionStatus: 'CONNECTED',
          connectedAt: currentTime,
          lastValidatedAt: currentTime,
          disconnectedAt: null,
        },
        select: accountSafeSelect,
      });
      return account;
    });
  }

  async function callback(query) {
    const stateRecord = await oauthStateStore.consume(query.state);
    const successRedirect = (accountId) => appendRedirect(stateRecord.returnRoute, { status: 'success', result: resultId(), ...(accountId ? { account: accountId } : {}) });
    const failureRedirect = (code) => appendRedirect(stateRecord.returnRoute, { status: 'failure', result: resultId(), code });

    if (query.error) return { redirectUrl: failureRedirect('OAUTH_DENIED') };
    if (!query.code) return { redirectUrl: failureRedirect('OAUTH_CALLBACK_FAILED') };

    let stage = 'exchange';
    try {
      const token = await metaOAuth.exchangeCode(query.code);
      stage = 'profile';
      const profile = await metaGraph.getAccountProfile({ accessToken: token.accessToken, instagramUserId: token.instagramUserId });
      stage = 'persist';
      const account = await persistConnection({ stateRecord, token, profile });
      return { redirectUrl: successRedirect(account.id), account: presentInstagramAccount(account) };
    } catch (error) {
      const mapped = mapMetaError(error);
      logger.warn({ stage, error: safeError(error), mappedError: safeError(mapped) }, 'Instagram OAuth callback failed');
      return { redirectUrl: failureRedirect(callbackCode(mapped)) };
    }
  }

  return {
    start,
    callback,
    async listAccounts(userId, { cursor, limit }) {
      await assertActiveUser(userId);
      const accounts = await prisma.instagramAccount.findMany({
        where: { userId },
        select: accountSafeSelect,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
        take: limit + 1,
      });
      const hasMore = accounts.length > limit;
      return { accounts: accounts.slice(0, limit).map(presentInstagramAccount), nextCursor: hasMore ? accounts[limit - 1].id : null };
    },
    async reconnect(userId, accountId, options) {
      await assertOwnedAccount(userId, accountId);
      return start({ userId, accountId, ...options });
    },
    async disconnect(userId, accountId) {
      const account = await assertOwnedAccount(userId, accountId);
      if (account.connectionStatus !== 'DISCONNECTED') {
        if (account.tokenCiphertext && account.tokenIv && account.tokenAuthTag && account.tokenKeyVersion) {
          try {
            const accessToken = tokenCrypto.open(account);
            await metaGraph.revokeToken({ accessToken });
          } catch (error) {
            logger.warn({ error: safeError(error), accountId }, 'Instagram token revocation failed; local disconnect will continue');
          }
        }
        const currentTime = now();
        await prisma.$transaction(async (tx) => {
          await tx.instagramAccount.update({
            where: { id: accountId },
            data: {
              connectionStatus: 'DISCONNECTED',
              tokenCiphertext: null,
              tokenIv: null,
              tokenAuthTag: null,
              tokenKeyVersion: null,
              tokenExpiresAt: null,
              tokenScopes: [],
              disconnectedAt: currentTime,
            },
            select: accountSafeSelect,
          });
          await pauseRules(tx, accountId);
        });
      }
      const disconnected = await prisma.instagramAccount.findFirst({ where: { id: accountId, userId }, select: accountSafeSelect });
      return presentInstagramAccount(disconnected);
    },
    async listMedia(userId, accountId, { cursor, limit }) {
      const account = await assertOwnedAccount(userId, accountId);
      if (account.connectionStatus !== 'CONNECTED') throw conflict('Instagram account requires reconnection.', 'REAUTH_REQUIRED');
      let accessToken;
      try {
        accessToken = await getUsableAccessToken(account);
        const media = await metaGraph.listMedia({ accessToken, instagramUserId: account.instagramWebhookUserId ?? account.instagramUserId, limit, after: cursor });
        await prisma.instagramAccount.update({ where: { id: accountId }, data: { lastValidatedAt: now() } });
        return { media: media.data.map(presentMedia), nextCursor: media.nextCursor ?? null };
      } catch (error) {
        if (error?.kind === 'auth' || error?.code === 'REAUTH_REQUIRED') await markReauth(accountId);
        throw mapMetaError(error);
      } finally {
        accessToken = undefined;
      }
    },
    async verifyOwnedMedia(userId, accountId, mediaId) {
      const account = await assertOwnedAccount(userId, accountId);
      if (account.connectionStatus !== 'CONNECTED') throw conflict('Instagram account requires reconnection.', 'REAUTH_REQUIRED');
      let accessToken;
      try {
        accessToken = await getUsableAccessToken(account);
        const media = await metaGraph.getMedia({ accessToken, mediaId });
        const ownedInstagramIds = new Set([
          account.instagramUserId,
          account.instagramWebhookUserId,
        ].filter(Boolean).map(String));
        if (!media?.id || String(media.id) !== String(mediaId) || !ownedInstagramIds.has(String(media.ownerId))) {
          throw notFound('Instagram post was not found for this account.');
        }
        return presentMedia(media);
      } catch (error) {
        if (error?.code === 'RESOURCE_NOT_FOUND') throw error;
        if (error?.kind === 'auth' || error?.code === 'REAUTH_REQUIRED') await markReauth(accountId);
        throw mapMetaError(error);
      } finally {
        accessToken = undefined;
      }
    },
  };
}

export const instagramService = createInstagramService();
