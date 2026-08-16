import { prisma as defaultPrisma } from '../../config/db.js';
import { unauthorized } from '../../shared/errors/app.error.js';
import { presentMe } from './user.presenter.js';

const userSelect = {
  id: true,
  primaryEmail: true,
  displayName: true,
  avatarUrl: true,
  deletedAt: true,
};

export function createUserService({ prisma = defaultPrisma } = {}) {
  async function getUserOrThrow(userId) {
    const user = await prisma.user.findUnique({ where: { id: userId }, select: userSelect });
    if (!user || user.deletedAt) throw unauthorized('This account is no longer active.');
    return user;
  }

  return {
    async getMe(userId) {
      const user = await getUserOrThrow(userId);
      const [connectedCount, activeRuleCount] = await Promise.all([
        prisma.instagramAccount.count({
          where: { userId, connectionStatus: 'CONNECTED' },
        }),
        prisma.automationRule.count({
          where: { instagramAccount: { userId }, status: 'ACTIVE' },
        }),
      ]);

      return presentMe({
        user,
        instagramConnected: connectedCount > 0,
        canCreateAutomation: connectedCount > 0,
        activeRuleCount,
      });
    },

    async updateProfile(userId, profile) {
      await getUserOrThrow(userId);
      await prisma.user.update({
        where: { id: userId },
        data: profile,
        select: userSelect,
      });
      return this.getMe(userId);
    },
  };
}

export const userService = createUserService();
