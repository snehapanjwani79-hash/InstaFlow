import cors from 'cors';
import { rateLimit } from 'express-rate-limit';
import { env } from '../config/env.js';

export function allowedOrigins(config = env) {
  return new Set(config.CORS_ALLOWED_ORIGINS.split(',').map((origin) => origin.trim()).filter(Boolean));
}

export function createCorsMiddleware({ config = env } = {}) {
  const origins = allowedOrigins(config);
  return cors({
    credentials: true,
    origin(origin, callback) {
      if (!origin || origins.has(origin)) return callback(null, true);
      return callback(new Error('CORS origin is not allowed.'));
    },
  });
}

export function createApiRateLimiter({ config = env, limit = config.API_RATE_LIMIT_MAX } = {}) {
  return rateLimit({
    windowMs: config.API_RATE_LIMIT_WINDOW_SECONDS * 1000,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (req, res) => res.status(429).json({
      success: false,
      error: { code: 'RATE_LIMITED', message: 'Too many requests. Please try again later.', requestId: req.id },
    }),
  });
}
