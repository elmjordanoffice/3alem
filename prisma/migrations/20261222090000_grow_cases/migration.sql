-- Deep cases in My growth (D-085): ratings for every response, how close they were, and one thing to try at work.
-- AlterTable
ALTER TABLE "grow_answer" ALTER COLUMN "choice" DROP NOT NULL,
ADD COLUMN     "ratings" INTEGER[] DEFAULT ARRAY[]::INTEGER[],
ADD COLUMN     "score" DOUBLE PRECISION;

-- CreateTable
CREATE TABLE "grow_experiment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "caseId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'OPEN',
    "note" TEXT,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "closedAt" TIMESTAMP(3),

    CONSTRAINT "grow_experiment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "grow_experiment_userId_startedAt_idx" ON "grow_experiment"("userId", "startedAt");

-- AddForeignKey
ALTER TABLE "grow_experiment" ADD CONSTRAINT "grow_experiment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Private to the person, like the rest of Grow.
ALTER TABLE "grow_experiment" ENABLE ROW LEVEL SECURITY;
CREATE POLICY owner_only ON "grow_experiment" FOR ALL USING ("userId" = app_user()) WITH CHECK ("userId" = app_user());
