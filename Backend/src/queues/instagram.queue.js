import { Queue } from 'bullmq';
import { createRedisConnection } from '../config/redis.js';
import { createInstagramJob, INSTAGRAM_QUEUE_NAME, jobNameFor } from './instagram.jobs.js';

export function providerAwareBackoff(attemptsMade, type, error, job) {
  const retryAfterMs = Number(job?.data?.retryAfterMs);
  if (Number.isFinite(retryAfterMs) && retryAfterMs > 0) return Math.min(retryAfterMs, 15 * 60 * 1000);
  return Math.min(5000 * (2 ** Math.max(0, attemptsMade - 1)), 15 * 60 * 1000);
}

export function createInstagramQueue({ connection = createRedisConnection() } = {}) {
  const queue = new Queue(INSTAGRAM_QUEUE_NAME, { connection });
  return {
    connection,
    queue,
    async addEvent(event) {
      const data = createInstagramJob(event);
      return queue.add(jobNameFor(event.eventType), data, {
        jobId: event.id,
        attempts: 3,
        backoff: { type: 'provider-aware' },
        removeOnComplete: { age: 86400, count: 10000 },
        removeOnFail: false,
      });
    },
    async close() {
      await queue.close();
      await connection.quit();
    },
  };
}

let singleton;
export function getInstagramQueue() {
  singleton ??= createInstagramQueue();
  return singleton;
}

export async function getInstagramQueueHealth() {
  if (!process.env.REDIS_URL) return { status: 'not_configured', counts: null };
  try {
    const queue = getInstagramQueue();
    const counts = await queue.queue.getJobCounts('waiting', 'active', 'completed', 'failed', 'delayed');
    return { status: 'healthy', counts };
  } catch (error) {
    return { status: 'unhealthy', counts: null, error };
  }
}

export async function closeInstagramQueue() {
  if (!singleton) return;
  const current = singleton;
  singleton = undefined;
  await current.close();
}
