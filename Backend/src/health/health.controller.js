import { prisma } from '../config/db.js';
import { logger, safeError } from '../config/logger.js';

export function createHealthCheck({ ping = () => prisma.$queryRaw`SELECT 1` } = {}) {
  return async function healthCheck(req, res) {
    let dbStatus = 'healthy';
    let dbLatencyMs = null;

    try {
      const dbStart = Date.now();
      await ping();
      dbLatencyMs = Date.now() - dbStart;
    } catch (error) {
      dbStatus = 'unhealthy';
      logger.error({ error: safeError(error), requestId: req.id }, 'database health check failed');
    }

    const isHealthy = dbStatus === 'healthy';
    return res.status(isHealthy ? 200 : 503).json({
      success: isHealthy,
      data: {
        status: isHealthy ? 'UP' : 'DOWN',
        timestamp: new Date().toISOString(),
        uptimeSeconds: Math.floor(process.uptime()),
        database: {
          status: dbStatus,
          latencyMs: dbLatencyMs,
        },
        memory: {
          rssMb: Math.round(process.memoryUsage().rss / 1024 / 1024),
          heapUsedMb: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        },
      },
      ...(isHealthy ? {} : { error: { code: 'DATABASE_UNAVAILABLE', message: 'A required service readiness check failed.', requestId: req.id } }),
    });
  };
}

export const healthCheck = createHealthCheck();
