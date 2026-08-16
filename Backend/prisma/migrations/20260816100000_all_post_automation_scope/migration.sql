-- Additive migration: preserve existing selected-post rules while allowing
-- postId NULL to represent an account-wide automation.
ALTER TABLE "AutomationRule" DROP CONSTRAINT "automation_rule_shape_ck";

ALTER TABLE "AutomationRule" ADD CONSTRAINT "automation_rule_shape_ck" CHECK (
  ("triggerType" = 'COMMENT_KEYWORD' AND "keyword" IS NOT NULL AND "keywordNormalized" IS NOT NULL)
  OR ("triggerType" = 'DM_KEYWORD' AND "postId" IS NULL AND "keyword" IS NOT NULL AND "keywordNormalized" IS NOT NULL)
  OR ("triggerType" = 'ALL_COMMENTS' AND "keyword" IS NULL AND "keywordNormalized" IS NULL)
);

CREATE UNIQUE INDEX "automation_comment_keyword_all_posts_live_uq"
  ON "AutomationRule" ("instagramAccountId", "keywordNormalized")
  WHERE "triggerType" = 'COMMENT_KEYWORD'
    AND "status" <> 'ARCHIVED'
    AND "postId" IS NULL;

CREATE UNIQUE INDEX "automation_all_comments_all_posts_active_uq"
  ON "AutomationRule" ("instagramAccountId")
  WHERE "triggerType" = 'ALL_COMMENTS'
    AND "status" = 'ACTIVE'
    AND "postId" IS NULL;
