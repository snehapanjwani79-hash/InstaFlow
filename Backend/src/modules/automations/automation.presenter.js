export function presentAutomation(rule) {
  return {
    id: rule.id,
    instagramAccountId: rule.instagramAccountId,
    triggerType: rule.triggerType,
    postId: rule.postId ?? null,
    scope: rule.postId ? 'POST' : 'ALL_POSTS',
    keyword: rule.keyword ?? null,
    replyMessage: rule.replyMessage,
    linkUrl: rule.linkUrl ?? null,
    status: rule.status,
    createdAt: rule.createdAt,
    updatedAt: rule.updatedAt,
    ...(rule._count?.executionLogs !== undefined ? { executionCount: rule._count.executionLogs } : {}),
  };
}
