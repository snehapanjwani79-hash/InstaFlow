import { z } from 'zod';

const returnRoute = z.string().trim().min(1).max(512);

export const oauthStartSchema = z.object({ returnRoute: returnRoute.optional() }).strict();
export const accountParamsSchema = z.object({ id: z.string().uuid() }).strict();
export const disconnectSchema = z.object({ confirm: z.literal(true) }).strict();
export const accountListQuerySchema = z.object({
  cursor: z.string().trim().min(1).max(256).optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
}).strict();
export const mediaQuerySchema = z.object({
  cursor: z.string().trim().min(1).max(256).optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
}).strict();
export const oauthCallbackQuerySchema = z.object({
  state: z.string().min(32).max(256),
  code: z.string().min(1).max(4096).optional(),
  error: z.string().min(1).max(128).optional(),
  error_description: z.string().max(512).optional(),
  error_reason: z.string().max(128).optional(),
}).strict();
