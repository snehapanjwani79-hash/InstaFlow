import { z } from 'zod';
import { configurationError } from '../shared/errors/app.error.js';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  DATABASE_URL: z.string().url('DATABASE_URL must be a valid PostgreSQL connection URL.'),
  DIRECT_URL: z.string().url('DIRECT_URL must be a valid direct PostgreSQL connection URL.').optional(),
  CLERK_SECRET_KEY: z.string().min(1).optional(),
  CLERK_PUBLISHABLE_KEY: z.string().min(1).optional(),
  CLERK_JWT_KEY: z.string().min(1).optional(),
  CLERK_WEBHOOK_SIGNING_SECRET: z.string().min(1).optional(),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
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

  return result.data;
}

export const env = parseEnv();
