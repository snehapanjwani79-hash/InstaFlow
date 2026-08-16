CREATE TABLE "InstagramOAuthState" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "stateHash" TEXT NOT NULL,
    "returnRoute" TEXT NOT NULL,
    "accountId" TEXT,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "consumedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "InstagramOAuthState_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "InstagramOAuthState_stateHash_key" ON "InstagramOAuthState"("stateHash");
CREATE INDEX "InstagramOAuthState_expiresAt_idx" ON "InstagramOAuthState"("expiresAt");
CREATE INDEX "InstagramOAuthState_userId_createdAt_idx" ON "InstagramOAuthState"("userId", "createdAt");

ALTER TABLE "InstagramOAuthState" ADD CONSTRAINT "InstagramOAuthState_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
