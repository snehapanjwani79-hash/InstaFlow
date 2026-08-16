import { z } from 'zod';

export const executionListSchema = z.object({
  accountId: z.string().uuid().optional(),
  ruleId: z.string().uuid().optional(),
  status: z.enum(['PROCESSING', 'SENT', 'FAILED', 'NO_RULE_MATCH', 'SKIPPED_COOLDOWN', 'SKIPPED_POLICY']).optional(),
  cursor: z.string().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(25),
}).strict();
