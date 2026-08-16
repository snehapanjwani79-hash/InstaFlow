import { Router } from 'express';
import { metaWebhookController } from './meta-webhook.controller.js';

const router = Router();
router.get('/', metaWebhookController.verify);
router.post('/', metaWebhookController.ingest);

export default router;
