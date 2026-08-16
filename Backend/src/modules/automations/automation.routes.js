import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { validate } from '../../middlewares/validate.js';
import { unprocessableEntity } from '../../shared/errors/app.error.js';
import { automationController } from './automation.controller.js';
import { automationCreateSchema, automationListQuerySchema, automationParamsSchema, automationPatchSchema } from './automation.schemas.js';

export function createAutomationRouter({ authentication = authenticate, controller = automationController } = {}) {
  const router = Router();
  router.use(authentication);
  router.post('/', validate({ body: automationCreateSchema, errorFactory: unprocessableEntity }), controller.create);
  router.get('/', validate({ query: automationListQuerySchema, errorFactory: unprocessableEntity }), controller.list);
  router.get('/:id', validate({ params: automationParamsSchema, errorFactory: unprocessableEntity }), controller.get);
  router.patch('/:id', validate({ params: automationParamsSchema, body: automationPatchSchema, errorFactory: unprocessableEntity }), controller.update);
  router.post('/:id/activate', validate({ params: automationParamsSchema, errorFactory: unprocessableEntity }), controller.activate);
  router.post('/:id/pause', validate({ params: automationParamsSchema, errorFactory: unprocessableEntity }), controller.pause);
  router.delete('/:id', validate({ params: automationParamsSchema, errorFactory: unprocessableEntity }), controller.archive);
  return router;
}

export default createAutomationRouter();
