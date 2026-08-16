import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { validate } from '../../middlewares/validate.js';
import { unprocessableEntity } from '../../shared/errors/app.error.js';
import { executionController } from './execution.controller.js';
import { executionListSchema } from './execution.schemas.js';

const router = Router();
router.use(authenticate);
router.get('/', validate({ query: executionListSchema, errorFactory: unprocessableEntity }), executionController.list);

export default router;
