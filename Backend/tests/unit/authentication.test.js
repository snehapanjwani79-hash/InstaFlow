import assert from 'node:assert/strict';
import test from 'node:test';
import { createAuthenticate } from '../../src/middlewares/authenticate.js';
import { createUserContextService, profileFromClerkUser } from '../../src/modules/users/user-context.service.js';
import { createClerkWebhookController } from '../../src/modules/auth/clerk-webhook.controller.js';
import { createClerkWebhookService } from '../../src/modules/auth/clerk-webhook.service.js';

test('authentication rejects requests without a verified Clerk subject', async () => {
  const authenticate = createAuthenticate({ getVerifiedAuth: () => ({ isAuthenticated: false }) });
  let receivedError;

  await authenticate({}, {}, (error) => { receivedError = error; });

  assert.equal(receivedError.status, 401);
  assert.equal(receivedError.code, 'UNAUTHORIZED');
});

test('authentication attaches only the internal local user context', async () => {
  const req = {};
  const authenticate = createAuthenticate({
    getVerifiedAuth: () => ({ isAuthenticated: true, userId: 'user_clerk_123', sessionClaims: {} }),
    resolveLocalUser: async ({ clerkUserId }) => ({ id: 'local-uuid', clerkUserId, deletedAt: null }),
  });
  let nextCalled = false;

  await authenticate(req, {}, (error) => {
    assert.equal(error, undefined);
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
  assert.deepEqual(req.authContext, { userId: 'local-uuid', clerkUserId: 'user_clerk_123' });
});

test('authentication rejects locally deleted users', async () => {
  const authenticate = createAuthenticate({
    getVerifiedAuth: () => ({ isAuthenticated: true, userId: 'user_clerk_deleted' }),
    resolveLocalUser: async () => ({ id: 'local-uuid', clerkUserId: 'user_clerk_deleted', deletedAt: new Date() }),
  });
  let receivedError;

  await authenticate({}, {}, (error) => { receivedError = error; });

  assert.equal(receivedError.status, 401);
});

test('Clerk profile mapping uses provider snapshots and not email as identity', () => {
  const profile = profileFromClerkUser({
    id: 'user_clerk_1',
    primary_email_address_id: 'email_1',
    email_addresses: [{ id: 'email_1', email_address: 'creator@example.com' }],
    first_name: 'Creator',
    last_name: 'One',
    image_url: 'https://images.example/avatar.png',
  });

  assert.deepEqual(profile, {
    primaryEmail: 'creator@example.com',
    displayName: 'Creator One',
    avatarUrl: 'https://images.example/avatar.png',
  });
});

test('first authenticated request lazily creates a local user from a Clerk profile', async () => {
  let storedUser;
  const fakePrisma = {
    user: {
      findUnique: async () => null,
      upsert: async ({ create }) => {
        storedUser = { id: 'local-uuid', ...create, deletedAt: null };
        return storedUser;
      },
    },
  };
  const service = createUserContextService({
    prisma: fakePrisma,
    fetchClerkUser: async () => ({
      primary_email_address_id: 'email_1',
      email_addresses: [{ id: 'email_1', email_address: 'creator@example.com' }],
      first_name: 'Creator',
    }),
  });

  const user = await service.resolveLocalUser({ clerkUserId: 'user_clerk_1' });

  assert.equal(user.clerkUserId, 'user_clerk_1');
  assert.equal(storedUser.primaryEmail, 'creator@example.com');
});

test('Clerk webhook controller acknowledges verified lifecycle events', async () => {
  let handledEvent;
  const controller = createClerkWebhookController({
    verifyWebhook: async () => ({ type: 'user.updated', data: { id: 'user_clerk_1' } }),
    webhookService: { handle: async (event) => { handledEvent = event; return {}; } },
  });
  const response = {
    statusCode: 0,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };

  await controller({}, response, (error) => { throw error; });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.data.received, true);
  assert.equal(handledEvent.type, 'user.updated');
});

test('replayed deleted Clerk webhook remains idempotent', async () => {
  const calls = [];
  const fakePrisma = {
    $transaction: async (callback) => callback({
      user: {
        findUnique: async () => ({ id: 'local-uuid', clerkUserId: 'user_clerk_1', deletedAt: new Date() }),
        update: async (args) => { calls.push(['user.update', args]); },
      },
      instagramAccount: { findMany: async () => [], updateMany: async () => undefined },
      automationRule: { updateMany: async () => undefined },
      defaultReplyConfig: { updateMany: async () => undefined },
    }),
  };
  const service = createClerkWebhookService({ prisma: fakePrisma });

  await service.handle({ type: 'user.deleted', data: { id: 'user_clerk_1' } });
  await service.handle({ type: 'user.deleted', data: { id: 'user_clerk_1' } });

  assert.equal(calls.length, 2);
});
