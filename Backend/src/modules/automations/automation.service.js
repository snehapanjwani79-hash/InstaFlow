import { prisma as defaultPrisma } from '../../config/db.js';
import { instagramService as defaultInstagramService } from '../instagram/instagram.service.js';
import { conflict, notFound, unprocessableEntity } from '../../shared/errors/app.error.js';
import { normalizeKeyword } from '../../shared/keyword-normalizer.js';
import { presentAutomation } from './automation.presenter.js';
import { validateAutomationCandidate } from './automation.schemas.js';

const ruleSelect = {
  id: true,
  instagramAccountId: true,
  triggerType: true,
  postId: true,
  keyword: true,
  keywordNormalized: true,
  replyMessage: true,
  linkUrl: true,
  status: true,
  createdAt: true,
  updatedAt: true,
};

function isUniqueConflict(error) {
  return error?.code === 'P2002' || /unique constraint|unique index/i.test(String(error?.message ?? ''));
}

function automationConflict() {
  return conflict('An automation with the same active matching scope already exists.', 'AUTOMATION_CONFLICT');
}

function encodeCursor(row) {
  return Buffer.from(JSON.stringify({ createdAt: row.createdAt.toISOString(), id: row.id }), 'utf8').toString('base64url');
}

function decodeCursor(cursor) {
  if (!cursor) return null;
  try {
    const value = JSON.parse(Buffer.from(cursor, 'base64url').toString('utf8'));
    if (!value?.id || !value?.createdAt) return null;
    return { id: value.id, createdAt: new Date(value.createdAt) };
  } catch {
    return null;
  }
}

export function createAutomationService({
  prisma = defaultPrisma,
  mediaVerifier = (userId, accountId, mediaId) => defaultInstagramService.verifyOwnedMedia(userId, accountId, mediaId),
} = {}) {
  async function ownedAccount(userId, accountId, { requireConnected = false } = {}) {
    const account = await prisma.instagramAccount.findFirst({
      where: { id: accountId, userId },
      select: { id: true, connectionStatus: true },
    });
    if (!account) throw notFound('Instagram account was not found.');
    if (requireConnected && account.connectionStatus !== 'CONNECTED') {
      throw conflict('Instagram account must be connected before this automation can be active.', 'INSTAGRAM_ACCOUNT_UNAVAILABLE');
    }
    return account;
  }

  async function ownedRule(userId, ruleId, { summary = false } = {}) {
    const rule = await prisma.automationRule.findFirst({
      where: { id: ruleId, instagramAccount: { userId } },
      select: { ...ruleSelect, ...(summary ? { _count: { select: { executionLogs: true } } } : {}) },
    });
    if (!rule) throw notFound('Automation rule was not found.');
    return rule;
  }

  async function verifyCandidate(userId, candidate, { requireConnected = false, verifyPost = true } = {}) {
    let parsed;
    try {
      parsed = validateAutomationCandidate(candidate);
    } catch (error) {
      if (Array.isArray(error?.issues)) throw unprocessableEntity('The complete automation configuration is invalid.', error.issues);
      throw error;
    }
    await ownedAccount(userId, parsed.instagramAccountId, { requireConnected });
    if (verifyPost && parsed.postId && (parsed.triggerType === 'COMMENT_KEYWORD' || parsed.triggerType === 'ALL_COMMENTS')) {
      await mediaVerifier(userId, parsed.instagramAccountId, parsed.postId);
    }
    return {
      ...parsed,
      postId: parsed.postId ?? null,
      keyword: parsed.keyword ?? null,
      keywordNormalized: parsed.keyword ? normalizeKeyword(parsed.keyword) : null,
      linkUrl: parsed.linkUrl ?? null,
    };
  }

  async function write(operation) {
    try {
      return await operation();
    } catch (error) {
      if (isUniqueConflict(error)) throw automationConflict();
      throw error;
    }
  }

  return {
    async create(userId, input) {
      const candidate = await verifyCandidate(userId, input, { requireConnected: true });
      const rule = await write(() => prisma.automationRule.create({ data: candidate, select: ruleSelect }));
      return presentAutomation(rule);
    },

    async list(userId, { accountId, triggerType, status, cursor, limit }) {
      if (accountId) await ownedAccount(userId, accountId);
      const decodedCursor = decodeCursor(cursor);
      const rows = await prisma.automationRule.findMany({
        where: {
          instagramAccount: { userId },
          ...(accountId ? { instagramAccountId: accountId } : {}),
          ...(triggerType ? { triggerType } : {}),
          ...(status ? { status } : {}),
        },
        select: ruleSelect,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        ...(decodedCursor ? {
          where: {
            instagramAccount: { userId },
            ...(accountId ? { instagramAccountId: accountId } : {}),
            ...(triggerType ? { triggerType } : {}),
            ...(status ? { status } : {}),
            OR: [
              { createdAt: { lt: decodedCursor.createdAt } },
              { createdAt: decodedCursor.createdAt, id: { lt: decodedCursor.id } },
            ],
          },
        } : {}),
        take: limit + 1,
      });
      const hasMore = rows.length > limit;
      const page = rows.slice(0, limit);
      return { automations: page.map(presentAutomation), nextCursor: hasMore ? encodeCursor(page.at(-1)) : null };
    },

    async get(userId, ruleId) {
      return presentAutomation(await ownedRule(userId, ruleId, { summary: true }));
    },

    async update(userId, ruleId, patch) {
      const existing = await ownedRule(userId, ruleId);
      if (existing.status === 'ARCHIVED') throw conflict('Archived automations cannot be edited.', 'INVALID_AUTOMATION_STATE');
      const merged = { ...existing, ...patch };
      const candidate = await verifyCandidate(userId, merged, {
        requireConnected: false,
        verifyPost: patch.postId !== undefined && patch.postId !== existing.postId,
      });
      const rule = await write(() => prisma.automationRule.update({
        where: { id: existing.id },
        data: {
          postId: candidate.postId,
          keyword: candidate.keyword,
          keywordNormalized: candidate.keywordNormalized,
          replyMessage: candidate.replyMessage,
          linkUrl: candidate.linkUrl,
        },
        select: ruleSelect,
      }));
      return presentAutomation(rule);
    },

    async activate(userId, ruleId) {
      const existing = await ownedRule(userId, ruleId);
      if (existing.status === 'ARCHIVED') throw conflict('Archived automations cannot be activated.', 'INVALID_AUTOMATION_STATE');
      if (existing.status === 'ACTIVE') return presentAutomation(existing);
      await verifyCandidate(userId, { ...existing, status: 'ACTIVE' }, { requireConnected: true });
      const rule = await write(() => prisma.automationRule.update({ where: { id: existing.id }, data: { status: 'ACTIVE' }, select: ruleSelect }));
      return presentAutomation(rule);
    },

    async pause(userId, ruleId) {
      const existing = await ownedRule(userId, ruleId);
      if (existing.status === 'ARCHIVED' || existing.status === 'PAUSED') return presentAutomation(existing);
      return presentAutomation(await prisma.automationRule.update({ where: { id: existing.id }, data: { status: 'PAUSED' }, select: ruleSelect }));
    },

    async archive(userId, ruleId) {
      const existing = await ownedRule(userId, ruleId);
      if (existing.status === 'ARCHIVED') return presentAutomation(existing);
      return presentAutomation(await prisma.automationRule.update({ where: { id: existing.id }, data: { status: 'ARCHIVED' }, select: ruleSelect }));
    },
  };
}

export const automationService = createAutomationService();
