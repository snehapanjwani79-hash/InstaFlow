import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import test from 'node:test';
import { verifyMetaSignature } from '../../src/modules/webhooks/meta-signature.js';
import { normalizeMetaEvents } from '../../src/modules/webhooks/meta-event-normalizer.js';
import { createMetaWebhookService } from '../../src/modules/webhooks/meta-webhook.service.js';
import { evaluateAutomation } from '../../src/workers/rule-engine.js';
import { createMetaMessagingClient, MetaSendError } from '../../src/integrations/meta/meta-messaging.client.js';
import { createMetaWebhookController } from '../../src/modules/webhooks/meta-webhook.controller.js';
import { createInstagramEventProcessor } from '../../src/workers/instagram.processor.js';

const secret = 'test-webhook-secret-that-is-long-enough';

function sign(body) {
  return `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`;
}

test('Meta signature verification uses exact raw bytes and rejects missing, malformed, or changed input', () => {
  const body = Buffer.from('{"entry":[]}');
  assert.equal(verifyMetaSignature(body, sign(body), secret), true);
  assert.equal(verifyMetaSignature(Buffer.from('{"entry":[] }'), sign(body), secret), false);
  assert.equal(verifyMetaSignature(body, undefined, secret), false);
  assert.equal(verifyMetaSignature(body, 'sha256=bad', secret), false);
});

test('webhook GET verification returns the exact challenge only for matching mode and token', () => {
  const controller = createMetaWebhookController({ service: {}, config: { META_WEBHOOK_VERIFY_TOKEN: secret } });
  const sent = [];
  const response = { status(code) { sent.push(code); return this; }, type() { return this; }, send(value) { sent.push(value); return this; } };
  controller.verify({ query: { 'hub.mode': 'subscribe', 'hub.verify_token': secret, 'hub.challenge': 'challenge-123' } }, response, (error) => { throw error; });
  assert.deepEqual(sent, [200, 'challenge-123']);
  let failure;
  controller.verify({ query: { 'hub.mode': 'subscribe', 'hub.verify_token': 'wrong', 'hub.challenge': 'challenge-123' } }, response, (error) => { failure = error; });
  assert.equal(failure.status, 403);
});

test('webhook POST verifies signature before parsing and durable ingestion', async () => {
  const body = Buffer.from(JSON.stringify({ entry: [] }));
  let ingested = false;
  const controller = createMetaWebhookController({ service: { ingest: async () => { ingested = true; } }, config: { META_APP_SECRET: secret } });
  const response = { statusCode: null, status(code) { this.statusCode = code; return this; }, json(value) { this.value = value; return this; } };
  await controller.ingest({ body, get: () => sign(body) }, response, (error) => { throw error; });
  assert.equal(response.statusCode, 200);
  assert.equal(ingested, false);
  let failure;
  await controller.ingest({ body, get: () => undefined }, response, (error) => { failure = error; });
  assert.equal(failure.code, 'INVALID_WEBHOOK_SIGNATURE');
});

test('comment and message fixtures normalize into bounded versioned internal events', () => {
  const payload = {
    object: 'instagram',
    entry: [{
      id: 'ig-1',
      time: 10,
      changes: [{ field: 'comments', value: { id: 'comment-1', text: ' Guide ', from: { id: 'sender-1' }, media: { id: 'post-1' } } }],
      messaging: [{ sender: { id: 'sender-2' }, recipient: { id: 'ig-1' }, timestamp: 11, message: { mid: 'message-1', text: 'Hello' } }],
    }],
  };
  const events = normalizeMetaEvents(payload);
  assert.equal(events.length, 2);
  assert.deepEqual(events.map((event) => event.eventType), ['COMMENT_CREATED', 'MESSAGE_RECEIVED']);
  assert.equal(events[0].normalizedPayload.commentId, 'comment-1');
  assert.equal(events[1].normalizedPayload.senderId, 'sender-2');
  assert.equal(JSON.stringify(events).includes('signature'), false);
});

test('unsupported signed event shapes are safely ignored while malformed supported events fail', () => {
  assert.deepEqual(normalizeMetaEvents({ entry: [{ id: 'ig-1', changes: [{ field: 'mentions', value: {} }] }] }), []);
  assert.throws(() => normalizeMetaEvents({ entry: [{ id: 'ig-1', changes: [{ field: 'comments', value: { id: 'c' } }] }] }), { code: 'BAD_REQUEST' });
  assert.throws(() => normalizeMetaEvents({ nope: true }), { code: 'BAD_REQUEST' });
});

