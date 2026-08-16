import { verifyWebhook } from '@clerk/backend/webhooks';
import { clerkClient } from '../../config/clerk.js';
import { env } from '../../config/env.js';
import { badRequest, configurationError } from '../../shared/errors/app.error.js';

export async function getClerkUser(clerkUserId) {
  if (!clerkClient) {
    throw configurationError('Clerk is not configured for local user profile lookup.');
  }

  return clerkClient.users.getUser(clerkUserId);
}

function toFetchRequest(req) {
  const headers = new Headers();
  for (const [name, value] of Object.entries(req.headers)) {
    if (Array.isArray(value)) {
      headers.set(name, value.join(', '));
    } else if (value !== undefined) {
      headers.set(name, value);
    }
  }

  const body = req.rawBody?.toString('utf8') ?? JSON.stringify(req.body ?? {});
  const protocol = req.protocol || 'http';
  const host = req.get('host') || 'localhost';

  return new Request(`${protocol}://${host}${req.originalUrl}`, {
    method: req.method,
    headers,
    body,
  });
}

export async function verifyClerkWebhookRequest(req) {
  if (!env.CLERK_WEBHOOK_SIGNING_SECRET) {
    throw configurationError('CLERK_WEBHOOK_SIGNING_SECRET is not configured.');
  }

  try {
    return await verifyWebhook(toFetchRequest(req), {
      signingSecret: env.CLERK_WEBHOOK_SIGNING_SECRET,
    });
  } catch (error) {
    throw badRequest('Invalid Clerk webhook signature or payload.');
  }
}
