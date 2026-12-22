-- CVs read from a scan or a photo (D-094): remember it, so people can check the reading.
-- AlterTable
ALTER TABLE "invitation" ADD COLUMN     "cvScanned" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "assessment_session" ADD COLUMN     "cvScanned" BOOLEAN NOT NULL DEFAULT false;
