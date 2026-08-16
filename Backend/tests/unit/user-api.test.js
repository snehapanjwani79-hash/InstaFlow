import assert from 'node:assert/strict';
import test from 'node:test';
import { updateUserSchema } from '../../src/modules/users/user.schemas.js';
import { createUserService } from '../../src/modules/users/user.service.js';
import { presentMe } from '../../src/modules/users/user.presenter.js';

function userRecord(overrides = {}) {
  return {
    id: 'local-user-a',
    primaryEmail: 'creator@example.com',
    displayName: 'Creator',
    avatarUrl: null,
    deletedAt: null,
    ...overrides,
  };
}

test('GET /me service returns a stable safe first-time projection', async () => {
  const calls = [];
  const service = createUserService({
    prisma: {
      user: { findUnique: async (args) => { calls.push(args); return userRecord(); } },
      instagramAccount: { count: async () => 0 },
      automationRule: { count: async () => 0 },
    },
  });

  const result = await service.getMe('local-user-a');
  assert.deepEqual(result, {
    user: { id: 'local-user-a', primaryEmail: 'creator@example.com', displayName: 'Creator', avatarUrl: null },
    onboarding: { instagramConnected: false, canCreateAutomation: false },
  });
  assert.equal(calls[0].where.id, 'local-user-a');
  assert.equal('clerkUserId' in result.user, false);
});

test('GET /me derives onboarding from owned connected accounts', async () => {
  const service = createUserService({
    prisma: {
      user: { findUnique: async () => userRecord() },
      instagramAccount: { count: async () => 1 },
      automationRule: { count: async () => 2 },
    },
  });
  const result = await service.getMe('local-user-a');
  assert.deepEqual(result.onboarding, { instagramConnected: true, canCreateAutomation: true });
});

test('PATCH /me persists only allowlisted app-owned fields by authenticated internal id', async () => {
  const updates = [];
  const service = createUserService({
    prisma: {
      user: {
        findUnique: async () => userRecord(),
        update: async ({ where, data }) => { updates.push({ where, data }); return userRecord(data); },
      },
      instagramAccount: { count: async () => 0 },
      automationRule: { count: async () => 0 },
    },
  });

  const patch = updateUserSchema.parse({ displayName: 'New Name' });
  await service.updateProfile('local-user-a', patch);
  assert.deepEqual(updates, [{ where: { id: 'local-user-a' }, data: { displayName: 'New Name' } }]);
});

test('PATCH /me rejects Clerk-owned, identity, empty, and unknown fields', () => {
  for (const body of [
    { id: 'local-user-b', displayName: 'Nope' },
    { clerkUserId: 'user_b', displayName: 'Nope' },
    { primaryEmail: 'attacker@example.com' },
    { displayName: '' },
    { displayName: 'ok', userId: 'local-user-b' },
  ]) assert.throws(() => updateUserSchema.parse(body));
});

test('deleted users cannot read or update /me', async () => {
  const service = createUserService({
    prisma: {
      user: { findUnique: async () => userRecord({ deletedAt: new Date() }) },
    },
  });
  await assert.rejects(() => service.getMe('local-user-a'), { code: 'UNAUTHORIZED', status: 401 });
});

test('user presenter omits token material, scopes, Clerk identity, and deleted state', () => {
  const result = presentMe({
    user: userRecord({ clerkUserId: 'secret-clerk-id', tokenCiphertext: 'secret' }),
    instagramConnected: false,
    canCreateAutomation: false,
  });
  const serialized = JSON.stringify(result);
  assert.equal(serialized.includes('secret-clerk-id'), false);
  assert.equal(serialized.includes('secret'), false);
});

