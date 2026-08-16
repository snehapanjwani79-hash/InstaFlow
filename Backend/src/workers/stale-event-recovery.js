import { env as defaultEnv } from '../config/env.js';
import { logger, safeError } from '../config/logger.js';

export async function recoverStaleEvents({
  prisma,
  queueProvider,
  env = defaultEnv,
  now = () => new Date(),
  staleAfterSeconds = env.STALE_EVENT_AFTER_SECONDS,
  limit = 100,
} = {}) {
  const cutoff = new Date(now().getTime() - staleAfterSeconds * 1000);
  const stale = await prisma.webhookEvent.findMany({
    where: { status: 'PROCESSING', processingStartedAt: { lt: cutoff } },
    orderBy: { processingStartedAt: 'asc' },
    take: limit,
    include: { executionLog: { select: { id: true, status: true } } },
  });
  let requeued = 0;
  let quarantined = 0;
  for (const event of stale) {
    if (event.executionLog?.status === 'PROCESSING') {
      await prisma.$transaction(async (tx) => {
        await tx.executionLog.update({ where: { id: event.executionLog.id }, data: { status: 'FAILED', errorCode: 'STALE_PROCESSING_EVENT', errorMessage: 'Worker stopped while the provider result was unresolved.', completedAt: now() } });
        await tx.webhookEvent.update({ where: { id: event.id }, data: { status: 'FAILED', processedAt: now(), lastErrorCode: 'STALE_PROCESSING_EVENT', lastErrorMessage: 'Provider send outcome was ambiguous; event was quarantined.' } });
      });
      quarantined += 1;
      continue;
    }
    await prisma.webhookEvent.update({ where: { id: event.id }, data: { status: 'RECEIVED', processingStartedAt: null, lastErrorCode: 'STALE_BEFORE_EXECUTION', lastErrorMessage: 'Event was returned to the queue after a worker interruption.' } });
    try {
      await queueProvider().addEvent(event);
      requeued += 1;
    } catch (error) {
      logger.error({ error: safeError(error), webhookEventId: event.id }, 'stale webhook event requeue failed');
      await prisma.webhookEvent.update({ where: { id: event.id }, data: { status: 'PROCESSING', processingStartedAt: now(), lastErrorCode: 'RETRYABLE_QUEUE_UNAVAILABLE', lastErrorMessage: 'Queue was unavailable while recovering the event.' } });
    }
  }
  return { scanned: stale.length, requeued, quarantined };
}

export function startStaleEventRecovery({ recover = recoverStaleEvents, intervalSeconds = defaultEnv.STALE_EVENT_SWEEP_INTERVAL_SECONDS, ...options } = {}) {
  const timer = setInterval(() => { void recover(options).catch((error) => logger.error({ error: safeError(error) }, 'stale webhook recovery failed')); }, intervalSeconds * 1000);
  timer.unref?.();
  return () => clearInterval(timer);
}
