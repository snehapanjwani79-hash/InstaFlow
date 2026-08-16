import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { validate } from '../../middlewares/validate.js';
import { unprocessableEntity } from '../../shared/errors/app.error.js';
import { userController } from './user.controller.js';
import { updateUserSchema } from './user.schemas.js';

const router = Router();

router.get('/me', authenticate, userController.getMe);
router.patch('/me', authenticate, validate({ body: updateUserSchema, errorFactory: unprocessableEntity }), userController.updateMe);

export default router;

