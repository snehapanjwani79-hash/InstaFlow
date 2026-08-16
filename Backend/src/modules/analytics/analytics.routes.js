import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { validate } from '../../middlewares/validate.js';
import { unprocessableEntity } from '../../shared/errors/app.error.js';
import { analyticsController } from './analytics.controller.js';
import { analyticsQuerySchema, automationAnalyticsParamsSchema } from './analytics.schemas.js';

const router = Router();
router.use(authenticate);
router.get('/summary', validate({ query: analyticsQuerySchema, errorFactory: unprocessableEntity }), analyticsController.summary);
router.get('/automations/:id', validate({ params: automationAnalyticsParamsSchema, query: analyticsQuerySchema, errorFactory: unprocessableEntity }), analyticsController.automation);

export default router;