test('durable ingestion reuses the database identity and processes a duplicate only once', async () => {
  const rows = new Map();
  const processed = [];
  const prisma = {
    webhookEvent: {
      upsert: async ({ where, create, update }) => {
        const key = JSON.stringify(where.eventType_externalAccountId_externalEventId);
        const existing = rows.get(key);
        if (existing) {
          existing.deliveryCount += update.deliveryCount.increment;
          return existing;
        }
        const row = { id: '11111111-1111-4111-8111-111111111111', deliveryCount: 1, status: 'RECEIVED', ...create };
        rows.set(key, row);
        return row;
      },
    },
  };
  const service = createMetaWebhookService({ prisma, processEvent: async (job) => {
    processed.push(job);
    [...rows.values()][0].status = 'PROCESSED';
  } });
  const event = { eventType: 'COMMENT_CREATED', externalAccountId: 'ig-1', externalEventId: 'c-1', payloadVersion: 1, normalizedPayload: {} };
  await service.ingest([event]);
  await service.ingest([event]);
  assert.equal(rows.size, 1);
  assert.equal([...rows.values()][0].deliveryCount, 2);
  assert.equal(processed.length, 1);
  assert.equal(processed[0].webhookEventId, '11111111-1111-4111-8111-111111111111');
});

test('comment keyword takes precedence over all-comments with exact canonical matching', () => {
  const rules = [
    { id: 'all', status: 'ACTIVE', triggerType: 'ALL_COMMENTS', postId: 'post-1', replyMessage: 'all' },
    { id: 'keyword', status: 'ACTIVE', triggerType: 'COMMENT_KEYWORD', postId: 'post-1', keywordNormalized: 'guide now', replyMessage: 'keyword' },
  ];
  const decision = evaluateAutomation({ event: { eventType: 'COMMENT_CREATED', postId: 'post-1', text: ' ＧＵＩＤＥ\tNow ' }, rules });
  assert.equal(decision.ruleId, 'keyword');
  assert.equal(evaluateAutomation({ event: { eventType: 'COMMENT_CREATED', postId: 'post-1', text: 'other' }, rules }).ruleId, 'all');
});

test('account-wide comment rules match any post and specific rules win on their post', () => {
  const rules = [
    { id: 'all-post-keyword', status: 'ACTIVE', triggerType: 'COMMENT_KEYWORD', postId: null, keywordNormalized: 'guide', replyMessage: 'account-wide' },
    { id: 'specific-keyword', status: 'ACTIVE', triggerType: 'COMMENT_KEYWORD', postId: 'post-1', keywordNormalized: 'guide', replyMessage: 'specific' },
    { id: 'all-post-comments', status: 'ACTIVE', triggerType: 'ALL_COMMENTS', postId: null, replyMessage: 'all posts' },
  ];
  assert.equal(evaluateAutomation({ event: { eventType: 'COMMENT_CREATED', postId: 'post-1', text: 'guide' }, rules }).ruleId, 'specific-keyword');
  assert.equal(evaluateAutomation({ event: { eventType: 'COMMENT_CREATED', postId: 'post-2', text: 'guide' }, rules }).ruleId, 'all-post-keyword');
  assert.equal(evaluateAutomation({ event: { eventType: 'COMMENT_CREATED', postId: 'post-2', text: 'other' }, rules }).ruleId, 'all-post-comments');
});

test('DM keyword takes precedence over fallback and cooldown produces an explicit skip', () => {
  const rules = [{ id: 'dm', status: 'ACTIVE', triggerType: 'DM_KEYWORD', keywordNormalized: 'hello', replyMessage: 'keyword' }];
  const fallback = { id: 'fallback', enabled: true, replyMessage: 'fallback' };
  assert.equal(evaluateAutomation({ event: { eventType: 'MESSAGE_RECEIVED', text: ' HELLO ' }, rules, defaultReply: fallback }).ruleId, 'dm');
  assert.equal(evaluateAutomation({ event: { eventType: 'MESSAGE_RECEIVED', text: 'other' }, rules, defaultReply: fallback, cooldownAvailable: false }).type, 'SKIPPED_COOLDOWN');
  assert.equal(evaluateAutomation({ event: { eventType: 'MESSAGE_RECEIVED', text: 'other' }, rules, defaultReply: { ...fallback, enabled: false } }).type, 'NO_RULE_MATCH');
});

test('worker atomically claims a durable event, records no-match once, and ignores duplicate attempts', async () => {
  const event = {
    id: '11111111-1111-4111-8111-111111111111',
    eventType: 'MESSAGE_RECEIVED',
    externalAccountId: 'ig-1',
    status: 'RECEIVED',
    normalizedPayload: { schemaVersion: 1, messageId: 'm-1', senderId: 'sender-1', recipientId: 'ig-1', text: 'unknown', timestamp: null },
  };
  const executions = [];
  let providerCalls = 0;
  const tx = {
    executionLog: { upsert: async ({ create }) => executions.push(create) },
    webhookEvent: { update: async ({ data }) => Object.assign(event, data) },
  };
  const prisma = {
    webhookEvent: {
      findUnique: async () => event,
      updateMany: async () => {
        if (event.status !== 'RECEIVED') return { count: 0 };
        event.status = 'PROCESSING';
        return { count: 1 };
      },
    },
    instagramAccount: { findFirst: async () => ({ id: 'account-1', instagramUserId: 'ig-1', instagramWebhookUserId: null, connectionStatus: 'CONNECTED' }) },
    automationRule: { findMany: async () => [] },
    defaultReplyConfig: { findUnique: async () => null },
    $transaction: async (callback) => callback(tx),
  };
  const processEvent = createInstagramEventProcessor({
    prisma,
    env: { INSTAGRAM_ACCOUNT_RATE_LIMIT_MAX: 20, INSTAGRAM_ACCOUNT_RATE_LIMIT_WINDOW_SECONDS: 60 },
    tokenCrypto: { open: () => 'secret' },
    messaging: { sendMessage: async () => { providerCalls += 1; } },
  });
  const job = { schemaVersion: 1, webhookEventId: event.id, eventType: event.eventType };
  await processEvent(job);
  await processEvent(job);
  assert.equal(event.status, 'PROCESSED');
  assert.equal(executions.length, 1);
  assert.equal(executions[0].status, 'NO_RULE_MATCH');
  assert.equal(providerCalls, 0);
});

