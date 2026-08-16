import assert from 'node:assert/strict';
import test from 'node:test';
import { createHealthCheck } from '../../src/health/health.controller.js';
import { parseEnv } from '../../src/config/env.js';
import { errorHandler } from '../../src/middlewares/error.middleware.js';

function responseDouble() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test('health check returns 200 when the database probe succeeds', async () => {
  const healthCheck = createHealthCheck({ ping: async () => undefined });
  const response = responseDouble();

  await healthCheck({ id: 'request-1' }, response);

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.database.status, 'healthy');
});

test('health check returns 503 when the database probe fails', async () => {
  const healthCheck = createHealthCheck({ ping: async () => { throw new Error('database secret'); } });
  const response = responseDouble();

  await healthCheck({ id: 'request-2' }, response);

  assert.equal(response.statusCode, 503);
  assert.equal(response.body.success, false);
  assert.equal(response.body.error.code, 'DATABASE_UNAVAILABLE');
  assert.equal(JSON.stringify(response.body).includes('database secret'), false);
});

test('environment parsing rejects invalid runtime configuration', () => {
  assert.throws(
    () => parseEnv({ NODE_ENV: 'test', PORT: 'not-a-port' }),
    (error) => error.code === 'CONFIGURATION_ERROR',
  );
});

test('production configuration does not require an unused Clerk webhook secret', () => {
  const parsed = parseEnv({
    NODE_ENV: 'production',
    DATABASE_URL: 'postgresql://user:password@example.com:5432/instaflow',
    CLERK_SECRET_KEY: 'clerk-secret',
    CLERK_PUBLISHABLE_KEY: 'clerk-publishable',
    META_APP_ID: 'meta-app-id',
    META_APP_SECRET: 'meta-app-secret',
    META_OAUTH_REDIRECT_URI: 'https://instaflow-api.onrender.com/api/v1/instagram/oauth/callback',
    META_WEBHOOK_VERIFY_TOKEN: 'webhook-verify-token',
    INSTAGRAM_TOKEN_ENCRYPTION_KEY: 'token-encryption-key',
  });

  assert.equal(parsed.CLERK_WEBHOOK_SIGNING_SECRET, undefined);
});

test('unexpected errors use a generic client response', () => {
  const response = responseDouble();
  const error = new Error('database password=do-not-return');

  errorHandler(error, { id: 'request-3', method: 'GET', originalUrl: '/private' }, response, () => undefined);

  assert.equal(response.statusCode, 500);
  assert.equal(response.body.error.code, 'INTERNAL_SERVER_ERROR');
  assert.equal(response.body.error.message.includes('do-not-return'), false);
});

test('Prisma CLI configuration prefers DIRECT_URL for migrations', async () => {
  const { default: config } = await import('../../prisma.config.js');

  assert.equal(config.datasource.url, process.env.DIRECT_URL ?? process.env.PRISMA_MIGRATION_URL);
});
