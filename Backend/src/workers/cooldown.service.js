import { prisma as defaultPrisma } from '../config/db.js';

export function createCooldownService({ prisma = defaultPrisma, now = () => new Date() } = {}) {
  return {
    async reserve({ instagramAccountId, externalRecipientId, cooldownSeconds }) {
      const currentTime = now();
      const blockedUntil = new Date(currentTime.getTime() + cooldownSeconds * 1000);
      const rows = await prisma.$queryRaw`
        INSERT INTO "DefaultReplyRecipientState"
          ("id", "instagramAccountId", "externalRecipientId", "blockedUntil", "lastAttemptAt", "createdAt", "updatedAt")
        VALUES
          (gen_random_uuid()::text, ${instagramAccountId}, ${externalRecipientId}, ${blockedUntil}, ${currentTime}, ${currentTime}, ${currentTime})
        ON CONFLICT ("instagramAccountId", "externalRecipientId") DO UPDATE
        SET "blockedUntil" = EXCLUDED."blockedUntil",
            "lastAttemptAt" = EXCLUDED."lastAttemptAt",
            "updatedAt" = EXCLUDED."updatedAt"
        WHERE "DefaultReplyRecipientState"."blockedUntil" IS NULL
           OR "DefaultReplyRecipientState"."blockedUntil" <= ${currentTime}
        RETURNING "id"
      `;
      return rows.length === 1;
    },
    async markSent({ instagramAccountId, externalRecipientId }) {
      await prisma.defaultReplyRecipientState.update({
        where: { instagramAccountId_externalRecipientId: { instagramAccountId, externalRecipientId } },
        data: { lastSentAt: now() },
      });
    },
  };
}

export const cooldownService = createCooldownService();
