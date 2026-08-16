import { connectDatabase, disconnectDatabase, prisma } from '../src/config/db.js';

async function runDiagnostic() {
  const startTime = Date.now();

  try {
    await connectDatabase();
    await prisma.$queryRaw`SELECT 1`;
    console.log(JSON.stringify({
      ok: true,
      durationMs: Date.now() - startTime,
      message: 'Database connectivity verified.',
    }));
  } catch (error) {
    console.error(JSON.stringify({
      ok: false,
      code: error.code || 'DATABASE_UNAVAILABLE',
      message: 'Database connectivity check failed.',
    }));
    process.exitCode = 1;
  } finally {
    await disconnectDatabase().catch(() => undefined);
  }
}

runDiagnostic();
