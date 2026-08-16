import { prisma as defaultPrisma } from '../../config/db.js';
import { badRequest } from '../../shared/errors/app.error.js';

function getPrimaryEmail(data) {
  return data.email_addresses?.find((email) => email.id === data.primary_email_address_id)?.email_address
    ?? data.email_addresses?.[0]?.email_address
    ?? null;
}

function getProfileSnapshot(data) {
  const displayName = [data.first_name, data.last_name].filter(Boolean).join(' ').trim();

  return {
    primaryEmail: getPrimaryEmail(data),
    displayName: displayName || data.username || null,
    avatarUrl: data.image_url || data.profile_image_url || null,
  };
}

function assertUserEventData(data) {
  if (!data || typeof data.id !== 'string' || data.id.length === 0) {
    throw badRequest('Clerk webhook user data is invalid.');
  }
}

export function createClerkWebhookService({ prisma = defaultPrisma } = {}) {
  async function deactivateUser(clerkUserId) {
    return prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({
        where: { clerkUserId },
        select: { id: true, clerkUserId: true, deletedAt: true },
      });

      if (!user) return { ignored: true, clerkUserId };

      const now = new Date();
      const accounts = await tx.instagramAccount.findMany({
        where: { userId: user.id },
        select: { id: true },
      });
      const accountIds = accounts.map((account) => account.id);

      await tx.user.update({
        where: { id: user.id },
        data: { deletedAt: user.deletedAt ?? now },
      });

      if (accountIds.length > 0) {
        await tx.instagramAccount.updateMany({
          where: { id: { in: accountIds } },
          data: {
            connectionStatus: 'DISCONNECTED',
            tokenCiphertext: null,
            tokenIv: null,
            tokenAuthTag: null,
            tokenKeyVersion: null,
            tokenExpiresAt: null,
            tokenScopes: [],
            disconnectedAt: now,
          },
        });
        await tx.automationRule.updateMany({
          where: { instagramAccountId: { in: accountIds }, status: { not: 'ARCHIVED' } },
          data: { status: 'PAUSED' },
        });
        await tx.defaultReplyConfig.updateMany({
          where: { instagramAccountId: { in: accountIds } },
          data: { enabled: false },
        });
      }

      return { id: user.id, clerkUserId, deletedAt: user.deletedAt ?? now };
    });
  }

  return {
    handle: async (event) => {
      if (!['user.created', 'user.updated', 'user.deleted'].includes(event?.type)) {
        return { ignored: true, eventType: event?.type ?? 'unknown' };
      }

      assertUserEventData(event.data);
      const { data } = event;

      if (event.type === 'user.deleted') {
        return deactivateUser(data.id);
      }

      const profile = getProfileSnapshot(data);
      const update = {
        primaryEmail: profile.primaryEmail,
        displayName: profile.displayName,
        avatarUrl: profile.avatarUrl,
      };

      return prisma.user.upsert({
        where: { clerkUserId: data.id },
        create: { clerkUserId: data.id, ...profile },
        update,
        select: { id: true, clerkUserId: true, deletedAt: true },
      });
    },
  };
}

export const clerkWebhookService = createClerkWebhookService();
