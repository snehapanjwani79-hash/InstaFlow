import { prisma as defaultPrisma } from '../config/db.js';
import { env as defaultEnv } from '../config/env.js';
import { metaConfig as defaultMetaConfig } from '../config/meta.js';
import { createTokenCrypto } from '../shared/crypto/token-crypto.js';
import { createMetaMessagingClient } from '../integrations/meta/meta-messaging.client.js';
import { instagramJobSchema } from '../queues/instagram.jobs.js';
import { evaluateAutomation } from './rule-engine.js';
import { cooldownService as defaultCooldownService } from './cooldown.service.js';
import { enforceAccountRateLimit } from './account-rate-limiter.js';
import { z } from 'zod';

const commentPayloadSchema = z.object({
  schemaVersion: z.literal(1),
  commentId: z.string().min(1),
  postId: z.string().min(1),
  senderId: z.string().min(1),
  text: z.string().min(1).max(5000),
  timestamp: z.union([z.string(), z.number()]).nullable(),
}).strict();
const messagePayloadSchema = z.object({
  schemaVersion: z.literal(1),
  messageId: z.string().min(1),
  senderId: z.string().min(1),
  recipientId: z.string().min(1),
  text: z.string().min(1).max(5000),
  timestamp: z.union([z.string(), z.number()]).nullable(),
}).strict();

function safeFailure(error) {
  if (error?.code === 'CONFIGURATION_ERROR' || /encrypted token/i.test(String(error?.message ?? ''))) return { code: 'TOKEN_DECRYPT_FAILED', message: 'Stored Instagram authorization could not be opened.', retry: false, reauth: true };
  if (error?.ambiguous) return { code: 'AMBIGUOUS_SEND', message: 'The provider send result could not be confirmed.', retry: false };
  if (error?.kind === 'auth') return { code: 'META_AUTH_INVALID', message: 'Instagram authorization is no longer valid.', retry: false, reauth: true };
  if (error?.retryable) return { code: 'RETRYABLE_PROVIDER_ERROR', message: 'Instagram is temporarily unavailable.', retry: true };
  return { code: 'META_SEND_REJECTED', message: 'Instagram rejected the outbound message.', retry: false };
}

