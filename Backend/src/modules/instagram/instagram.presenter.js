export function presentInstagramAccount(account) {
  return {
    id: account.id,
    username: account.username,
    connectionStatus: account.connectionStatus,
    connectedAt: account.connectedAt,
    lastValidatedAt: account.lastValidatedAt ?? null,
    disconnectedAt: account.disconnectedAt ?? null,
  };
}

export function presentMedia(media) {
  return {
    id: media.id,
    caption: media.caption ?? null,
    mediaType: media.mediaType ?? null,
    mediaUrl: media.mediaUrl ?? null,
    permalink: media.permalink ?? null,
    timestamp: media.timestamp ?? null,
    thumbnailUrl: media.thumbnailUrl ?? null,
  };
}
