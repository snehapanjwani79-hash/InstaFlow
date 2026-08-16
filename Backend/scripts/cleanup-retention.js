import { prisma, disconnectDatabase } from '../src/config/db.js';
import { cleanupRetention } from '../src/workers/retention-cleanup.js';

await prisma.$connect();
try {
  const result = await cleanupRetention({ prisma });
  console.log(JSON.stringify(result));
} finally {
  await disconnectDatabase();
}
