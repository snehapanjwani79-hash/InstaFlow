import assert from 'node:assert/strict';
import test from 'node:test';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { createAutomationController } from '../../src/modules/automations/automation.controller.js';
import { createAutomationRouter } from '../../src/modules/automations/automation.routes.js';

const automationId = '11111111-1111-4111-8111-111111111111';
const accountId = '22222222-2222-4222-8222-222222222222';

function testAutomationApp() {
  const service = {
    create: async () => ({ id: automationId, instagramAccountId: accountId, triggerType: 'DM_KEYWORD', status: 'ACTIVE' }),
    list: async () => ({ automations: [], nextCursor: null }),
    get: async () => ({ id: automationId }),
    update: async () => ({ id: automationId }),
    activate: async () => ({ id: automationId }),
    pause: async () => ({ id: automationId }),
    archive: async () => undefined,
  };
  const controller = createAutomationController({ service });
  const router = createAutomationRouter({
    authentication: (req, res, next) => { req.authContext = { userId: 'user-1' }; next(); },
    controller,
  });
  return createApp({ automationRouter: router });
}

test('automation HTTP routes validate requests and return the documented envelope', async () => {
  const app = testAutomationApp();
  const response = await request(app)
    .post('/api/v1/automations')
    .set('origin', 'http://localhost:3000')
    .send({ instagramAccountId: accountId, triggerType: 'DM_KEYWORD', keyword: 'pricing', replyMessage: 'Here you go' });
  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.automation.id, automationId);
  assert.equal(response.headers['access-control-allow-origin'], 'http://localhost:3000');
  assert.equal(response.headers['x-content-type-options'], 'nosniff');

  const invalid = await request(app)
    .post('/api/v1/automations')
    .send({ instagramAccountId: accountId, triggerType: 'DM_KEYWORD', keyword: 'pricing', replyMessage: 'x', unexpected: true });
  assert.equal(invalid.status, 422);
  assert.equal(invalid.body.error.code, 'VALIDATION_ERROR');
});

test('automation HTTP list preserves cursor metadata in the response shape', async () => {
  const response = await request(testAutomationApp()).get('/api/v1/automations?limit=1');
  assert.equal(response.status, 200);
  assert.deepEqual(response.body.meta, { nextCursor: null });
  assert.deepEqual(response.body.data.automations, []);
});
