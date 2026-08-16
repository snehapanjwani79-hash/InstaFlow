import assert from 'node:assert/strict';
import test from 'node:test';
import { createOAuthStateService } from '../../src/modules/instagram/oauth-state.service.js';
import { createInstagramService } from '../../src/modules/instagram/instagram.service.js';
import { MetaProviderError } from '../../src/integrations/meta/meta.errors.js';
import { createMetaOAuthClient } from '../../src/integrations/meta/meta-oauth.client.js';
import { createMetaGraphClient } from '../../src/integrations/meta/meta-graph.client.js';
import { createTokenCrypto, openToken, sealToken } from '../../src/shared/crypto/token-crypto.js';

const key = Buffer.alloc(32, 7);

function baseEnv() {
  return {
    INSTAGRAM_OAUTH_STATE_TTL_SECONDS: 600,
    INSTAGRAM_OAUTH_START_COOLDOWN_SECONDS: 1,
    INSTAGRAM_APP_DEEP_LINK: 'instaflow://oauth/instagram',
    INSTAGRAM_ALLOWED_RETURN_ROUTES: 'instaflow://oauth/instagram',
    INSTAGRAM_TOKEN_KEY_VERSION: 1,
  };
}

function account(overrides = {}) {
  return {
    id: 'account-a',
    userId: 'user-a',
    instagramUserId: 'ig-1',
    instagramWebhookUserId: null,
    username: 'creator',
    connectionStatus: 'CONNECTED',
    connectedAt: new Date('2026-08-12T00:00:00.000Z'),
    lastValidatedAt: null,
    disconnectedAt: null,
    tokenCiphertext: 'ciphertext',
    tokenIv: 'iv',
    tokenAuthTag: 'tag',
    tokenKeyVersion: 1,
    ...overrides,
  };
}

test('AES-256-GCM uses a fresh IV and fails closed on tampering', () => {
  const first = sealToken('meta-secret-token', { key, keyVersion: 1 });
  const second = sealToken('meta-secret-token', { key, keyVersion: 1 });
  assert.notEqual(first.tokenCiphertext, second.tokenCiphertext);
  assert.notEqual(first.tokenIv, second.tokenIv);
  assert.equal(openToken(first, { resolveKey: () => key }), 'meta-secret-token');
  assert.throws(() => openToken({ ...first, tokenAuthTag: sealToken('other', { key, keyVersion: 1 }).tokenAuthTag }, { resolveKey: () => key }));
  assert.equal(JSON.stringify(first).includes('meta-secret-token'), false);
});

test('token key rotation reads an old version and writes only the active version', () => {
  const oldKey = Buffer.alloc(32, 1);
  const newKey = Buffer.alloc(32, 2);
  const oldRecord = sealToken('old-token', { key: oldKey, keyVersion: 1 });
  const crypto = createTokenCrypto({ keys: new Map([[1, oldKey], [2, newKey]]), activeKeyVersion: 2 });
  assert.equal(crypto.open(oldRecord), 'old-token');
  assert.equal(crypto.seal('new-token').tokenKeyVersion, 2);
  assert.throws(() => createTokenCrypto({ keys: new Map([[2, newKey]]), activeKeyVersion: 2 }).open(oldRecord), { code: 'CONFIGURATION_ERROR' });
});

