import app from './app.js';
import { env } from './config/env.js';
import {
  connectDatabase,
  disconnectDatabase,
} from './config/db.js';

async function bootstrap() {
  try {
    // 1. Verify database before starting the API
    await connectDatabase();

    // 2. Start HTTP server
    const server = app.listen(env.PORT, (error) => {
      if (error) {
        throw error;
      }

      console.log(
        `🚀 InstaFlow Backend running in [${env.NODE_ENV}] mode on port ${env.PORT}`
      );

      console.log(
        `🏥 Health Check: http://localhost:${env.PORT}/api/v1/health`
      );
    });

    // Prevent shutdown from running multiple times
    let isShuttingDown = false;

    async function shutdown(signal) {
      if (isShuttingDown) return;

      isShuttingDown = true;

      console.log(`\n⚠️ ${signal} received. Shutting down...`);

      // Force shutdown if graceful shutdown takes too long
      const forceShutdownTimer = setTimeout(() => {
        console.error('❌ Forced shutdown after 10 seconds.');
        process.exit(1);
      }, 10_000);

      server.close(async () => {
        console.log('🛑 HTTP server stopped.');

        try {
          await disconnectDatabase();

          clearTimeout(forceShutdownTimer);

          console.log('✅ Graceful shutdown completed.');

          process.exit(0);
        } catch (error) {
          console.error('❌ Shutdown failed:', error);
          process.exit(1);
        }
      });
    }

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));

  } catch (error) {
    console.error('❌ Server startup aborted:', error);

    await disconnectDatabase();

    process.exit(1);
  }
}

bootstrap();