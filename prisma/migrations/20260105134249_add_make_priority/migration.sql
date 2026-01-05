-- AlterTable
ALTER TABLE "Make" ADD COLUMN     "priority" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE INDEX "Make_priority_name_idx" ON "Make"("priority", "name");