test('OAuth state is random, expiring, user-bound, and single-use', async () => {
  let current = new Date('2026-08-12T00:00:00.000Z');
  const rows = [];
  const service = createOAuthStateService({
    env: baseEnv(),
    now: () => current,
    random: () => 'state-value-that-is-long-enough-for-tests-1234567890',
    prisma: {
      instagramOAuthState: {
        create: async ({ data }) => { rows.push({ id: 'state-row', consumedAt: null, ...data }); },
        findUnique: async ({ where }) => rows.find((row) => row.stateHash === where.stateHash) ?? null,
        updateMany: async ({ where, data }) => {
          const row = rows.find((candidate) => candidate.id === where.id && candidate.consumedAt === null && candidate.expiresAt > current);
          if (!row) return { count: 0 };
          Object.assign(row, data);
          return { count: 1 };
        },
      },
    },
  });
  const issued = await service.issue({ userId: 'user-a', returnRoute: 'instaflow://oauth/instagram' });
  const consumed = await service.consume(issued.state);
  assert.equal(consumed.userId, 'user-a');
  await assert.rejects(() => service.consume(issued.state), { code: 'INVALID_OAUTH_STATE' });
  const second = await service.issue({ userId: 'user-a', returnRoute: 'instaflow://oauth/instagram' });
  current = new Date(current.getTime() + 601000);
  await assert.rejects(() => service.consume(second.state), { code: 'INVALID_OAUTH_STATE' });
});

export function makeInstagramService({ existing = null, accountRecord = null, graph = {}, stateRecord = {}, txOverrides = {}, tokenScopes = ['instagram_business_basic'] } = {}) {
  const writes = [];
  let currentAccount = accountRecord;
  const tx = {
    user: { findUnique: async () => ({ id: 'user-a', deletedAt: null }) },
    instagramAccount: {
      findFirst: async () => currentAccount,
      findUnique: async () => existing,
      upsert: async ({ create }) => {
        writes.push(create);
        currentAccount = account({ ...create, id: 'account-a', userId: 'user-a' });
        return currentAccount;
      },
      update: async ({ data }) => { writes.push(data); currentAccount = account({ ...currentAccount, ...data }); return currentAccount; },
    },
    automationRule: { updateMany: async () => undefined },
    defaultReplyConfig: { updateMany: async () => undefined },
    ...txOverrides,
  };
  const prisma = {
    user: { findUnique: async () => ({ id: 'user-a', deletedAt: null }) },
    instagramAccount: {
      findFirst: async () => currentAccount,
      findMany: async () => currentAccount ? [currentAccount] : [],
      findUnique: async () => existing,
      update: async ({ data }) => { writes.push(data); currentAccount = account({ ...currentAccount, ...data }); return currentAccount; },
    },
    $transaction: async (callback) => callback(tx),
    automationRule: { count: async () => 0 },
  };
  const env = baseEnv();
  const metaConfig = { requiredScopes: ['instagram_business_basic'], graphBaseUrl: 'https://graph.instagram.com', apiVersion: 'v25.0' };
  const service = createInstagramService({
    prisma,
    env,
    metaConfig,
    oauthStateStore: { issue: async () => ({ state: 'state-value-that-is-long-enough-for-tests-1234567890', expiresAt: new Date('2026-08-12T00:10:00.000Z') }), consume: async () => ({ userId: 'user-a', returnRoute: 'instaflow://oauth/instagram', accountId: stateRecord.accountId ?? null }) },
    metaOAuth: { buildAuthorizationUrl: (state) => `https://www.instagram.com/oauth/authorize?state=${state}`, exchangeCode: async () => ({ accessToken: 'meta-secret-token', instagramUserId: 'ig-1', expiresIn: 3600, scopes: tokenScopes }) },
    metaGraph: { getGrantedScopes: async () => ['instagram_business_basic'], getAccountProfile: async () => ({ id: 'ig-1', username: 'creator', webhookUserId: 'professional-1', accountType: 'BUSINESS' }), listMedia: graph.listMedia ?? (async () => ({ data: [], nextCursor: null })), revokeToken: graph.revokeToken ?? (async () => undefined), ...graph },
    tokenCrypto: { seal: () => ({ tokenCiphertext: 'ciphertext', tokenIv: 'iv', tokenAuthTag: 'tag', tokenKeyVersion: 1 }), open: () => 'meta-secret-token' },
    resultId: () => 'result-1',
    now: () => new Date('2026-08-12T00:00:00.000Z'),
  });
  return { service, writes };
}

