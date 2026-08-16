import assert from 'node:assert/strict';
import test from 'node:test';
import { ZodError } from 'zod';
import { normalizeKeyword } from '../../src/shared/keyword-normalizer.js';
import { automationCreateSchema, validateAutomationCandidate } from '../../src/modules/automations/automation.schemas.js';
import { createAutomationService } from '../../src/modules/automations/automation.service.js';
import { defaultReplyPutSchema } from '../../src/modules/default-replies/default-reply.schemas.js';
import { presentDefaultReply } from '../../src/modules/default-replies/default-reply.presenter.js';
import { createDefaultReplyService } from '../../src/modules/default-replies/default-reply.service.js';

const accountId = '11111111-1111-4111-8111-111111111111';

test('canonical keyword normalization is NFKC, trimmed, whitespace-collapsed, and lowercase', () => {
  assert.equal(normalizeKeyword('  ＧＵＩＤＥ\t  Now  '), 'guide now');
  assert.equal(normalizeKeyword('Café!'), 'café!');
  assert.equal(normalizeKeyword('  \n\t '), '');
});

test('all three documented automation shapes validate and invalid combinations fail', () => {
  const shared = { instagramAccountId: accountId, replyMessage: 'Here you go', status: 'ACTIVE' };
  assert.equal(automationCreateSchema.parse({ ...shared, triggerType: 'COMMENT_KEYWORD', postId: 'post-1', keyword: 'Guide' }).triggerType, 'COMMENT_KEYWORD');
  assert.equal(automationCreateSchema.parse({ ...shared, triggerType: 'DM_KEYWORD', keyword: 'Guide' }).triggerType, 'DM_KEYWORD');
  assert.equal(automationCreateSchema.parse({ ...shared, triggerType: 'ALL_COMMENTS', postId: 'post-1' }).triggerType, 'ALL_COMMENTS');
  assert.throws(() => automationCreateSchema.parse({ ...shared, triggerType: 'DM_KEYWORD', postId: 'post-1', keyword: 'Guide' }), ZodError);
  assert.throws(() => automationCreateSchema.parse({ ...shared, triggerType: 'ALL_COMMENTS', postId: 'post-1', keyword: 'unexpected' }), ZodError);
  assert.equal(automationCreateSchema.parse({ ...shared, triggerType: 'COMMENT_KEYWORD', keyword: 'Guide' }).postId, undefined);
});

test('candidate validation rejects unsafe links and empty normalized keywords', () => {
  const base = { instagramAccountId: accountId, triggerType: 'DM_KEYWORD', keyword: 'guide', replyMessage: 'Reply', status: 'ACTIVE' };
  assert.throws(() => validateAutomationCandidate({ ...base, linkUrl: 'http://example.com' }), ZodError);
  assert.throws(() => validateAutomationCandidate({ ...base, keyword: '　' }), ZodError);
  assert.throws(() => validateAutomationCandidate({ ...base, linkUrl: 'https://user:pass@example.com' }), ZodError);
});

test('automation creation stores the canonical keyword and verifies account ownership', async () => {
  let created;
  const prisma = {
    instagramAccount: { findFirst: async ({ where }) => where.userId === 'user-a' ? { id: accountId, connectionStatus: 'CONNECTED' } : null },
    automationRule: {
      create: async ({ data }) => {
        created = data;
        return { id: 'rule-1', ...data, createdAt: new Date(0), updatedAt: new Date(0) };
      },
    },
  };
  const service = createAutomationService({ prisma, mediaVerifier: async () => ({ id: 'post-1' }) });
  const rule = await service.create('user-a', {
    instagramAccountId: accountId,
    triggerType: 'COMMENT_KEYWORD',
    postId: 'post-1',
    keyword: ' ＧＵＩＤＥ ',
    replyMessage: 'Reply',
    status: 'ACTIVE',
  });
  assert.equal(created.keywordNormalized, 'guide');
  assert.equal(rule.keyword, ' ＧＵＩＤＥ ');
  await assert.rejects(() => service.create('user-b', {
    instagramAccountId: accountId,
    triggerType: 'DM_KEYWORD',
    keyword: 'guide',
    replyMessage: 'Reply',
    status: 'ACTIVE',
  }), { code: 'RESOURCE_NOT_FOUND' });
});

