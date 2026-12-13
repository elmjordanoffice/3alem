-- CV claims (D-084): a candidate's CV, read into typed claims the assessment tests.
-- The CV earns no points; claims decide what is asked and end with a fixed status.
-- CreateEnum
CREATE TYPE "ClaimBand" AS ENUM ('CAPABILITY', 'SCOPE', 'OUTCOME', 'FACT');

-- CreateEnum
CREATE TYPE "ClaimStatus" AS ENUM ('PENDING', 'SHOWN', 'PARTLY_SHOWN', 'NOT_SHOWN', 'ACCOUNT_CONSISTENT', 'ACCOUNT_LITTLE_DETAIL', 'WORTH_CLARIFYING', 'NEEDS_DOCUMENT', 'CANDIDATE_RECORD', 'CONFIRMED_WITH_ISSUER', 'NOT_COVERED');

-- AlterTable
ALTER TABLE "assessment_session" ADD COLUMN     "claimFocus" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "cvText" TEXT;

-- CreateTable
CREATE TABLE "cv_claim" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "organizationId" TEXT,
    "subjectUserId" TEXT,
    "position" INTEGER NOT NULL,
    "band" "ClaimBand" NOT NULL,
    "kind" TEXT NOT NULL,
    "quote" TEXT NOT NULL,
    "quoteStart" INTEGER,
    "quoteEnd" INTEGER,
    "topic" TEXT NOT NULL,
    "skills" TEXT[],
    "roleInClaim" TEXT NOT NULL,
    "claimedLevel" INTEGER,
    "facts" JSONB NOT NULL DEFAULT '{}',
    "selected" BOOLEAN NOT NULL DEFAULT false,
    "probeItemId" TEXT,
    "status" "ClaimStatus" NOT NULL DEFAULT 'PENDING',
    "statusDetail" JSONB NOT NULL DEFAULT '{}',
    "readerVersion" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cv_claim_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "cv_claim_sessionId_position_idx" ON "cv_claim"("sessionId", "position");

-- AddForeignKey
ALTER TABLE "cv_claim" ADD CONSTRAINT "cv_claim_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "assessment_session"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Same access as the rest of the session: the owning organisation, or the person themselves.
ALTER TABLE "cv_claim" ENABLE ROW LEVEL SECURITY;
CREATE POLICY org_or_subject ON "cv_claim" FOR ALL
  USING (("organizationId" IS NOT NULL AND "organizationId" = app_org()) OR ("subjectUserId" IS NOT NULL AND "subjectUserId" = app_user()))
  WITH CHECK (("organizationId" IS NOT NULL AND "organizationId" = app_org()) OR ("subjectUserId" IS NOT NULL AND "subjectUserId" = app_user()));