export function createInstagramEventProcessor({
  prisma = defaultPrisma,
  env = defaultEnv,
  redis,
  tokenCrypto = createTokenCrypto({ env }),
  messaging = createMetaMessagingClient({ config: defaultMetaConfig }),
  cooldown = defaultCooldownService,
  now = () => new Date(),
} = {}) {
  async function finishWithoutSend(event, account, recipientId, status, source = {}) {
    const completedAt = now();
    await prisma.$transaction(async (tx) => {
      if (account) {
        await tx.executionLog.upsert({
          where: { webhookEventId: event.id },
          create: {
            webhookEventId: event.id,
            instagramAccountId: account.id,
            automationRuleId: source.ruleId ?? null,
            defaultReplyConfigId: source.defaultReplyConfigId ?? null,
            externalRecipientId: recipientId,
            status,
            completedAt,
            durationMs: 0,
          },
          update: { status, completedAt },
        });
      }
      await tx.webhookEvent.update({
        where: { id: event.id },
        data: { status: account ? 'PROCESSED' : 'IGNORED', processedAt: completedAt, lastErrorCode: null, lastErrorMessage: null },
      });
    });
  }

  async function markReauth(accountId) {
    await prisma.$transaction(async (tx) => {
      await tx.instagramAccount.update({ where: { id: accountId }, data: { connectionStatus: 'REAUTH_REQUIRED' } });
      await tx.automationRule.updateMany({ where: { instagramAccountId: accountId, status: 'ACTIVE' }, data: { status: 'PAUSED' } });
      await tx.defaultReplyConfig.updateMany({ where: { instagramAccountId: accountId }, data: { enabled: false } });
    });
  }

  return async function processInstagramEvent(jobData, { attemptNumber = 1 } = {}) {
    const job = instagramJobSchema.parse(jobData);
    const existing = await prisma.webhookEvent.findUnique({ where: { id: job.webhookEventId } });
    if (!existing || existing.eventType !== job.eventType) return;
    if (['PROCESSED', 'IGNORED'].includes(existing.status)) return;

    const claim = await prisma.webhookEvent.updateMany({
      where: {
        id: existing.id,
        OR: [
          { status: 'RECEIVED' },
          { status: 'FAILED', lastErrorCode: { startsWith: 'RETRYABLE_' } },
        ],
      },
      data: { status: 'PROCESSING', attemptCount: { increment: 1 }, processingStartedAt: now(), lastErrorCode: null, lastErrorMessage: null },
    });
    if (claim.count !== 1) return;

    const event = await prisma.webhookEvent.findUnique({ where: { id: existing.id } });
    const parsedPayload = (event.eventType === 'COMMENT_CREATED' ? commentPayloadSchema : messagePayloadSchema).safeParse(event.normalizedPayload);
    if (!parsedPayload.success) {
      await prisma.webhookEvent.update({
        where: { id: event.id },
        data: { status: 'IGNORED', processedAt: now(), lastErrorCode: 'INVALID_NORMALIZED_EVENT', lastErrorMessage: 'The normalized event contract is invalid.' },
      });
      return;
    }
    const payload = parsedPayload.data;
    const recipientId = payload.senderId;
    const account = await prisma.instagramAccount.findFirst({
      where: {
        OR: [
          { instagramWebhookUserId: event.externalAccountId },
          { instagramUserId: event.externalAccountId },
        ],
      },
    });
    if (!account) {
      await finishWithoutSend(event, null, recipientId, 'SKIPPED_POLICY');
      return;
    }
    if (account.connectionStatus !== 'CONNECTED') {
      await finishWithoutSend(event, account, recipientId, 'SKIPPED_POLICY');
      return;
    }

    const rules = await prisma.automationRule.findMany({
      where: {
        instagramAccountId: account.id,
        status: 'ACTIVE',
        ...(event.eventType === 'COMMENT_CREATED'
          ? {
            triggerType: { in: ['COMMENT_KEYWORD', 'ALL_COMMENTS'] },
            OR: [{ postId: payload.postId }, { postId: null }],
          }
          : { triggerType: 'DM_KEYWORD' }),
      },
    });
    const defaultReply = event.eventType === 'MESSAGE_RECEIVED'
      ? await prisma.defaultReplyConfig.findUnique({ where: { instagramAccountId: account.id } })
      : null;
    let decision = evaluateAutomation({ event: { ...payload, eventType: event.eventType }, rules, defaultReply, cooldownAvailable: true });

    if (decision.source === 'DEFAULT_REPLY') {
      const reserved = await cooldown.reserve({
        instagramAccountId: account.id,
        externalRecipientId: recipientId,
        cooldownSeconds: defaultReply.cooldownSeconds,
      });
      if (!reserved) decision = { type: 'SKIPPED_COOLDOWN', defaultReplyConfigId: defaultReply.id };
    }

    if (decision.type === 'NO_RULE_MATCH' || decision.type === 'SKIPPED_COOLDOWN' || decision.type === 'SKIPPED_POLICY') {
      await finishWithoutSend(event, account, recipientId, decision.type, decision);
      return;
    }

    const startedAt = now();
    await prisma.executionLog.upsert({
      where: { webhookEventId: event.id },
      create: {
        webhookEventId: event.id,
        instagramAccountId: account.id,
        automationRuleId: decision.ruleId ?? null,
        defaultReplyConfigId: decision.defaultReplyConfigId ?? null,
        externalRecipientId: recipientId,
        status: 'PROCESSING',
        attemptCount: 1,
        startedAt,
      },
      update: { status: 'PROCESSING', attemptCount: { increment: 1 }, errorCode: null, errorMessage: null },
    });

    try {
      if (redis) {
        await enforceAccountRateLimit(redis, account.id, {
          max: env.INSTAGRAM_ACCOUNT_RATE_LIMIT_MAX,
          windowSeconds: env.INSTAGRAM_ACCOUNT_RATE_LIMIT_WINDOW_SECONDS,
        });
      }
      const accessToken = tokenCrypto.open(account);
      const providerAccountId = account.instagramWebhookUserId ?? account.instagramUserId;
      const result = event.eventType === 'COMMENT_CREATED'
        ? await messaging.sendPrivateReply({ accessToken, instagramUserId: providerAccountId, commentId: payload.commentId, message: decision.message, linkUrl: decision.linkUrl })
        : await messaging.sendMessage({ accessToken, instagramUserId: providerAccountId, recipientId, message: decision.message, linkUrl: decision.linkUrl });
      const completedAt = now();
      await prisma.$transaction(async (tx) => {
        await tx.executionLog.update({
          where: { webhookEventId: event.id },
          data: { status: 'SENT', metaMessageId: result.messageId, completedAt, durationMs: Math.max(0, completedAt - startedAt) },
        });
        await tx.webhookEvent.update({ where: { id: event.id }, data: { status: 'PROCESSED', processedAt: completedAt } });
      });
      if (decision.source === 'DEFAULT_REPLY') await cooldown.markSent({ instagramAccountId: account.id, externalRecipientId: recipientId });
    } catch (error) {
      const failure = safeFailure(error);
      if (failure.retry && attemptNumber >= 3) {
        failure.retry = false;
        failure.code = 'PROVIDER_RETRY_EXHAUSTED';
        failure.message = 'Instagram remained unavailable after bounded retries.';
      }
      const completedAt = now();
      await prisma.$transaction(async (tx) => {
        await tx.executionLog.update({
          where: { webhookEventId: event.id },
          data: { status: 'FAILED', errorCode: failure.code, errorMessage: failure.message, completedAt, durationMs: Math.max(0, completedAt - startedAt) },
        });
        await tx.webhookEvent.update({
          where: { id: event.id },
          data: { status: 'FAILED', processedAt: failure.retry ? null : completedAt, lastErrorCode: failure.code, lastErrorMessage: failure.message },
        });
      });
      if (failure.reauth) await markReauth(account.id);
      if (failure.retry) {
        if (Number.isFinite(error?.retryAfterMs) && error.retryAfterMs > 0) jobData.retryAfterMs = error.retryAfterMs;
        throw error;
      }
    }
  };
}
