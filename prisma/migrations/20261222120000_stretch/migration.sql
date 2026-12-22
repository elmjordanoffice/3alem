-- The stretch ladder (D-088): how hard a scene someone handles, and what help does.
-- AlterTable
ALTER TABLE "assessment_session" ADD COLUMN     "stretchMinutes" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "stretch_run" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT,
    "organizationId" TEXT,
    "subjectUserId" TEXT,
    "ladder" TEXT NOT NULL,
    "state" JSONB NOT NULL,
    "result" JSONB,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "stretch_run_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "stretch_run_sessionId_key" ON "stretch_run"("sessionId");

-- CreateIndex
CREATE INDEX "stretch_run_subjectUserId_startedAt_idx" ON "stretch_run"("subjectUserId", "startedAt");

-- AddForeignKey
ALTER TABLE "stretch_run" ADD CONSTRAINT "stretch_run_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "assessment_session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stretch_run" ADD CONSTRAINT "stretch_run_subjectUserId_fkey" FOREIGN KEY ("subjectUserId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Same access as the rest of the session: the owning organisation, or the person themselves.
ALTER TABLE "stretch_run" ENABLE ROW LEVEL SECURITY;
CREATE POLICY org_or_subject ON "stretch_run" FOR ALL
  USING (("organizationId" IS NOT NULL AND "organizationId" = app_org()) OR ("subjectUserId" IS NOT NULL AND "subjectUserId" = app_user()))
  WITH CHECK (("organizationId" IS NOT NULL AND "organizationId" = app_org()) OR ("subjectUserId" IS NOT NULL AND "subjectUserId" = app_user()));
