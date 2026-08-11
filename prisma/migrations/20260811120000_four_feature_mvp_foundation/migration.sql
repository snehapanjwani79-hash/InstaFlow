-- Baseline for the approved four-feature MVP data model.
-- This migration is intentionally prepared locally and has not been applied.

CREATE SCHEMA IF NOT EXISTS "public";

CREATE TYPE "RuleStatus" AS ENUM ('ACTIVE', 'PAUSED', 'ARCHIVED');
CREATE TYPE "RuleTriggerType" AS ENUM ('COMMENT_KEYWORD', 'DM_KEYWORD', 'ALL_COMMENTS');
CREATE TYPE "InstagramConnectionStatus" AS ENUM ('CONNECTED', 'REAUTH_REQUIRED', 'DISCONNECTED');
CREATE TYPE "WebhookEventType" AS ENUM ('COMMENT_CREATED', 'MESSAGE_RECEIVED');
CREATE TYPE "WebhookEventStatus" AS ENUM ('RECEIVED', 'PROCESSING', 'PROCESSED', 'FAILED', 'IGNORED');
CREATE TYPE "ExecutionStatus" AS ENUM ('PROCESSING', 'SENT', 'FAILED', 'NO_RULE_MATCH', 'SKIPPED_COOLDOWN', 'SKIPPED_POLICY');

CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "clerkUserId" TEXT NOT NULL,
    "primaryEmail" TEXT,
    "displayName" TEXT,
    "avatarUrl" TEXT,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "InstagramAccount" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "instagramUserId" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "tokenCiphertext" TEXT,
    "tokenIv" TEXT,
    "tokenAuthTag" TEXT,
    "tokenKeyVersion" INTEGER,
    "tokenExpiresAt" TIMESTAMP(3),
    "tokenScopes" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "connectionStatus" "InstagramConnectionStatus" NOT NULL DEFAULT 'CONNECTED',
    "connectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastValidatedAt" TIMESTAMP(3),
    "disconnectedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "InstagramAccount_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "AutomationRule" (
    "id" TEXT NOT NULL,
    "instagramAccountId" TEXT NOT NULL,
    "triggerType" "RuleTriggerType" NOT NULL,
    "postId" TEXT,
    "keyword" TEXT,
    "keywordNormalized" TEXT,
    "replyMessage" TEXT NOT NULL,
    "linkUrl" TEXT,
    "status" "RuleStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "AutomationRule_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DefaultReplyConfig" (
    "id" TEXT NOT NULL,
    "instagramAccountId" TEXT NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "replyMessage" TEXT NOT NULL,
    "linkUrl" TEXT,
    "cooldownSeconds" INTEGER NOT NULL DEFAULT 86400,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "DefaultReplyConfig_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DefaultReplyRecipientState" (
    "id" TEXT NOT NULL,
    "instagramAccountId" TEXT NOT NULL,
    "externalRecipientId" TEXT NOT NULL,
    "blockedUntil" TIMESTAMP(3),
    "lastAttemptAt" TIMESTAMP(3),
    "lastSentAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "DefaultReplyRecipientState_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "WebhookEvent" (
    "id" TEXT NOT NULL,
    "instagramAccountId" TEXT,
    "eventType" "WebhookEventType" NOT NULL,
    "externalAccountId" TEXT NOT NULL,
    "externalEventId" TEXT NOT NULL,
    "payloadVersion" INTEGER NOT NULL DEFAULT 1,
    "normalizedPayload" JSONB NOT NULL,
    "status" "WebhookEventStatus" NOT NULL DEFAULT 'RECEIVED',
    "deliveryCount" INTEGER NOT NULL DEFAULT 1,
    "attemptCount" INTEGER NOT NULL DEFAULT 0,
    "receivedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastReceivedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "processingStartedAt" TIMESTAMP(3),
    "processedAt" TIMESTAMP(3),
    "lastErrorCode" TEXT,
    "lastErrorMessage" TEXT,
    CONSTRAINT "WebhookEvent_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ExecutionLog" (
    "id" TEXT NOT NULL,
    "webhookEventId" TEXT NOT NULL,
    "instagramAccountId" TEXT NOT NULL,
    "automationRuleId" TEXT,
    "defaultReplyConfigId" TEXT,
    "externalRecipientId" TEXT NOT NULL,
    "status" "ExecutionStatus" NOT NULL,
    "metaMessageId" TEXT,
    "attemptCount" INTEGER NOT NULL DEFAULT 0,
    "errorCode" TEXT,
    "errorMessage" TEXT,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),
    "durationMs" INTEGER,
    CONSTRAINT "ExecutionLog_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "User_clerkUserId_key" ON "User"("clerkUserId");
CREATE UNIQUE INDEX "InstagramAccount_instagramUserId_key" ON "InstagramAccount"("instagramUserId");
CREATE INDEX "InstagramAccount_userId_connectionStatus_idx" ON "InstagramAccount"("userId", "connectionStatus");
CREATE INDEX "AutomationRule_instagramAccountId_triggerType_status_postId_idx" ON "AutomationRule"("instagramAccountId", "triggerType", "status", "postId", "keywordNormalized");
CREATE INDEX "AutomationRule_instagramAccountId_status_createdAt_idx" ON "AutomationRule"("instagramAccountId", "status", "createdAt");
CREATE UNIQUE INDEX "DefaultReplyConfig_instagramAccountId_key" ON "DefaultReplyConfig"("instagramAccountId");
CREATE UNIQUE INDEX "DefaultReplyRecipientState_instagramAccountId_externalRecip_key" ON "DefaultReplyRecipientState"("instagramAccountId", "externalRecipientId");
CREATE INDEX "WebhookEvent_status_receivedAt_idx" ON "WebhookEvent"("status", "receivedAt");
CREATE INDEX "WebhookEvent_instagramAccountId_receivedAt_idx" ON "WebhookEvent"("instagramAccountId", "receivedAt");
CREATE UNIQUE INDEX "WebhookEvent_eventType_externalAccountId_externalEventId_key" ON "WebhookEvent"("eventType", "externalAccountId", "externalEventId");
CREATE UNIQUE INDEX "ExecutionLog_webhookEventId_key" ON "ExecutionLog"("webhookEventId");
CREATE INDEX "ExecutionLog_instagramAccountId_startedAt_idx" ON "ExecutionLog"("instagramAccountId", "startedAt");
CREATE INDEX "ExecutionLog_automationRuleId_startedAt_idx" ON "ExecutionLog"("automationRuleId", "startedAt");
CREATE INDEX "ExecutionLog_defaultReplyConfigId_startedAt_idx" ON "ExecutionLog"("defaultReplyConfigId", "startedAt");
CREATE INDEX "ExecutionLog_status_startedAt_idx" ON "ExecutionLog"("status", "startedAt");

ALTER TABLE "AutomationRule" ADD CONSTRAINT "automation_rule_shape_ck" CHECK (
  ("triggerType" = 'COMMENT_KEYWORD' AND "postId" IS NOT NULL AND "keyword" IS NOT NULL AND "keywordNormalized" IS NOT NULL)
  OR ("triggerType" = 'DM_KEYWORD' AND "postId" IS NULL AND "keyword" IS NOT NULL AND "keywordNormalized" IS NOT NULL)
  OR ("triggerType" = 'ALL_COMMENTS' AND "postId" IS NOT NULL AND "keyword" IS NULL AND "keywordNormalized" IS NULL)
);

ALTER TABLE "ExecutionLog" ADD CONSTRAINT "execution_source_ck" CHECK (
  NOT ("automationRuleId" IS NOT NULL AND "defaultReplyConfigId" IS NOT NULL)
);

ALTER TABLE "DefaultReplyConfig" ADD CONSTRAINT "default_reply_cooldown_ck"
  CHECK ("cooldownSeconds" BETWEEN 60 AND 604800);

ALTER TABLE "InstagramAccount" ADD CONSTRAINT "token_tuple_ck" CHECK (
  ("tokenCiphertext" IS NULL AND "tokenIv" IS NULL AND "tokenAuthTag" IS NULL AND "tokenKeyVersion" IS NULL)
  OR
  ("tokenCiphertext" IS NOT NULL AND "tokenIv" IS NOT NULL AND "tokenAuthTag" IS NOT NULL AND "tokenKeyVersion" IS NOT NULL)
);

ALTER TABLE "InstagramAccount" ADD CONSTRAINT "connected_token_ck" CHECK (
  "connectionStatus" <> 'CONNECTED'
  OR ("tokenCiphertext" IS NOT NULL AND "tokenIv" IS NOT NULL AND "tokenAuthTag" IS NOT NULL AND "tokenKeyVersion" IS NOT NULL)
);

CREATE UNIQUE INDEX "automation_comment_keyword_live_uq"
  ON "AutomationRule" ("instagramAccountId", "postId", "keywordNormalized")
  WHERE "triggerType" = 'COMMENT_KEYWORD' AND "status" <> 'ARCHIVED';

CREATE UNIQUE INDEX "automation_dm_keyword_live_uq"
  ON "AutomationRule" ("instagramAccountId", "keywordNormalized")
  WHERE "triggerType" = 'DM_KEYWORD' AND "status" <> 'ARCHIVED';

CREATE UNIQUE INDEX "automation_all_comments_active_uq"
  ON "AutomationRule" ("instagramAccountId", "postId")
  WHERE "triggerType" = 'ALL_COMMENTS' AND "status" = 'ACTIVE';

ALTER TABLE "InstagramAccount" ADD CONSTRAINT "InstagramAccount_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "AutomationRule" ADD CONSTRAINT "AutomationRule_instagramAccountId_fkey"
  FOREIGN KEY ("instagramAccountId") REFERENCES "InstagramAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "DefaultReplyConfig" ADD CONSTRAINT "DefaultReplyConfig_instagramAccountId_fkey"
  FOREIGN KEY ("instagramAccountId") REFERENCES "InstagramAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "DefaultReplyRecipientState" ADD CONSTRAINT "DefaultReplyRecipientState_instagramAccountId_fkey"
  FOREIGN KEY ("instagramAccountId") REFERENCES "InstagramAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "WebhookEvent" ADD CONSTRAINT "WebhookEvent_instagramAccountId_fkey"
  FOREIGN KEY ("instagramAccountId") REFERENCES "InstagramAccount"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "ExecutionLog" ADD CONSTRAINT "ExecutionLog_webhookEventId_fkey"
  FOREIGN KEY ("webhookEventId") REFERENCES "WebhookEvent"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ExecutionLog" ADD CONSTRAINT "ExecutionLog_instagramAccountId_fkey"
  FOREIGN KEY ("instagramAccountId") REFERENCES "InstagramAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ExecutionLog" ADD CONSTRAINT "ExecutionLog_automationRuleId_fkey"
  FOREIGN KEY ("automationRuleId") REFERENCES "AutomationRule"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "ExecutionLog" ADD CONSTRAINT "ExecutionLog_defaultReplyConfigId_fkey"
  FOREIGN KEY ("defaultReplyConfigId") REFERENCES "DefaultReplyConfig"("id") ON DELETE SET NULL ON UPDATE CASCADE;
