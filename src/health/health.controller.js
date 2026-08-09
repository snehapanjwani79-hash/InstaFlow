import { prisma } from '../../config/db.js';

export async function healthCheck(req, res) {
  let dbStatus = 'healthy';
  let dbLatencyMs = null;

  try {
    const dbStart = Date.now();

    await prisma.$queryRaw`SELECT 1`;

    dbLatencyMs = Date.now() - dbStart;
  } catch (error) {
    dbStatus = 'unhealthy';
    console.error('Database health check failed:', error.message);
  }

  const statusCode = dbStatus === 'healthy' ? 200 : 503;

  return res.status(statusCode).json({
    status: dbStatus === 'healthy' ? 'UP' : 'DOWN',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),

    database: {
      provider: 'Supabase PostgreSQL',
      status: dbStatus,
      latencyMs: dbLatencyMs,
    },

    memory: {
      rssMb: Math.round(process.memoryUsage().rss / 1024 / 1024),
      heapUsedMb: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
    },
  });
}