import { env } from '../../config/env.js';
import { AppError, badRequest, forbidden } from '../../shared/errors/app.error.js';
import { normalizeMetaEvents } from './meta-event-normalizer.js';
import { verifyMetaSignature } from './meta-signature.js';
import { metaWebhookService as defaultService } from './meta-webhook.service.js';

export function createMetaWebhookController({ service = defaultService, config = env } = {}) {
  return {
    verify: (req, res, next) => {
      try {
        const mode = req.query['hub.mode'];
        const token = req.query['hub.verify_token'];
        const challenge = req.query['hub.challenge'];
        if (mode !== 'subscribe' || typeof token !== 'string' || token.length === 0 || typeof challenge !== 'string' || challenge.length === 0 || !config.META_WEBHOOK_VERIFY_TOKEN || token !== config.META_WEBHOOK_VERIFY_TOKEN) {
          throw forbidden('Instagram webhook verification failed.');
        }
        return res.status(200).type('text/plain').send(challenge);
      } catch (error) { return next(error); }
    },
    ingest: async (req, res, next) => {
      try {
        if (!verifyMetaSignature(req.body, req.get('x-hub-signature-256'), config.META_APP_SECRET)) {
          throw new AppError('Instagram webhook signature is invalid.', { code: 'INVALID_WEBHOOK_SIGNATURE', status: 403 });
        }
        let payload;
        try { payload = JSON.parse(req.body.toString('utf8')); } catch { throw badRequest('Instagram webhook JSON is malformed.'); }
        const events = normalizeMetaEvents(payload);
        if (events.length > 0) await service.ingest(events);
        return res.status(200).json({ success: true });
      } catch (error) { return next(error); }
    },
  };
}

export const metaWebhookController = createMetaWebhookController();
