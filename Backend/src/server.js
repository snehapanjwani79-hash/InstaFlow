import app from './app.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { logger, safeError } from './config/logger.js';

let server;
let isShuttingDown = false;
let forceShutdownTimer;

export async function shutdown(signal = 'shutdown', exit = true) {
  if (isShuttingDown) return;
  isShuttingDown = true;
  logger.info({ signal }, 'shutdown started');

  forceShutdownTimer = setTimeout(() => {
    logger.error({ signal }, 'forced shutdown after deadline');
    if (exit) process.exitCode = 1;
  }, 10_000);
  forceShutdownTimer.unref?.();

  try {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    await disconnectDatabase();
    clearTimeout(forceShutdownTimer);
    logger.info({ signal }, 'shutdown completed');
    if (exit) process.exitCode = 0;
  } catch (error) {
    clearTimeout(forceShutdownTimer);
    logger.fatal({ error: safeError(error), signal }, 'shutdown failed');
    if (exit) process.exitCode = 1;
  }
}

export async function bootstrap({ listen = app.listen.bind(app), exit = true } = {}) {
  try {
    await connectDatabase();
    server = await new Promise((resolve, reject) => {
      const httpServer = listen(env.PORT, env.HOST, () => resolve(httpServer));
      httpServer.once('error', reject);
    });

    logger.info({ environment: env.NODE_ENV, host: env.HOST, port: env.PORT }, 'InstaFlow API started');
    return server;
  } catch (error) {
    logger.fatal({ error: safeError(error) }, 'server startup aborted');
    await disconnectDatabase().catch(() => undefined);
    if (exit) process.exitCode = 1;
    throw error;
  }
}

process.on('SIGINT', () => { void shutdown('SIGINT'); });
process.on('SIGTERM', () => { void shutdown('SIGTERM'); });
process.on('unhandledRejection', (reason) => {
  logger.fatal({ error: safeError(reason) }, 'unhandled promise rejection');
  void shutdown('unhandledRejection');
});
process.on('uncaughtException', (error) => {
  logger.fatal({ error: safeError(error) }, 'uncaught exception');
  void shutdown('uncaughtException');
});

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  void bootstrap();
}
