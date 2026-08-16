import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { logger, safeError } from './config/logger.js';
import { createInstagramWorker } from './workers/instagram.worker.js';
import { prisma } from './config/db.js';
import { criticalAlert } from './config/alerts.js';

let runtime;
let shuttingDown = false;

export async function bootstrapWorker() {
  await connectDatabase();
  runtime = createInstagramWorker({ prisma });
  runtime.worker.on('error', (error) => criticalAlert('Instagram worker error', { error, component: 'instagram-worker' }));
  logger.info('Instagram event worker started');
  return runtime;
}

export async function shutdownWorker(signal = 'shutdown') {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info({ signal }, 'worker shutdown started');
  await runtime?.close();
  await disconnectDatabase();
  logger.info({ signal }, 'worker shutdown completed');
}

process.on('SIGINT', () => { void shutdownWorker('SIGINT'); });
process.on('SIGTERM', () => { void shutdownWorker('SIGTERM'); });

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  bootstrapWorker().catch((error) => {
    logger.fatal({ error: safeError(error) }, 'worker startup aborted');
    process.exitCode = 1;
  });
}
