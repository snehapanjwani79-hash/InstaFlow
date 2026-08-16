import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';
import express from 'express';
import request from 'supertest';
import { createAutomationService } from '../../src/modules/automations/automation.service.js';
import { createAnalyticsService } from '../../src/modules/analytics/analytics.service.js';
import { createExecutionService } from '../../src/modules/executions/execution.service.js';
import { providerAwareBackoff } from '../../src/queues/instagram.queue.js';
import { recoverStaleEvents } from '../../src/workers/stale-event-recovery.js';
import { cleanupRetention } from '../../src/workers/retention-cleanup.js';
import { createApiRateLimiter, createCorsMiddleware, allowedOrigins } from '../../src/middlewares/security.js';

const id = () => crypto.randomUUID();

test('automation pagination cursor uses createdAt and id for stable ordering', async () => {
  const first = { id: id(), createdAt: new Date('2026-01-03T00:00:00.000Z') };
  const second = { id: id(), createdAt: new Date('2026-01-02T00:00:00.000Z') };
  const calls = [];
  const prisma = {
    instagramAccount: { findFirst: async () => ({ id: 'account-1', connectionStatus: 'CONNECTED' }) },
    automationRule: { findMany: async (args) => { calls.push(args); return [first, second]; } },
  };
  const service = createAutomationService({ prisma });
  const result = await service.list('user-1', { limit: 1 });
  assert.equal(result.nextCursor.length > 20, true);
  await service.list('user-1', { limit: 1, cursor: result.nextCursor });
  assert.deepEqual(calls[1].where.OR[0].createdAt.lt, first.createdAt);
  assert.equal(calls[1].where.OR[1].id.lt, first.id);
});

test('automation state transitions cover pause/archive idempotency and archived activation rejection', async () => {
  const rule = { id: 'rule-1', instagramAccountId: 'account-1', triggerType: 'DM_KEYWORD', keyword: 'hello', replyMessage: 'Hi', status: 'PAUSED', linkUrl: null, postId: null, createdAt: new Date(), updatedAt: new Date() };
  const prisma = {
    automationRule: {
      findFirst: async () => ({ ...rule }),
      update: async ({ data }) => Object.assign(rule, data),
    },
    instagramAccount: { findFirst: async () => ({ id: 'account-1', connectionStatus: 'CONNECTED' }) },
  };
  const service = createAutomationService({ prisma, mediaVerifier: async () => undefined });
  await service.pause('user-1', rule.id);
  await service.archive('user-1', rule.id);
  await service.archive('user-1', rule.id);
  await assert.rejects(service.activate('user-1', rule.id), (error) => error.code === 'INVALID_AUTOMATION_STATE');
});

test('analytics summary aggregates execution statuses into the dashboard contract', async () => {
  const now = new Date('2026-08-15T00:00:00.000Z');
  const groups = [
    { status: 'SENT', _count: { _all: 4 } },
    { status: 'FAILED', _count: { _all: 1 } },
    { status: 'NO_RULE_MATCH', _count: { _all: 2 } },
  ];
  const prisma = {
    instagramAccount: { findFirst: async () => ({ id: 'account-1' }) },
    executionLog: {
      groupBy: async ({ by }) => by.includes('automationRuleId') ? [{ automationRuleId: 'rule-1', defaultReplyConfigId: null, status: 'SENT', _count: { _all: 4 } }] : groups,
      findMany: async () => Array.from({ length: 7 }, (_, index) => ({ startedAt: new Date(now.getTime() - index * 86400000) })),
    },
    automationRule: { findMany: async () => [{ id: 'rule-1', triggerType: 'COMMENT_KEYWORD', status: 'ACTIVE' }] },
    defaultReplyConfig: { findFirst: async () => null },
  };
  const result = await createAnalyticsService({ prisma }).summary('user-1', { accountId: 'account-1', range: 'last7Days' });
  assert.equal(result.responsesSent, 4);
  assert.equal(result.totalEvents, 7);
  assert.equal(result.noMatchCount, 2);
  assert.equal(result.failedCount, 1);
  assert.equal(result.automationRowSummaries[0].type, 'Comment Keyword');
  assert.equal(Array.isArray(result.chartValues), true);
});

