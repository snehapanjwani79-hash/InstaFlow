import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { validate } from '../../middlewares/validate.js';
import { unprocessableEntity } from '../../shared/errors/app.error.js';
import { defaultReplyController } from './default-reply.controller.js';
import { defaultReplyParamsSchema, defaultReplyPatchSchema, defaultReplyPutSchema } from './default-reply.schemas.js';

const router = Router({ mergeParams: true });
router.use(authenticate);
router.get('/', validate({ params: defaultReplyParamsSchema, errorFactory: unprocessableEntity }), defaultReplyController.get);
router.put('/', validate({ params: defaultReplyParamsSchema, body: defaultReplyPutSchema, errorFactory: unprocessableEntity }), defaultReplyController.put);
router.patch('/', validate({ params: defaultReplyParamsSchema, body: defaultReplyPatchSchema, errorFactory: unprocessableEntity }), defaultReplyController.patch);

export default router;
