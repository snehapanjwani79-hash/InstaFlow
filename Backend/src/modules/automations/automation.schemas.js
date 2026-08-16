import { z } from 'zod';
import { normalizeKeyword } from '../../shared/keyword-normalizer.js';

const id = z.string().uuid();
const postId = z.string().trim().min(1).max(256);
const optionalPostId = postId.nullable().optional();
const keyword = z.string().max(100).refine((value) => normalizeKeyword(value).length > 0, 'Keyword must not be empty.');
const replyMessage = z.string().trim().min(1).max(1000);
const linkUrl = z.string().trim().max(2048).url().refine((value) => {
  const url = new URL(value);
  return url.protocol === 'https:' && !url.username && !url.password;
}, 'Link must be an HTTPS URL without credentials.').nullable().optional();
const initialStatus = z.enum(['ACTIVE', 'PAUSED']).default('ACTIVE');

const sharedCreate = {
  instagramAccountId: id,
  replyMessage,
  linkUrl,
  status: initialStatus,
};

export const automationCreateSchema = z.discriminatedUnion('triggerType', [
  z.object({ ...sharedCreate, triggerType: z.literal('COMMENT_KEYWORD'), postId: optionalPostId, keyword }).strict(),
  z.object({ ...sharedCreate, triggerType: z.literal('DM_KEYWORD'), keyword }).strict(),
  z.object({ ...sharedCreate, triggerType: z.literal('ALL_COMMENTS'), postId: optionalPostId }).strict(),
]);

export const automationPatchSchema = z.object({
  postId: postId.nullable().optional(),
  keyword: keyword.nullable().optional(),
  replyMessage: replyMessage.optional(),
  linkUrl,
}).strict().refine((value) => Object.keys(value).length > 0, 'At least one field is required.');

export const automationParamsSchema = z.object({ id }).strict();
export const automationListQuerySchema = z.object({
  accountId: id.optional(),
  triggerType: z.enum(['COMMENT_KEYWORD', 'DM_KEYWORD', 'ALL_COMMENTS']).optional(),
  status: z.enum(['ACTIVE', 'PAUSED', 'ARCHIVED']).optional(),
  cursor: z.string().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
}).strict();

export function validateAutomationCandidate(candidate) {
  const shared = {
    instagramAccountId: candidate.instagramAccountId,
    triggerType: candidate.triggerType,
    replyMessage: candidate.replyMessage,
    linkUrl: candidate.linkUrl ?? undefined,
    status: candidate.status === 'ARCHIVED' ? 'PAUSED' : candidate.status,
  };
  if (candidate.triggerType === 'COMMENT_KEYWORD') {
    return automationCreateSchema.parse({ ...shared, postId: candidate.postId ?? null, keyword: candidate.keyword ?? undefined });
  }
  if (candidate.triggerType === 'DM_KEYWORD') {
    return automationCreateSchema.parse({ ...shared, keyword: candidate.keyword ?? undefined });
  }
  return automationCreateSchema.parse({ ...shared, postId: candidate.postId ?? null });
}