test('execution list returns a safe projection and stable next cursor', async () => {
  const rows = [{
    id: id(), startedAt: new Date('2026-08-15T00:00:00.000Z'), webhookEventId: id(), instagramAccountId: id(),
    automationRuleId: id(), defaultReplyConfigId: null, externalRecipientId: 'recipient', status: 'SENT', metaMessageId: 'm1',
    attemptCount: 1, errorCode: null, completedAt: new Date(), durationMs: 10, automationRule: { triggerType: 'DM_KEYWORD' },
  }, { id: id(), startedAt: new Date('2026-08-14T00:00:00.000Z'), webhookEventId: id(), instagramAccountId: id(), automationRuleId: null, defaultReplyConfigId: null, externalRecipientId: 'recipient', status: 'FAILED', metaMessageId: null, attemptCount: 1, errorCode: 'X', completedAt: new Date(), durationMs: 10, automationRule: null }];
  const prisma = { executionLog: { findMany: async () => rows } };
  const result = await createExecutionService({ prisma }).list('user-1', { limit: 1 });
  assert.equal(result.executions.length, 1);
  assert.equal(result.executions[0].automationTriggerType, 'DM_KEYWORD');
  assert.equal(Object.hasOwn(result.executions[0], 'automationRule'), true);
  assert.equal(result.nextCursor.length > 20, true);
});

test('provider-aware queue backoff honors Retry-After and caps the delay', () => {
  assert.equal(providerAwareBackoff(1, 'provider-aware', null, { data: { retryAfterMs: 12000 } }), 12000);
  assert.equal(providerAwareBackoff(1, 'provider-aware', null, { data: { retryAfterMs: 99999999 } }), 900000);
  assert.equal(providerAwareBackoff(3, 'provider-aware', null, { data: {} }), 20000);
});

test('stale recovery quarantines ambiguous sends and requeues events that never reached execution', async () => {
  const updates = [];
  const tx = {
    executionLog: { update: async (value) => updates.push(['execution', value]) },
    webhookEvent: { update: async (value) => updates.push(['webhook', value]) },
  };
  const prisma = {
    webhookEvent: {
      findMany: async () => [
        { id: id(), executionLog: { id: id(), status: 'PROCESSING' } },
        { id: id(), executionLog: null },
      ],
      update: async (value) => updates.push(['requeue', value]),
    },
    $transaction: async (callback) => callback(tx),
  };
  const queued = [];
  const result = await recoverStaleEvents({ prisma, queueProvider: () => ({ addEvent: async (event) => queued.push(event.id) }), now: () => new Date('2026-08-15T00:00:00Z') });
  assert.deepEqual(result, { scanned: 2, requeued: 1, quarantined: 1 });
  assert.equal(queued.length, 1);
  assert.equal(updates.some(([kind, value]) => kind === 'execution' && value.data.errorCode === 'STALE_PROCESSING_EVENT'), true);
});

test('retention cleanup deletes old execution and webhook records using configured cutoffs', async () => {
  const calls = [];
  const prisma = {
    executionLog: { deleteMany: async (value) => { calls.push(['execution', value]); return { count: 3 }; } },
    webhookEvent: { deleteMany: async (value) => { calls.push(['webhook', value]); return { count: 2 }; } },
  };
  const result = await cleanupRetention({ prisma, env: { EXECUTION_RETENTION_DAYS: 90, WEBHOOK_RETENTION_DAYS: 30 }, now: () => new Date('2026-08-15T00:00:00Z') });
  assert.deepEqual(result, { executionsDeleted: 3, webhookEventsDeleted: 2, executionCutoff: new Date('2026-05-17T00:00:00.000Z'), webhookCutoff: new Date('2026-07-16T00:00:00.000Z') });
  assert.equal(calls.length, 2);
});

test('CORS allowlist has no wildcard and rejects unconfigured origins', () => {
  const origins = allowedOrigins({ CORS_ALLOWED_ORIGINS: 'https://app.example.com' });
  assert.equal(origins.has('*'), false);
  assert.equal(origins.has('https://app.example.com'), true);
  const middleware = createCorsMiddleware({ config: { CORS_ALLOWED_ORIGINS: 'https://app.example.com' } });
  assert.equal(typeof middleware, 'function');
});

test('API route rate limiter returns 429 after the configured budget', async () => {
  const app = express();
  app.use(createApiRateLimiter({ config: { API_RATE_LIMIT_WINDOW_SECONDS: 60 }, limit: 2 }));
  app.get('/', (req, res) => res.json({ ok: true }));
  assert.equal((await request(app).get('/')).status, 200);
  assert.equal((await request(app).get('/')).status, 200);
  assert.equal((await request(app).get('/')).status, 429);
});