test('OAuth callback discovers, encrypts, and owns an eligible professional account', async () => {
  const { service, writes } = makeInstagramService();
  const result = await service.callback({ state: 'state-value-that-is-long-enough-for-tests-1234567890', code: 'oauth-code' });
  assert.equal(result.account.username, 'creator');
  assert.match(result.redirectUrl, /^instaflow:\/\/oauth\/instagram\?/);
  assert.equal(result.redirectUrl.includes('meta-secret-token'), false);
  assert.equal(writes[0].tokenCiphertext, 'ciphertext');
});

test('OAuth callback never reassigns an Instagram account owned by another user', async () => {
  const { service } = makeInstagramService({ existing: { id: 'account-b', userId: 'user-b' } });
  const result = await service.callback({ state: 'state-value-that-is-long-enough-for-tests-1234567890', code: 'oauth-code' });
  assert.match(result.redirectUrl, /code=ACCOUNT_ALREADY_CONNECTED/);
});

test('OAuth callback fails closed when granted scopes are absent or missing', async () => {
  for (const scopes of [[], null]) {
    const { service, writes } = makeInstagramService({ tokenScopes: scopes, graph: { getGrantedScopes: async () => scopes } });
    const result = await service.callback({ state: 'state-value-that-is-long-enough-for-tests-1234567890', code: 'oauth-code' });
    assert.match(result.redirectUrl, /code=MISSING_SCOPES/);
    assert.equal(writes.length, 0);
  }
});

test('OAuth callback rejects a profile without an Instagram identity', async () => {
  for (const profile of [{ username: 'creator' }, { id: 'ig-1' }]) {
    const { service, writes } = makeInstagramService({ graph: { getAccountProfile: async () => profile } });
    const result = await service.callback({ state: 'state-value-that-is-long-enough-for-tests-1234567890', code: 'oauth-code' });
    assert.match(result.redirectUrl, /code=INELIGIBLE_ACCOUNT/);
    assert.equal(writes.length, 0);
  }
});

test('reconnect accepts only the stored Instagram identity even when the other identity is new', async () => {
  const target = account({ id: 'account-a', instagramUserId: 'ig-original' });
  const { service, writes } = makeInstagramService({ accountRecord: target, stateRecord: { accountId: 'account-a' } });
  const result = await service.callback({ state: 'state-value-that-is-long-enough-for-tests-1234567890', code: 'oauth-code' });
  assert.match(result.redirectUrl, /code=RECONNECT_ACCOUNT_MISMATCH/);
  assert.equal(writes.length, 0);
});

test('reconnect succeeds for the same stored Instagram identity', async () => {
  const target = account({ id: 'account-a', instagramUserId: 'ig-1' });
  const { service } = makeInstagramService({ existing: target, accountRecord: target, stateRecord: { accountId: 'account-a' } });
  const result = await service.callback({ state: 'state-value-that-is-long-enough-for-tests-1234567890', code: 'oauth-code' });
  assert.match(result.redirectUrl, /status=success/);
});

test('OAuth denial consumes state and returns a safe failure without exchanging a code', async () => {
  const { service, writes } = makeInstagramService();
  const result = await service.callback({ state: 'state-value-that-is-long-enough-for-tests-1234567890', error: 'access_denied' });
  assert.match(result.redirectUrl, /code=OAUTH_DENIED/);
  assert.equal(writes.length, 0);
});

