-- Add the professional Instagram ID used by webhook entry.id and Meta messaging.
-- Existing rows remain valid and are backfilled by the application after deployment.
ALTER TABLE "InstagramAccount" ADD COLUMN "instagramWebhookUserId" TEXT;

CREATE UNIQUE INDEX "InstagramAccount_instagramWebhookUserId_key"
  ON "InstagramAccount"("instagramWebhookUserId");
