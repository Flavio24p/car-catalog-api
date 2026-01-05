/*
  Warnings:

  - A unique constraint covering the columns `[modelId,slug]` on the table `Generation` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `slug` to the `Generation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Generation" ADD COLUMN     "slug" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Generation_modelId_slug_key" ON "Generation"("modelId", "slug");
