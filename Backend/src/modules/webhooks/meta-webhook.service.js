import { prisma as defaultPrisma } from '../../config/db.js';
import { createInstagramEventProcessor } from '../../workers/instagram.processor.js';

export function createMetaWebhookService({
  prisma = defaultPrisma,
  processEvent = createInstagramEventProcessor({ prisma }),
  now = () => new Date(),
} = {}) {
  return {
    async ingest(events) {
      const accepted = [];
      for (const event of events) {
        const record = await prisma.webhookEvent.upsert({
          where: {
            eventType_externalAccountId_externalEventId: {
              eventType: event.eventType,
              externalAccountId: event.externalAccountId,
              externalEventId: event.externalEventId,
            },
          },
          create: event,
          update: { deliveryCount: { increment: 1 }, lastReceivedAt: now() },
        });
        accepted.push(record.id);
        if (['PROCESSED', 'IGNORED'].includes(record.status)) continue;
        // ponytail: synchronous prototype processing; add a queue only when
        // measured webhook volume makes direct processing insufficient.
        await processEvent({
          schemaVersion: 1,
          webhookEventId: record.id,
          eventType: record.eventType,
        });
      }
      return accepted;
    },
  };
}

export const metaWebhookService = createMetaWebhookService();
