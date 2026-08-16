export function presentDefaultReply(config, accountId) {
  if (!config) {
    return {
      id: null,
      instagramAccountId: accountId,
      enabled: false,
      replyMessage: null,
      linkUrl: null,
      cooldownSeconds: 86400,
      createdAt: null,
      updatedAt: null,
    };
  }
  return {
    id: config.id,
    instagramAccountId: config.instagramAccountId,
    enabled: config.enabled,
    replyMessage: config.replyMessage,
    linkUrl: config.linkUrl ?? null,
    cooldownSeconds: config.cooldownSeconds,
    createdAt: config.createdAt,
    updatedAt: config.updatedAt,
  };
}
