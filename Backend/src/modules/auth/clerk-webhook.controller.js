import { verifyClerkWebhookRequest as defaultVerifyWebhook } from '../../integrations/clerk/clerk.client.js';
import { clerkWebhookService as defaultWebhookService } from './clerk-webhook.service.js';

export function createClerkWebhookController({
  verifyWebhook = defaultVerifyWebhook,
  webhookService = defaultWebhookService,
} = {}) {
  return async function clerkWebhookController(req, res, next) {
    try {
      const event = await verifyWebhook(req);
      const result = await webhookService.handle(event);

      return res.status(200).json({
        success: true,
        data: {
          received: true,
          eventType: event.type,
          ignored: Boolean(result?.ignored),
        },
      });
    } catch (error) {
      next(error);
    }
  };
}

export const clerkWebhookController = createClerkWebhookController();
