-- AlterTable
ALTER TABLE "grow_profile" ADD COLUMN     "checkedAt" TIMESTAMP(3),
ADD COLUMN     "focus" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "goalKey" TEXT,
ADD COLUMN     "levels" JSONB NOT NULL DEFAULT '{}',
ADD COLUMN     "strengths" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "work" TEXT;

-- CreateTable
CREATE TABLE "grow_answer" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "itemId" TEXT NOT NULL,
    "skillKey" TEXT NOT NULL,
    "areaKey" TEXT NOT NULL,
    "level" INTEGER NOT NULL,
    "choice" INTEGER NOT NULL,
    "correct" BOOLEAN NOT NULL,
    "source" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "grow_answer_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "grow_answer_userId_createdAt_idx" ON "grow_answer"("userId", "createdAt");

-- AddForeignKey
ALTER TABLE "grow_answer" ADD CONSTRAINT "grow_answer_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Answers are private to the person, like the rest of Grow.
ALTER TABLE "grow_answer" ENABLE ROW LEVEL SECURITY;
CREATE POLICY owner_only ON "grow_answer" FOR ALL USING ("userId" = app_user()) WITH CHECK ("userId" = app_user());
