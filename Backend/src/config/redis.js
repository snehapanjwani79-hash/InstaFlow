import IORedis from 'ioredis';
import { env } from './env.js';
import { configurationError } from '../shared/errors/app.error.js';

export function createRedisConnection({ url = env.REDIS_URL } = {}) {
  if (!url) throw configurationError('REDIS_URL is required for Instagram event queue processing.');
  return new IORedis(url, {
    maxRetriesPerRequest: null,
    enableReadyCheck: true,
    lazyConnect: true,
  });
}
