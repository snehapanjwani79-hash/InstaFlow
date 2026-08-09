import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { env } from './env.js';

// PostgreSQL driver adapter
const adapter = new PrismaPg({
  connectionString: env.DATABASE_URL,
});

// Single Prisma Client instance
export const prisma = new PrismaClient({
  adapter,
  log:
    env.NODE_ENV === 'development'
      ? ['query', 'error', 'warn']
      : ['error'],
});

/**
 * Connects to Supabase PostgreSQL database
 * and verifies that queries can be executed.
 */
export async function connectDatabase() {
  try {
    await prisma.$connect();

    await prisma.$queryRaw`SELECT 1`;

    console.log(
      '✅ Database connected successfully (Supabase PostgreSQL / Supavisor)'
    );

    return true;
  } catch (error) {
    console.error(
      '❌ Database connection failure:',
      error.message
    );

    throw error;
  }
}

/**
 * Gracefully disconnects Prisma from PostgreSQL.
 */
export async function disconnectDatabase() {
  try {
    await prisma.$disconnect();

    console.log('🔌 Database connection closed cleanly.');
  } catch (error) {
    console.error(
      '⚠️ Error disconnecting database:',
      error.message
    );
  }
}