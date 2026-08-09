import { connectDatabase, disconnectDatabase, prisma } from '../src/config/db.js';

async function runDiagnostic() {
  console.log('🔄 Verifying Supabase PostgreSQL Connection...');
  const startTime = Date.now();
  
  try {
    await connectDatabase();
    const userCount = await prisma.user.count();
    const duration = Date.now() - startTime;
    
    console.log(`📊 Database diagnostic duration: ${duration}ms`);
    console.log(`👤 Total Registered Users: ${userCount}`);
    console.log('🎉 Supabase PostgreSQL Infrastructure Operational!');
  } catch (err) {
    console.error('❌ Database Health Diagnostic Failed:', err);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
}

runDiagnostic();