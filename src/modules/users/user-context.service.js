import { prisma as defaultPrisma } from '../../config/db.js';
import { getClerkUser } from '../../integrations/clerk/clerk.client.js';

function firstDefined(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== '') ?? null;
}

export function profileFromClerkUser(clerkUser) {
  const primaryEmail = clerkUser?.email_addresses?.find(
    (email) => email.id === clerkUser.primary_email_address_id,
  )?.email_address ?? clerkUser?.email_addresses?.[0]?.email_address;
  const displayName = [clerkUser?.first_name, clerkUser?.last_name]
    .filter(Boolean)
    .join(' ')
    .trim();

  return {
    primaryEmail: firstDefined(primaryEmail),
    displayName: firstDefined(displayName, clerkUser?.username),
    avatarUrl: firstDefined(clerkUser?.image_url, clerkUser?.profile_image_url),
  };
}

export function profileFromAuth(auth) {
  const claims = auth?.sessionClaims ?? {};
  const displayName = [claims.first_name, claims.last_name].filter(Boolean).join(' ').trim();

  return {
    primaryEmail: firstDefined(claims.email, claims.email_address),
    displayName: firstDefined(displayName, claims.username),
    avatarUrl: firstDefined(claims.image_url, claims.profile_image_url),
  };
}

export function createUserContextService({ prisma = defaultPrisma, fetchClerkUser = getClerkUser } = {}) {
  return {
    async resolveLocalUser({ clerkUserId, profile = {}, fetchProfile = true }) {
      const existing = await prisma.user.findUnique({ where: { clerkUserId } });

      if (existing) {
        if (existing.deletedAt || !Object.values(profile).some((value) => value !== null && value !== undefined)) {
          return existing;
        }

        return prisma.user.update({
          where: { id: existing.id },
          data: {
            ...(profile.primaryEmail !== undefined ? { primaryEmail: profile.primaryEmail } : {}),
            ...(profile.displayName !== undefined ? { displayName: profile.displayName } : {}),
            ...(profile.avatarUrl !== undefined ? { avatarUrl: profile.avatarUrl } : {}),
          },
        });
      }

      const resolvedProfile = fetchProfile
        ? profileFromClerkUser(await fetchClerkUser(clerkUserId))
        : profile;

      return prisma.user.upsert({
        where: { clerkUserId },
        create: {
          clerkUserId,
          primaryEmail: resolvedProfile.primaryEmail ?? null,
          displayName: resolvedProfile.displayName ?? null,
          avatarUrl: resolvedProfile.avatarUrl ?? null,
        },
        update: {
          ...(resolvedProfile.primaryEmail !== undefined ? { primaryEmail: resolvedProfile.primaryEmail } : {}),
          ...(resolvedProfile.displayName !== undefined ? { displayName: resolvedProfile.displayName } : {}),
          ...(resolvedProfile.avatarUrl !== undefined ? { avatarUrl: resolvedProfile.avatarUrl } : {}),
        },
      });
    },
  };
}

export const userContextService = createUserContextService();
export const resolveLocalUser = userContextService.resolveLocalUser;
