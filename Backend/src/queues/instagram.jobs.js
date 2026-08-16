import { z } from 'zod';

export const INSTAGRAM_QUEUE_NAME = 'instagram-events';
export const INSTAGRAM_COMMENT_JOB = 'instagram.comment.received';
export const INSTAGRAM_MESSAGE_JOB = 'instagram.message.received';

export const instagramJobSchema = z.object({
  schemaVersion: z.literal(1),
  webhookEventId: z.string().uuid(),
  eventType: z.enum(['COMMENT_CREATED', 'MESSAGE_RECEIVED']),
}).strict();

export function jobNameFor(eventType) {
  if (eventType === 'COMMENT_CREATED') return INSTAGRAM_COMMENT_JOB;
  if (eventType === 'MESSAGE_RECEIVED') return INSTAGRAM_MESSAGE_JOB;
  throw new Error(`Unsupported Instagram event type: ${eventType}`);
}

export function createInstagramJob(event) {
  return instagramJobSchema.parse({
    schemaVersion: 1,
    webhookEventId: event.id,
    eventType: event.eventType,
  });
}
