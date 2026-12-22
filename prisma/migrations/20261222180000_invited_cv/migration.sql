-- A CV added with the invitation (D-093): the redacted text, until the candidate starts, and who the used CV came from.
-- AlterTable
ALTER TABLE "invitation" ADD COLUMN     "cvAddedAt" TIMESTAMP(3),
ADD COLUMN     "cvText" TEXT;

-- AlterTable
ALTER TABLE "assessment_session" ADD COLUMN     "cvSource" TEXT;

-- Every CV used until now was added by the candidate.
UPDATE "assessment_session" SET "cvSource" = 'candidate' WHERE "cvText" IS NOT NULL;
