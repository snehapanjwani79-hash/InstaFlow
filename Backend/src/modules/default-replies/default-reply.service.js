import { prisma as defaultPrisma } from '../../config/db.js';
import { conflict, notFound, unprocessableEntity } from '../../shared/errors/app.error.js';
import { presentDefaultReply } from './default-reply.presenter.js';
import { validateDefaultReplyCandidate } from './default-reply.schemas.js';

const configSelect = {
  id: true,
  instagramAccountId: true,
  enabled: true,
  replyMessage: true,
  linkUrl: true,
  cooldownSeconds: true,
  createdAt: true,
  updatedAt: true,
};

export function createDefaultReplyService({ prisma = defaultPrisma } = {}) {
  function validateCandidate(candidate) {
    try {
      return validateDefaultReplyCandidate(candidate);
    } catch (error) {
      if (Array.isArray(error?.issues)) throw unprocessableEntity('The complete Default Reply configuration is invalid.', error.issues);
      throw error;
    }
  }
  async function ownedAccount(userId, accountId) {
    const account = await prisma.instagramAccount.findFirst({
      where: { id: accountId, userId },
      select: { id: true, connectionStatus: true },
    });
    if (!account) throw notFound('Instagram account was not found.');
    return account;
  }

  function ensureEnableable(account, enabled) {
    if (enabled && account.connectionStatus !== 'CONNECTED') {
      throw conflict('Instagram account must be connected before Default Reply can be enabled.', 'INSTAGRAM_ACCOUNT_UNAVAILABLE');
    }
  }

  return {
    async get(userId, accountId) {
      await ownedAccount(userId, accountId);
      const config = await prisma.defaultReplyConfig.findUnique({ where: { instagramAccountId: accountId }, select: configSelect });
      return presentDefaultReply(config, accountId);
    },

    async put(userId, accountId, input) {
      const account = await ownedAccount(userId, accountId);
      const candidate = validateCandidate({ ...input, linkUrl: input.linkUrl ?? null });
      ensureEnableable(account, candidate.enabled);
      const config = await prisma.defaultReplyConfig.upsert({
        where: { instagramAccountId: accountId },
        create: { instagramAccountId: accountId, ...candidate },
        update: candidate,
        select: configSelect,
      });
      return presentDefaultReply(config, accountId);
    },

    async patch(userId, accountId, patch) {
      const account = await ownedAccount(userId, accountId);
      const existing = await prisma.defaultReplyConfig.findUnique({ where: { instagramAccountId: accountId }, select: configSelect });
      if (!existing) throw notFound('Default Reply configuration was not found.');
      const candidate = validateCandidate({
        enabled: patch.enabled ?? existing.enabled,
        replyMessage: patch.replyMessage ?? existing.replyMessage,
        linkUrl: patch.linkUrl === undefined ? existing.linkUrl : patch.linkUrl,
        cooldownSeconds: patch.cooldownSeconds ?? existing.cooldownSeconds,
      });
      ensureEnableable(account, candidate.enabled);
      const config = await prisma.defaultReplyConfig.update({
        where: { instagramAccountId: accountId },
        data: candidate,
        select: configSelect,
      });
      return presentDefaultReply(config, accountId);
    },
  };
}

export const defaultReplyService = createDefaultReplyService();
