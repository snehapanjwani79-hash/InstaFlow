import { z } from 'zod';

const range = z.enum(['last7Days', 'last30Days']).default('last7Days');

export const analyticsQuerySchema = z.object({
  accountId: z.string().uuid().optional(),
  from: z.coerce.date().optional(),
  to: z.coerce.date().optional(),
  range,
}).strict().superRefine((value, context) => {
  if (value.from && value.to && value.from >= value.to) {
    context.addIssue({ code: 'custom', path: ['from'], message: 'from must be earlier than to.' });
  }
  const from = value.from ?? new Date(Date.now() - (value.range === 'last30Days' ? 30 : 7) * 86400000);
  const to = value.to ?? new Date();
  if (to.getTime() - from.getTime() > 90 * 86400000) {
    context.addIssue({ code: 'custom', path: ['from'], message: 'Analytics ranges cannot exceed 90 days.' });
  }
});

export const automationAnalyticsParamsSchema = z.object({ id: z.string().uuid() }).strict();
