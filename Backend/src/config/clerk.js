import { createClerkClient, clerkMiddleware } from '@clerk/express';
import { env } from './env.js';

export const clerkClient = env.CLERK_SECRET_KEY
  ? createClerkClient({
    secretKey: env.CLERK_SECRET_KEY,
    publishableKey: env.CLERK_PUBLISHABLE_KEY,
  })
  : null;

export function createClerkRequestMiddleware() {
  if (!clerkClient) {
    return (req, res, next) => next();
  }

  return clerkMiddleware({
    clerkClient,
    publishableKey: env.CLERK_PUBLISHABLE_KEY,
    jwtKey: env.CLERK_JWT_KEY,
  });
}
