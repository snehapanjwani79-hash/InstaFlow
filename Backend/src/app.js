import express from 'express';
import helmet from 'helmet';
import './config/sentry.js';
import healthRoutes from './health/health.routes.js';
import { createClerkRequestMiddleware } from './config/clerk.js';
import { requestId } from './middlewares/request-id.js';
import { requestLogger } from './config/logger.js';
import { notFoundHandler } from './middlewares/not-found.js';
import { errorHandler } from './middlewares/error.middleware.js';
import authRoutes from './modules/auth/auth.routes.js';
import userRoutes from './modules/users/user.routes.js';
import instagramRoutes from './modules/instagram/instagram.routes.js';
import automationRoutes from './modules/automations/automation.routes.js';
import defaultReplyRoutes from './modules/default-replies/default-reply.routes.js';
import metaWebhookRoutes from './modules/webhooks/meta-webhook.routes.js';
import analyticsRoutes from './modules/analytics/analytics.routes.js';
import executionRoutes from './modules/executions/execution.routes.js';
import { createApiRateLimiter, createCorsMiddleware } from './middlewares/security.js';

export function createApp({ automationRouter = automationRoutes } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(createCorsMiddleware());
  app.use(requestId);
  app.use(requestLogger);
  app.use(createClerkRequestMiddleware());
  app.use('/api/v1', createApiRateLimiter());
  app.use('/api/v1/webhooks/instagram', express.raw({ type: 'application/json', limit: '1mb' }), metaWebhookRoutes);
  app.use(express.json({
    limit: '256kb',
    verify: (req, res, buffer) => {
      if (req.originalUrl.startsWith('/api/v1/auth/clerk/webhook')) req.rawBody = Buffer.from(buffer);
    },
  }));
  app.use('/api/v1/health', healthRoutes);
  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1', userRoutes);
  app.use('/api/v1/instagram', instagramRoutes);
  app.use('/api/v1/automations', automationRouter);
  app.use('/api/v1/instagram/accounts/:accountId/default-reply', defaultReplyRoutes);
  app.use('/api/v1/analytics', analyticsRoutes);
  app.use('/api/v1/executions', executionRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}

const app = createApp();

export default app;
