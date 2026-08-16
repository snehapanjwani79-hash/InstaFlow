import { z } from 'zod';
import { configurationError } from '../shared/errors/app.error.js';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  HOST: z.string().min(1).default('0.0.0.0'),
  DATABASE_URL: z.string().url('DATABASE_URL must be a valid PostgreSQL connection URL.'),
  DIRECT_URL: z.string().url('DIRECT_URL must be a valid direct PostgreSQL connection URL.').optional(),
  CLERK_SECRET_KEY: z.string().min(1).optional(),
  CLERK_PUBLISHABLE_KEY: z.string().min(1).optional(),
  CLERK_JWT_KEY: z.string().min(1).optional(),
  CLERK_WEBHOOK_SIGNING_SECRET: z.string().min(1).optional(),
  META_APP_ID: z.string().min(1).optional(),
  META_APP_SECRET: z.string().min(1).optional(),
  META_OAUTH_REDIRECT_URI: z.string().url().optional(),
  META_API_VERSION: z.string().regex(/^v\d+\.\d+$/).default('v25.0'),
  META_OAUTH_AUTHORIZE_URL: z.string().url().default('https://www.instagram.com/oauth/authorize'),
  META_OAUTH_TOKEN_URL: z.string().url().default('https://api.instagram.com/oauth/access_token'),
  META_GRAPH_API_BASE_URL: z.string().url().default('https://graph.instagram.com'),
  META_REQUIRED_SCOPES: z.string().min(1).refine((value) => value.split(',').some((scope) => scope.trim().length > 0), 'At least one Meta scope is required.').default('instagram_business_basic,instagram_business_manage_comments,instagram_business_manage_messages'),
  META_HTTP_TIMEOUT_MS: z.coerce.number().int().min(100).max(120000).default(10000),
  META_WEBHOOK_VERIFY_TOKEN: z.string().min(16).optional(),
  REDIS_URL: z.string().url().optional(),
  INSTAGRAM_WORKER_CONCURRENCY: z.coerce.number().int().min(1).max(50).default(5),
  INSTAGRAM_ACCOUNT_RATE_LIMIT_MAX: z.coerce.number().int().min(1).max(1000).default(20),
  INSTAGRAM_ACCOUNT_RATE_LIMIT_WINDOW_SECONDS: z.coerce.number().int().min(1).max(3600).default(60),
  INSTAGRAM_APP_DEEP_LINK: z.string().min(1).default('instaflow://oauth/instagram'),
  INSTAGRAM_ALLOWED_RETURN_ROUTES: z.string().default('instaflow://oauth/instagram'),
  INSTAGRAM_OAUTH_STATE_TTL_SECONDS: z.coerce.number().int().min(60).max(900).default(600),
  INSTAGRAM_OAUTH_START_COOLDOWN_SECONDS: z.coerce.number().int().min(1).max(3600).default(10),
  INSTAGRAM_TOKEN_ENCRYPTION_KEY: z.string().optional(),
  INSTAGRAM_TOKEN_ENCRYPTION_KEYS: z.string().optional(),
  INSTAGRAM_TOKEN_KEY_VERSION: z.coerce.number().int().positive().default(1),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  CORS_ALLOWED_ORIGINS: z.string().default('http://localhost:3000,http://localhost:5173'),
  API_RATE_LIMIT_WINDOW_SECONDS: z.coerce.number().int().min(1).max(3600).default(60),
  API_RATE_LIMIT_MAX: z.coerce.number().int().min(1).max(100000).default(120),
  SENTRY_DSN: z.string().url().optional(),
  SENTRY_ENVIRONMENT: z.string().min(1).optional(),
  SENTRY_TRACES_SAMPLE_RATE: z.coerce.number().min(0).max(1).default(0),
  STALE_EVENT_AFTER_SECONDS: z.coerce.number().int().min(60).max(86400).default(900),
  STALE_EVENT_SWEEP_INTERVAL_SECONDS: z.coerce.number().int().min(30).max(86400).default(60),
  EXECUTION_RETENTION_DAYS: z.coerce.number().int().min(1).max(3650).default(90),
  WEBHOOK_RETENTION_DAYS: z.coerce.number().int().min(1).max(3650).default(30),
});

export function parseEnv(input = process.env) {
  const result = envSchema.safeParse(input);

  if (!result.success) {
    throw configurationError('Invalid environment configuration.', result.error);
  }

  if (result.data.NODE_ENV === 'production' && !result.data.CLERK_SECRET_KEY) {
    throw configurationError('CLERK_SECRET_KEY is required in production.');
  }

  if (result.data.NODE_ENV === 'production' && !result.data.CLERK_WEBHOOK_SIGNING_SECRET) {
    throw configurationError('CLERK_WEBHOOK_SIGNING_SECRET is required in production.');
  }

  if (result.data.NODE_ENV === 'production') {
    const requiredProductionValues = [
      ['CLERK_PUBLISHABLE_KEY', result.data.CLERK_PUBLISHABLE_KEY],
      ['META_APP_ID', result.data.META_APP_ID],
      ['META_APP_SECRET', result.data.META_APP_SECRET],
      ['META_OAUTH_REDIRECT_URI', result.data.META_OAUTH_REDIRECT_URI],
      ['META_WEBHOOK_VERIFY_TOKEN', result.data.META_WEBHOOK_VERIFY_TOKEN],
    ];
    const missing = requiredProductionValues.filter(([, value]) => !value).map(([name]) => name);
    if (!result.data.INSTAGRAM_TOKEN_ENCRYPTION_KEY && !result.data.INSTAGRAM_TOKEN_ENCRYPTION_KEYS) {
      missing.push('INSTAGRAM_TOKEN_ENCRYPTION_KEY or INSTAGRAM_TOKEN_ENCRYPTION_KEYS');
    }
    if (missing.length > 0) {
      throw configurationError(`Missing production configuration: ${missing.join(', ')}.`);
    }
  }

  return result.data;
}

export const env = parseEnv();
