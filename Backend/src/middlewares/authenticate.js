import { getAuth } from '@clerk/express';
import { clerkClient } from '../config/clerk.js';
import { unauthorized } from '../shared/errors/app.error.js';
import { profileFromAuth, resolveLocalUser as defaultResolveLocalUser } from '../modules/users/user-context.service.js';

export function createAuthenticate({ getVerifiedAuth = getAuth, resolveLocalUser = defaultResolveLocalUser } = {}) {
  return async function authenticate(req, res, next) {
    try {
      if (!clerkClient && getVerifiedAuth === getAuth) {
        next(unauthorized('Authentication service is not configured.'));
        return;
      }

      const auth = await getVerifiedAuth(req);
      const clerkUserId = auth?.userId;

      if (!clerkUserId || auth?.isAuthenticated === false) {
        next(unauthorized());
        return;
      }

      const localUser = await resolveLocalUser({
        clerkUserId,
        profile: profileFromAuth(auth),
        fetchProfile: true,
      });

      if (!localUser || localUser.deletedAt) {
        next(unauthorized('This account is no longer active.'));
        return;
      }

      req.authContext = {
        userId: localUser.id,
        clerkUserId: localUser.clerkUserId,
      };
      next();
    } catch (error) {
      next(error);
    }
  };
}

export const authenticate = createAuthenticate();