test('all-post comment automation does not require a media lookup', async () => {
  let mediaVerificationCalls = 0;
  const prisma = {
    instagramAccount: { findFirst: async () => ({ id: accountId, connectionStatus: 'CONNECTED' }) },
    automationRule: {
      create: async ({ data }) => ({ id: 'rule-all-posts', ...data, createdAt: new Date(0), updatedAt: new Date(0) }),
    },
  };
  const service = createAutomationService({
    prisma,
    mediaVerifier: async () => { mediaVerificationCalls += 1; },
  });
  const rule = await service.create('user-a', {
    instagramAccountId: accountId,
    triggerType: 'COMMENT_KEYWORD',
    postId: null,
    keyword: 'guide',
    replyMessage: 'Reply on every post',
    status: 'ACTIVE',
  });
  assert.equal(rule.postId, null);
  assert.equal(mediaVerificationCalls, 0);
});

test('full-candidate PATCH validation catches a resulting invalid trigger shape', () => {
  assert.equal(validateAutomationCandidate({
    instagramAccountId: accountId,
    triggerType: 'COMMENT_KEYWORD',
    postId: null,
    keyword: 'guide',
    replyMessage: 'Reply',
    status: 'PAUSED',
  }).postId, null);
});

test('default reply validates exact cooldown bounds and presenter omits runtime state', () => {
  const input = { enabled: true, replyMessage: 'Hello', cooldownSeconds: 60 };
  assert.equal(defaultReplyPutSchema.parse(input).cooldownSeconds, 60);
  assert.equal(defaultReplyPutSchema.parse({ ...input, cooldownSeconds: 604800 }).cooldownSeconds, 604800);
  assert.throws(() => defaultReplyPutSchema.parse({ ...input, cooldownSeconds: 59 }), ZodError);
  assert.throws(() => defaultReplyPutSchema.parse({ ...input, cooldownSeconds: 604801 }), ZodError);
  const disabled = presentDefaultReply(null, accountId);
  assert.deepEqual(Object.keys(disabled).includes('recipientStates'), false);
  assert.equal(disabled.enabled, false);
});

test('partial unique failures map to a stable automation conflict without index names', async () => {
  const prisma = {
    instagramAccount: { findFirst: async () => ({ id: accountId, connectionStatus: 'CONNECTED' }) },
    automationRule: { create: async () => { throw Object.assign(new Error('automation_dm_keyword_live_uq'), { code: 'P2002' }); } },
  };
  const service = createAutomationService({ prisma });
  await assert.rejects(() => service.create('user-a', {
    instagramAccountId: accountId,
    triggerType: 'DM_KEYWORD',
    keyword: 'guide',
    replyMessage: 'Reply',
    status: 'ACTIVE',
  }), (error) => error.code === 'AUTOMATION_CONFLICT' && !error.message.includes('automation_dm_keyword_live_uq'));
});

test('disconnected and reauth-required accounts cannot create or enable active automation', async () => {
  for (const connectionStatus of ['DISCONNECTED', 'REAUTH_REQUIRED']) {
    const prisma = { instagramAccount: { findFirst: async () => ({ id: accountId, connectionStatus }) } };
    const automations = createAutomationService({ prisma });
    await assert.rejects(() => automations.create('user-a', {
      instagramAccountId: accountId,
      triggerType: 'DM_KEYWORD',
      keyword: 'guide',
      replyMessage: 'Reply',
      status: 'ACTIVE',
    }), { code: 'INSTAGRAM_ACCOUNT_UNAVAILABLE' });
    const defaults = createDefaultReplyService({ prisma });
    await assert.rejects(() => defaults.put('user-a', accountId, {
      enabled: true,
      replyMessage: 'Reply',
      cooldownSeconds: 60,
    }), { code: 'INSTAGRAM_ACCOUNT_UNAVAILABLE' });
  }
});
