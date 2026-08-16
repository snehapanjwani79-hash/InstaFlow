import { prisma as defaultPrisma } from '../../config/db.js';
import { notFound } from '../../shared/errors/app.error.js';

function decodeCursor(cursor) {
  if (!cursor) return null;
  try {
    const value = JSON.parse(Buffer.from(cursor, 'base64url').toString('utf8'));
    if (!value?.id || !value?.startedAt) return null;
    return { id: value.id, startedAt: new Date(value.startedAt) };
  } catch { return null; }
}

function encodeCursor(row) {
  return Buffer.from(JSON.stringify({ id: row.id, startedAt: row.startedAt.toISOString() }), 'utf8').toString('base64url');
}

export function createExecutionService({ prisma = defaultPrisma } = {}) {
  return {
    async list(userId, query) {
      if (query.accountId) {
        const account = await prisma.instagramAccount.findFirst({ where: { id: query.accountId, userId }, select: { id: true } });
        if (!account) throw notFound('Instagram account was not found.');
      }
      const cursor = decodeCursor(query.cursor);
      const where = {
        instagramAccount: { userId },
        ...(query.accountId ? { instagramAccountId: query.accountId } : {}),
        ...(query.ruleId ? { automationRuleId: query.ruleId } : {}),
        ...(query.status ? { status: query.status } : {}),
        ...(cursor ? { OR: [{ startedAt: { lt: cursor.startedAt } }, { startedAt: cursor.startedAt, id: { lt: cursor.id } }] } : {}),
      };
      const rows = await prisma.executionLog.findMany({
        where,
        orderBy: [{ startedAt: 'desc' }, { id: 'desc' }],
        take: query.limit + 1,
        select: {
          id: true,
          webhookEventId: true,
          instagramAccountId: true,
          automationRuleId: true,
          defaultReplyConfigId: true,
          externalRecipientId: true,
          status: true,
          metaMessageId: true,
          attemptCount: true,
          errorCode: true,
          startedAt: true,
          completedAt: true,
          durationMs: true,
          automationRule: { select: { triggerType: true } },
          webhookEvent: { select: { eventType: true, normalizedPayload: true } },
        },
      });
      const hasMore = rows.length > query.limit;
      const data = rows.slice(0, query.limit).map((row) => {
        const payload = row.webhookEvent?.normalizedPayload;
        return {
        ...row,
        eventType: row.webhookEvent?.eventType ?? null,
        mediaId: payload?.postId ?? null,
        commentId: payload?.commentId ?? null,
        messageId: payload?.messageId ?? null,
        webhookEvent: undefined,
        automationTriggerType: row.automationRule?.triggerType ?? null,
        automationRule: undefined,
        };
      });
      return { executions: data, nextCursor: hasMore ? encodeCursor(rows[query.limit - 1]) : null };
    },
  };
}

export const executionService = createExecutionService();