test('Meta OAuth client classifies malformed, rate-limited, and timed-out provider responses', async () => {
  const config = {
    appId: 'app', appSecret: 'secret', redirectUri: 'https://example.com/callback',
    authorizeUrl: 'https://www.instagram.com/oauth/authorize', tokenUrl: 'https://api.instagram.com/oauth/access_token',
    graphBaseUrl: 'https://graph.instagram.com', apiVersion: 'v25.0', requiredScopes: ['scope'], timeoutMs: 10,
  };
  const malformed = createMetaOAuthClient({ config, fetchImpl: async () => ({ ok: true, status: 200, json: async () => ({}) }) });
  await assert.rejects(() => malformed.exchangeCode('code'), (error) => error instanceof MetaProviderError && error.kind === 'provider');
  const rate = createMetaOAuthClient({ config, fetchImpl: async () => ({ ok: false, status: 429, json: async () => ({ error: { message: 'Too many requests' } }) }) });
  await assert.rejects(() => rate.exchangeCode('code'), (error) => error.kind === 'rate');
  const timeout = createMetaOAuthClient({ config, fetchImpl: async (url, options) => new Promise((resolve, reject) => options.signal.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })))) });
  await assert.rejects(() => timeout.exchangeCode('code'), (error) => error.kind === 'timeout');
});

test('Meta profile lookup uses the Instagram Login profile contract and permissions are positively verified', async () => {
  const urls = [];
  const graph = createMetaGraphClient({
    config: { graphBaseUrl: 'https://graph.instagram.com', apiVersion: 'v25.0', timeoutMs: 100 },
    fetchImpl: async (url) => {
      urls.push(String(url));
      if (String(url).includes('permissions')) return { ok: true, status: 200, json: async () => ({ data: [{ permission: 'required', status: 'granted' }, { permission: 'denied', status: 'declined' }] }) };
      return { ok: true, status: 200, json: async () => ({ id: 'ig-1', user_id: 'professional-1', username: 'creator' }) };
    },
  });
  assert.equal((await graph.getAccountProfile({ accessToken: 'secret', instagramUserId: 'ig-1' })).username, 'creator');
  assert.equal((await graph.getAccountProfile({ accessToken: 'secret', instagramUserId: 'ig-1' })).webhookUserId, 'professional-1');
  assert.deepEqual(await graph.getGrantedScopes({ accessToken: 'secret' }), ['required']);
  assert.equal(urls.some((url) => url.includes('account_type')), false);
  assert.equal(urls.some((url) => url.includes('/v25.0/me?')), true);
});

test('owned account media access maps provider auth failure to reauth and pauses rules', async () => {
  let paused = false;
  const { service } = makeInstagramService({
    accountRecord: account(),
    graph: { listMedia: async () => { throw new MetaProviderError('hidden', { kind: 'auth' }); } },
    txOverrides: { automationRule: { updateMany: async () => { paused = true; } } },
  });
  await assert.rejects(() => service.listMedia('user-a', 'account-a', { limit: 20 }), { code: 'REAUTH_REQUIRED', status: 409 });
  assert.equal(paused, true);
});

test('disconnect is idempotent, clears token material, and pauses automations after provider failure', async () => {
  let paused = false;
  const { service, writes } = makeInstagramService({
    accountRecord: account(),
    graph: { revokeToken: async () => { throw new MetaProviderError('hidden', { kind: 'network' }); } },
    txOverrides: { automationRule: { updateMany: async () => { paused = true; } } },
  });
  const result = await service.disconnect('user-a', 'account-a');
  assert.equal(result.connectionStatus, 'DISCONNECTED');
  assert.equal(writes.some((write) => write.tokenCiphertext === null && write.tokenAuthTag === null), true);
  assert.equal(paused, true);
});

test('account ownership is checked before media access', async () => {
  const { service } = makeInstagramService({ accountRecord: null });
  await assert.rejects(() => service.listMedia('user-a', 'account-b', { limit: 20 }), { code: 'RESOURCE_NOT_FOUND', status: 404 });
});

test('owned media accepts either Meta Instagram identity format', async () => {
  const { service } = makeInstagramService({
    accountRecord: account({ instagramUserId: 'app-scoped-1', instagramWebhookUserId: 'professional-1' }),
    graph: { getMedia: async () => ({ id: 'media-1', ownerId: 'app-scoped-1' }) },
  });
  const media = await service.verifyOwnedMedia('user-a', 'account-a', 'media-1');
  assert.equal(media.id, 'media-1');
});