test('worker resolves the professional webhook identity and sends the private reply through that identity', async () => {
  const event = {
    id: '22222222-2222-4222-8222-222222222222',
    eventType: 'COMMENT_CREATED',
    externalAccountId: 'professional-1',
    status: 'RECEIVED',
    normalizedPayload: { schemaVersion: 1, commentId: 'comment-1', postId: 'post-1', senderId: 'sender-1', text: 'LINK', timestamp: null },
  };
  const sent = [];
  const tx = {
    executionLog: {
      upsert: async () => undefined,
      update: async () => undefined,
    },
    webhookEvent: { update: async ({ data }) => Object.assign(event, data) },
  };
  const prisma = {
    webhookEvent: {
      findUnique: async () => event,
      updateMany: async () => { if (event.status !== 'RECEIVED') return { count: 0 }; event.status = 'PROCESSING'; return { count: 1 }; },
    },
    instagramAccount: {
      findFirst: async ({ where }) => {
        assert.deepEqual(where.OR, [{ instagramWebhookUserId: 'professional-1' }, { instagramUserId: 'professional-1' }]);
        return { id: 'account-1', instagramUserId: 'app-scoped-1', instagramWebhookUserId: 'professional-1', connectionStatus: 'CONNECTED' };
      },
    },
    executionLog: { upsert: async () => undefined },
    automationRule: { findMany: async () => [{ id: 'rule-1', status: 'ACTIVE', triggerType: 'COMMENT_KEYWORD', postId: 'post-1', keywordNormalized: 'link', replyMessage: 'Hello' }] },
    defaultReplyConfig: { findUnique: async () => null },
    $transaction: async (callback) => callback(tx),
  };
  await createInstagramEventProcessor({
    prisma,
    env: { INSTAGRAM_ACCOUNT_RATE_LIMIT_MAX: 20, INSTAGRAM_ACCOUNT_RATE_LIMIT_WINDOW_SECONDS: 60 },
    tokenCrypto: { open: () => 'secret' },
    messaging: { sendPrivateReply: async (request) => { sent.push(request); return { messageId: 'message-1' }; } },
  })({ schemaVersion: 1, webhookEventId: event.id, eventType: event.eventType });
  assert.equal(sent[0].instagramUserId, 'professional-1');
  assert.equal(sent[0].commentId, 'comment-1');
  assert.equal(event.status, 'PROCESSED');
});

function response(status, payload, headers = {}) {
  return { ok: status >= 200 && status < 300, status, json: async () => payload, headers: { get: (name) => headers[name.toLowerCase()] ?? null } };
}

test('Meta messaging client maps success, rate limiting, auth, 5xx, and ambiguous timeout safely', async () => {
  const config = { graphBaseUrl: 'https://graph.instagram.com', apiVersion: 'v25.0', timeoutMs: 20 };
  let sentRequest;
  const success = createMetaMessagingClient({ config, fetchImpl: async (url, options) => {
    sentRequest = { url, body: JSON.parse(options.body) };
    return response(200, { message_id: 'message-1' });
  } });
  assert.equal((await success.sendPrivateReply({ accessToken: 'secret', instagramUserId: 'ig-1', commentId: 'c-1', message: 'Hi' })).messageId, 'message-1');
  assert.equal(sentRequest.url, 'https://graph.instagram.com/v25.0/ig-1/messages');
  assert.deepEqual(sentRequest.body.recipient, { comment_id: 'c-1' });

  for (const [status, payload, expected] of [
    [429, { error: { code: 4 } }, { retryable: true, kind: 'rate' }],
    [401, { error: { code: 190 } }, { retryable: false, kind: 'auth' }],
    [503, { error: { code: 2 } }, { retryable: true, kind: 'provider' }],
  ]) {
    const client = createMetaMessagingClient({ config, fetchImpl: async () => response(status, payload) });
    await assert.rejects(() => client.sendMessage({ accessToken: 'secret', instagramUserId: 'ig-1', recipientId: 'r-1', message: 'Hi' }), (error) => error instanceof MetaSendError && error.retryable === expected.retryable && error.kind === expected.kind);
  }

  const timeout = createMetaMessagingClient({ config, fetchImpl: async (url, options) => new Promise((resolve, reject) => options.signal.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })))) });
  await assert.rejects(() => timeout.sendPrivateReply({ accessToken: 'secret', commentId: 'c-1', message: 'Hi' }), (error) => error.ambiguous === true && error.retryable === false);
});
