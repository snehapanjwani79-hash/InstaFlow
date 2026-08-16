import { badRequest } from '../../shared/errors/app.error.js';

const MAX_TEXT_LENGTH = 5000;

function boundedText(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length > MAX_TEXT_LENGTH) return null;
  return value;
}

function requiredId(value) {
  return typeof value === 'string' || typeof value === 'number' ? String(value) : null;
}

function normalizeComment(accountId, value, timestamp) {
  const eventId = requiredId(value?.id ?? value?.comment_id);
  const senderId = requiredId(value?.from?.id ?? value?.sender_id);
  const postId = requiredId(value?.media?.id ?? value?.media_id);
  const text = boundedText(value?.text);
  if (!accountId || !eventId || !senderId || !postId || text === null) throw badRequest('Malformed Instagram comment event.');
  return {
    eventType: 'COMMENT_CREATED',
    externalAccountId: accountId,
    externalEventId: eventId,
    payloadVersion: 1,
    normalizedPayload: { schemaVersion: 1, commentId: eventId, postId, senderId, text, timestamp: timestamp ?? null },
  };
}

function normalizeMessage(entryAccountId, item) {
  if (item?.message?.is_echo) return null;
  const eventId = requiredId(item?.message?.mid);
  const senderId = requiredId(item?.sender?.id);
  const recipientId = requiredId(item?.recipient?.id ?? entryAccountId);
  const text = boundedText(item?.message?.text);
  const accountId = entryAccountId || recipientId;
  if (!accountId || !eventId || !senderId || text === null) throw badRequest('Malformed Instagram message event.');
  return {
    eventType: 'MESSAGE_RECEIVED',
    externalAccountId: accountId,
    externalEventId: eventId,
    payloadVersion: 1,
    normalizedPayload: { schemaVersion: 1, messageId: eventId, senderId, recipientId, text, timestamp: item.timestamp ?? null },
  };
}

export function normalizeMetaEvents(payload) {
  if (!payload || typeof payload !== 'object' || !Array.isArray(payload.entry)) throw badRequest('Malformed Instagram webhook payload.');
  const events = [];
  for (const entry of payload.entry) {
    const accountId = requiredId(entry?.id);
    for (const change of Array.isArray(entry?.changes) ? entry.changes : []) {
      if (change?.field === 'comments') events.push(normalizeComment(accountId, change.value, entry.time));
    }
    for (const item of Array.isArray(entry?.messaging) ? entry.messaging : []) {
      if (!item?.message) continue;
      const event = normalizeMessage(accountId, item);
      if (event) events.push(event);
    }
  }
  return events;
}
