import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';
import { prisma } from '../../src/config/db.js';
import { createAutomationService } from '../../src/modules/automations/automation.service.js';
import { createMetaWebhookService } from '../../src/modules/webhooks/meta-webhook.service.js';

const enabled = process.env.RUN_INTEGRATION_TESTS === 'true';
const realTest = { skip: !enabled, timeout: 120000 };

function connectedAccountData(userId, suffix) {
  return {
    userId,
    instagramUserId: `ig-${suffix}`,
    username: `integration-${suffix}`,
    connectionStatus: 'CONNECTED',
    tokenCiphertext: 'integration-ciphertext',
    tokenIv: 'integration-iv',
    tokenAuthTag: 'integration-auth-tag',
    tokenKeyVersion: 1,
  };
}

test('real PostgreSQL enforces normalized keyword and active all-comments conflicts', realTest, async () => {
  const suffix = crypto.randomUUID();
  const user = await prisma.user.create({ data: { clerkUserId: `integration-${suffix}`, primaryEmail: `${suffix}@example.test` } });
  const account = await prisma.instagramAccount.create({ data: connectedAccountData(user.id, suffix) });
  try {
    await prisma.automationRule.create({ data: { instagramAccountId: account.id, triggerType: 'DM_KEYWORD', keyword: 'Pricing', keywordNormalized: 'pricing', replyMessage: 'one', status: 'ACTIVE' } });
    await assert.rejects(
      prisma.automationRule.create({ data: { instagramAccountId: account.id, triggerType: 'DM_KEYWORD', keyword: ' pricing ', keywordNormalized: 'pricing', replyMessage: 'two', status: 'ACTIVE' } }),
      (error) => error.code === 'P2002',
    );
    await prisma.automationRule.create({ data: { instagramAccountId: account.id, triggerType: 'ALL_COMMENTS', postId: 'post-1', replyMessage: 'one', status: 'ACTIVE' } });
    await assert.rejects(
      prisma.automationRule.create({ data: { instagramAccountId: account.id, triggerType: 'ALL_COMMENTS', postId: 'post-1', replyMessage: 'two', status: 'ACTIVE' } }),
      (error) => error.code === 'P2002',
    );
  } finally {
    await prisma.user.delete({ where: { id: user.id } });
  }
});

test('real PostgreSQL automation pagination and state transitions are deterministic', realTest, async () => {
  const suffix = crypto.randomUUID();
  const user = await prisma.user.create({ data: { clerkUserId: `pagination-${suffix}` } });
  const account = await prisma.instagramAccount.create({ data: { ...connectedAccountData(user.id, suffix), username: `pagination-${suffix}` } });
  const service = createAutomationService({ prisma, mediaVerifier: async () => undefined });
  try {
    for (const keyword of ['one', 'two', 'three']) await prisma.automationRule.create({ data: { instagramAccountId: account.id, triggerType: 'DM_KEYWORD', keyword, keywordNormalized: keyword, replyMessage: keyword, status: 'PAUSED' } });
    const first = await service.list(user.id, { accountId: account.id, limit: 2 });
    const second = await service.list(user.id, { accountId: account.id, limit: 2, cursor: first.nextCursor });
    assert.equal(first.automations.length, 2);
    assert.equal(second.automations.length, 1);
    assert.notEqual(first.automations[1].id, second.automations[0].id);
    const ruleId = first.automations[0].id;
    await service.activate(user.id, ruleId);
    await service.pause(user.id, ruleId);
    await service.archive(user.id, ruleId);
    await service.archive(user.id, ruleId);
    await assert.rejects(service.activate(user.id, ruleId), (error) => error.code === 'INVALID_AUTOMATION_STATE');
  } finally {
    await prisma.user.delete({ where: { id: user.id } });
  }
});

test('real PostgreSQL stores a direct webhook event without Redis', realTest, async () => {
  const eventId = crypto.randomUUID();
  const service = createMetaWebhookService({ prisma, processEvent: async () => undefined });
  const [accepted] = await service.ingest([{ eventType: 'MESSAGE_RECEIVED', externalAccountId: `integration-${eventId}`, externalEventId: `message-${eventId}`, payloadVersion: 1, normalizedPayload: { schemaVersion: 1, messageId: `message-${eventId}`, senderId: 'sender', recipientId: 'recipient', text: 'hello', timestamp: null } }]);
  assert.equal(typeof accepted, 'string');
  await prisma.webhookEvent.delete({ where: { id: accepted } });
});
