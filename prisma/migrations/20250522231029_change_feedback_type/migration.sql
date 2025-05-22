/*
  Warnings:

  - You are about to drop the column `feedBack` on the `Interview` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Interview" DROP COLUMN "feedBack",
ADD COLUMN     "feedback" TEXT;
