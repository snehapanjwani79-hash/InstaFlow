import { Worker } from 'bullmq';
import { createRedisConnection } from '../config/redis.js';
import { env } from '../config/env.js';
import { INSTAGRAM_QUEUE_NAME } from '../queues/instagram.jobs.js';
import { createInstagramEventProcessor } from './instagram.processor.js';
import { providerAwareBackoff } from '../queues/instagram.queue.js';
import { getInstagramQueue } from '../queues/instagram.queue.js';
import { startStaleEventRecovery } from './stale-event-recovery.js';
import { startRetentionCleanup } from './retention-cleanup.js';
import { env as defaultEnv } from '../config/env.js';

export function createInstagramWorker({ connection = createRedisConnection(), processor, prisma, env = defaultEnv, queueProvider = getInstagramQueue } = {}) {
  const processEvent = processor ?? createInstagramEventProcessor({ redis: connection });
  const worker = new Worker(INSTAGRAM_QUEUE_NAME, (job) => processEvent(job.data, { attemptNumber: job.attemptsMade + 1 }), {
    connection,
    concurrency: env.INSTAGRAM_WORKER_CONCURRENCY,
    settings: { backoffStrategy: providerAwareBackoff },
  });
  const stopStaleRecovery = prisma ? startStaleEventRecovery({ prisma, queueProvider, env }) : () => undefined;
  const stopRetention = prisma ? startRetentionCleanup({ prisma, env }) : () => undefined;
  return {
    worker,
    connection,
    async close() {
      stopStaleRecovery();
      stopRetention();
      await worker.close();
      await connection.quit();
    },
  };
}
