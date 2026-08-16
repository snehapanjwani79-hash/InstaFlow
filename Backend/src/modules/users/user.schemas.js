import { z } from 'zod';

export const updateUserSchema = z.object({
  displayName: z.string().trim().min(1).max(100).optional(),
  avatarUrl: z.string().trim().url().max(2048).nullable().optional(),
}).strict().refine((value) => Object.keys(value).length > 0, {
  message: 'At least one profile field is required.',
});

