import { env as defaultEnv } from '../config/env.js';

export async function cleanupRetention({ prisma, env = defaultEnv, now = () => new Date() } = {}) {
  const executionCutoff = new Date(now().getTime() - env.EXECUTION_RETENTION_DAYS * 86400000);
  const webhookCutoff = new Date(now().getTime() - env.WEBHOOK_RETENTION_DAYS * 86400000);
  const executions = await prisma.executionLog.deleteMany({ where: { startedAt: { lt: executionCutoff } } });
  const webhooks = await prisma.webhookEvent.deleteMany({ where: { receivedAt: { lt: webhookCutoff } } });
  return { executionsDeleted: executions.count, webhookEventsDeleted: webhooks.count, executionCutoff, webhookCutoff };
}

export function startRetentionCleanup({ cleanup = cleanupRetention, intervalDays = 1, ...options } = {}) {
  const timer = setInterval(() => { void cleanup(options); }, intervalDays * 86400000);
  timer.unref?.();
  return () => clearInterval(timer);
}
