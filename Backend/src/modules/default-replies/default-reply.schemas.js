import { z } from 'zod';

const replyMessage = z.string().trim().min(1).max(1000);
const linkUrl = z.string().trim().max(2048).url().refine((value) => {
  const url = new URL(value);
  return url.protocol === 'https:' && !url.username && !url.password;
}, 'Link must be an HTTPS URL without credentials.').nullable().optional();

export const defaultReplyParamsSchema = z.object({ accountId: z.string().uuid() }).strict();
export const defaultReplyPutSchema = z.object({
  enabled: z.boolean(),
  replyMessage,
  linkUrl,
  cooldownSeconds: z.number().int().min(60).max(604800),
}).strict();
export const defaultReplyPatchSchema = z.object({
  enabled: z.boolean().optional(),
  replyMessage: replyMessage.optional(),
  linkUrl,
  cooldownSeconds: z.number().int().min(60).max(604800).optional(),
}).strict().refine((value) => Object.keys(value).length > 0, 'At least one field is required.');

export function validateDefaultReplyCandidate(candidate) {
  return defaultReplyPutSchema.parse(candidate);
}
