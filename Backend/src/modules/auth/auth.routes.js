import { Router } from 'express';
import { clerkWebhookController } from './clerk-webhook.controller.js';

const router = Router();

router.post('/clerk/webhook', clerkWebhookController);

export default router;
