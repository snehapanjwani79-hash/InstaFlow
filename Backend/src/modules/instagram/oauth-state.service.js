import { createHash, randomBytes } from 'node:crypto';
import { prisma as defaultPrisma } from '../../config/db.js';
import { env as defaultEnv } from '../../config/env.js';
import { invalidOAuthState } from '../../shared/errors/app.error.js';

function hashState(state) {
  return createHash('sha256').update(state, 'utf8').digest('hex');
}

export function createOAuthStateService({ prisma = defaultPrisma, env = defaultEnv, now = () => new Date(), random = () => randomBytes(32).toString('base64url') } = {}) {
  return {
    async issue({ userId, returnRoute, accountId = null }) {
      const state = random();
      const createdAt = now();
      const expiresAt = new Date(createdAt.getTime() + env.INSTAGRAM_OAUTH_STATE_TTL_SECONDS * 1000);
      await prisma.instagramOAuthState.create({
        data: {
          userId,
          stateHash: hashState(state),
          returnRoute,
          accountId,
          expiresAt,
        },
      });
      return { state, expiresAt };
    },

    async consume(state) {
      if (typeof state !== 'string' || state.length < 32 || state.length > 256) throw invalidOAuthState();
      const record = await prisma.instagramOAuthState.findUnique({ where: { stateHash: hashState(state) } });
      const currentTime = now();
      if (!record || record.consumedAt || record.expiresAt <= currentTime) throw invalidOAuthState();
      const consumed = await prisma.instagramOAuthState.updateMany({
        where: { id: record.id, consumedAt: null, expiresAt: { gt: currentTime } },
        data: { consumedAt: currentTime },
      });
      if (consumed.count !== 1) throw invalidOAuthState();
      return record;
    },
  };
}

export const oauthStateService = createOAuthStateService();

