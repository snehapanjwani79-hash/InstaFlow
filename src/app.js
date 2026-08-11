import express from 'express';
import healthRoutes from './health/health.routes.js';
import { createClerkRequestMiddleware } from './config/clerk.js';
import { requestId } from './middlewares/request-id.js';
import { requestLogger } from './config/logger.js';
import { notFoundHandler } from './middlewares/not-found.js';
import { errorHandler } from './middlewares/error.middleware.js';
import authRoutes from './modules/auth/auth.routes.js';

const app = express();

app.disable('x-powered-by');
app.use(requestId);
app.use(requestLogger);
app.use(createClerkRequestMiddleware());
app.use(express.json({
  limit: '256kb',
  verify: (req, res, buffer) => {
    if (req.originalUrl.startsWith('/api/v1/auth/clerk/webhook')) {
      req.rawBody = Buffer.from(buffer);
    }
  },
}));

app.use('/api/v1/health', healthRoutes);
app.use('/api/v1/auth', authRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
