import { prisma as defaultPrisma } from '../../config/db.js';
import { notFound } from '../../shared/errors/app.error.js';

const statusNames = ['SENT', 'FAILED', 'NO_RULE_MATCH', 'SKIPPED_COOLDOWN', 'SKIPPED_POLICY'];
const typeNames = {
  COMMENT_KEYWORD: 'Comment Keyword',
  DM_KEYWORD: 'DM Keyword',
  ALL_COMMENTS: 'All Comments',
};

function dateWindow(query) {
  const to = query.to ?? new Date();
  const from = query.from ?? new Date(to.getTime() - (query.range === 'last30Days' ? 30 : 7) * 86400000);
  return { from, to };
}

function baseWhere(userId, query, from, to) {
  return {
    startedAt: { gte: from, lt: to },
    instagramAccount: { userId },
    ...(query.accountId ? { instagramAccountId: query.accountId } : {}),
  };
}

function countsFromGroups(groups) {
  const counts = Object.fromEntries(statusNames.map((status) => [status, 0]));
  for (const group of groups) counts[group.status] = group._count._all;
  return counts;
}

function chartFor(logs, from, to) {
  const days = Math.max(1, Math.ceil((to.getTime() - from.getTime()) / 86400000));
  const values = Array.from({ length: Math.min(days, 30) }, () => 0);
  const labels = Array.from({ length: values.length }, (_, index) => {
    const date = new Date(to.getTime() - (values.length - index - 1) * 86400000);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).toUpperCase();
  });
  for (const log of logs) {
    const index = Math.floor((new Date(log.startedAt).getTime() - (to.getTime() - values.length * 86400000)) / 86400000);
    if (index >= 0 && index < values.length) values[index] += 1;
  }
  return { chartValues: values, chartLabels: labels };
}

export function createAnalyticsService({ prisma = defaultPrisma } = {}) {
  async function ensureAccount(userId, accountId) {
    if (!accountId) return;
    const account = await prisma.instagramAccount.findFirst({ where: { id: accountId, userId }, select: { id: true } });
    if (!account) throw notFound('Instagram account was not found.');
  }

  async function groupedLogs(where) {
    return prisma.executionLog.groupBy({ by: ['status'], where, _count: { _all: true } });
  }

  async function summary(userId, query) {
    const { from, to } = dateWindow(query);
    await ensureAccount(userId, query.accountId);
    const where = baseWhere(userId, query, from, to);
    const [groups, logs, rules, defaultReply, ruleGroups] = await Promise.all([
      groupedLogs(where),
      prisma.executionLog.findMany({ where, select: { startedAt: true }, orderBy: { startedAt: 'asc' } }),
      prisma.automationRule.findMany({ where: { instagramAccount: { userId }, ...(query.accountId ? { instagramAccountId: query.accountId } : {}) }, select: { id: true, instagramAccountId: true, triggerType: true, status: true } }),
      prisma.defaultReplyConfig.findFirst({ where: { instagramAccount: { userId }, ...(query.accountId ? { instagramAccountId: query.accountId } : {}) }, select: { id: true, instagramAccountId: true, enabled: true } }),
      prisma.executionLog.groupBy({ by: ['automationRuleId', 'defaultReplyConfigId', 'status'], where, _count: { _all: true } }),
    ]);
    const counts = countsFromGroups(groups);
    const rowGroups = new Map();
    for (const group of ruleGroups) {
      const key = group.automationRuleId ?? 'default-reply';
      const row = rowGroups.get(key) ?? { sent: 0, cooled: 0 };
      if (group.status === 'SENT') row.sent += group._count._all;
      if (group.status === 'SKIPPED_COOLDOWN') row.cooled += group._count._all;
      rowGroups.set(key, row);
    }
    const rows = rules.map((rule) => {
      const row = rowGroups.get(rule.id) ?? { sent: 0, cooled: 0 };
      return {
        id: rule.id,
        accountId: rule.instagramAccountId,
        type: typeNames[rule.triggerType],
        statusText: `${rule.status.toLowerCase()} automation`,
        metricsText: `${row.sent} sent`,
        iconName: rule.triggerType === 'DM_KEYWORD' ? 'dm' : rule.triggerType === 'ALL_COMMENTS' ? 'all_comments' : 'comment',
        isActive: rule.status === 'ACTIVE',
      };
    });
    if (defaultReply) {
      const row = rowGroups.get('default-reply') ?? { sent: 0, cooled: 0 };
      rows.push({
        id: defaultReply.id,
        accountId: defaultReply.instagramAccountId,
        type: 'Default Reply',
        statusText: defaultReply.enabled ? 'Enabled' : 'Disabled',
        metricsText: `${row.sent} sent${row.cooled ? ` • ${row.cooled} cooled down` : ''}`,
        iconName: 'reply',
        isActive: defaultReply.enabled,
      });
    }
    const chart = chartFor(logs, from, to);
    const visibleRules = rules.filter((rule) => rule.status !== 'ARCHIVED');
    return {
      responsesSent: counts.SENT,
      growthPercentage: '0% vs previous period',
      totalEvents: Object.values(counts).reduce((sum, value) => sum + value, 0),
      totalAutomations: visibleRules.length + (defaultReply ? 1 : 0),
      activeAutomations: visibleRules.filter((rule) => rule.status === 'ACTIVE').length + (defaultReply?.enabled ? 1 : 0),
      pausedAutomations: visibleRules.filter((rule) => rule.status === 'PAUSED').length + (defaultReply && !defaultReply.enabled ? 1 : 0),
      noMatchCount: counts.NO_RULE_MATCH,
      failedCount: counts.FAILED,
      ...chart,
      automationRowSummaries: rows,
      isDelayed: false,
      range: { from, to },
    };
  }

  async function automation(userId, ruleId, query) {
    const { from, to } = dateWindow(query);
    const rule = await prisma.automationRule.findFirst({ where: { id: ruleId, instagramAccount: { userId } }, select: { id: true, triggerType: true, status: true } });
    if (!rule) throw notFound('Automation rule was not found.');
    const where = { ...baseWhere(userId, { ...query, accountId: undefined }, from, to), automationRuleId: ruleId };
    const [groups, logs] = await Promise.all([
      groupedLogs(where),
      prisma.executionLog.findMany({ where, select: { startedAt: true, status: true }, orderBy: { startedAt: 'asc' } }),
    ]);
    const counts = countsFromGroups(groups);
    const chart = chartFor(logs, from, to);
    return {
      id: rule.id,
      triggerType: rule.triggerType,
      status: rule.status,
      sentCount: counts.SENT,
      failedCount: counts.FAILED,
      noMatchCount: counts.NO_RULE_MATCH,
      cooldownActiveCount: counts.SKIPPED_COOLDOWN,
      totalEvents: Object.values(counts).reduce((sum, value) => sum + value, 0),
      ...chart,
      recentTrend: chart.chartLabels.map((label, index) => ({ label, count: chart.chartValues[index] })),
      range: { from, to },
    };
  }

  return { summary, automation };
}

export const analyticsService = createAnalyticsService();
