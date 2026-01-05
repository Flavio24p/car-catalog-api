-- CreateEnum
CREATE TYPE "FuelType" AS ENUM ('PETROL', 'DIESEL', 'LPG', 'CNG', 'HYBRID', 'PHEV', 'ELECTRIC', 'HYDROGEN');

-- CreateEnum
CREATE TYPE "BodyType" AS ENUM ('HATCHBACK', 'SEDAN', 'SUV', 'COUPE', 'CONVERTIBLE', 'WAGON', 'VAN', 'PICKUP', 'MPV', 'OTHER');

-- CreateEnum
CREATE TYPE "Drivetrain" AS ENUM ('FWD', 'RWD', 'AWD', 'FOUR_X_FOUR');

-- CreateEnum
CREATE TYPE "TransmissionType" AS ENUM ('MANUAL', 'AUTOMATIC', 'CVT', 'DCT', 'SINGLE_SPEED', 'OTHER');

-- CreateEnum
CREATE TYPE "Market" AS ENUM ('GLOBAL', 'EU', 'US', 'UK', 'JP', 'AU', 'OTHER');

-- CreateTable
CREATE TABLE "Make" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "country" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Make_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Model" (
    "id" TEXT NOT NULL,
    "makeId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Model_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Generation" (
    "id" TEXT NOT NULL,
    "modelId" TEXT NOT NULL,
    "name" TEXT,
    "code" TEXT,
    "yearStart" INTEGER,
    "yearEnd" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Generation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Trim" (
    "id" TEXT NOT NULL,
    "makeId" TEXT NOT NULL,
    "modelId" TEXT NOT NULL,
    "generationId" TEXT,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "market" "Market" NOT NULL DEFAULT 'GLOBAL',
    "yearStart" INTEGER,
    "yearEnd" INTEGER,
    "bodyType" "BodyType",
    "doors" INTEGER,
    "searchText" TEXT,
    "specs" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Trim_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Powertrain" (
    "id" TEXT NOT NULL,
    "fuelType" "FuelType" NOT NULL,
    "isElectric" BOOLEAN NOT NULL DEFAULT false,
    "engineCode" TEXT,
    "displacementCc" INTEGER,
    "cylinders" INTEGER,
    "aspiration" TEXT,
    "batteryKwhCenti" INTEGER,
    "powerKw" INTEGER,
    "powerHp" INTEGER,
    "torqueNm" INTEGER,
    "drivetrain" "Drivetrain",
    "transmissionType" "TransmissionType",
    "specs" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Powertrain_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrimPowertrain" (
    "trimId" TEXT NOT NULL,
    "powertrainId" TEXT NOT NULL,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "TrimPowertrain_pkey" PRIMARY KEY ("trimId","powertrainId")
);

-- CreateTable
CREATE TABLE "ImportBatch" (
    "id" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ImportBatch_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RawImportRecord" (
    "id" TEXT NOT NULL,
    "importBatchId" TEXT NOT NULL,
    "sourceId" TEXT,
    "payload" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RawImportRecord_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Make_slug_key" ON "Make"("slug");

-- CreateIndex
CREATE INDEX "Make_name_idx" ON "Make"("name");

-- CreateIndex
CREATE INDEX "Model_makeId_idx" ON "Model"("makeId");

-- CreateIndex
CREATE INDEX "Model_name_idx" ON "Model"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Model_makeId_slug_key" ON "Model"("makeId", "slug");

-- CreateIndex
CREATE INDEX "Generation_modelId_idx" ON "Generation"("modelId");

-- CreateIndex
CREATE INDEX "Generation_yearStart_yearEnd_idx" ON "Generation"("yearStart", "yearEnd");

-- CreateIndex
CREATE INDEX "Trim_makeId_idx" ON "Trim"("makeId");

-- CreateIndex
CREATE INDEX "Trim_modelId_idx" ON "Trim"("modelId");

-- CreateIndex
CREATE INDEX "Trim_generationId_idx" ON "Trim"("generationId");

-- CreateIndex
CREATE INDEX "Trim_market_idx" ON "Trim"("market");

-- CreateIndex
CREATE INDEX "Trim_bodyType_idx" ON "Trim"("bodyType");

-- CreateIndex
CREATE INDEX "Trim_yearStart_yearEnd_idx" ON "Trim"("yearStart", "yearEnd");

-- CreateIndex
CREATE INDEX "Trim_makeId_modelId_market_idx" ON "Trim"("makeId", "modelId", "market");

-- CreateIndex
CREATE INDEX "Trim_makeId_modelId_bodyType_idx" ON "Trim"("makeId", "modelId", "bodyType");

-- CreateIndex
CREATE UNIQUE INDEX "Trim_modelId_slug_key" ON "Trim"("modelId", "slug");

-- CreateIndex
CREATE INDEX "Powertrain_fuelType_idx" ON "Powertrain"("fuelType");

-- CreateIndex
CREATE INDEX "Powertrain_isElectric_idx" ON "Powertrain"("isElectric");

-- CreateIndex
CREATE INDEX "Powertrain_drivetrain_idx" ON "Powertrain"("drivetrain");

-- CreateIndex
CREATE INDEX "Powertrain_transmissionType_idx" ON "Powertrain"("transmissionType");

-- CreateIndex
CREATE INDEX "Powertrain_powerHp_idx" ON "Powertrain"("powerHp");

-- CreateIndex
CREATE INDEX "Powertrain_displacementCc_idx" ON "Powertrain"("displacementCc");

-- CreateIndex
CREATE INDEX "Powertrain_batteryKwhCenti_idx" ON "Powertrain"("batteryKwhCenti");

-- CreateIndex
CREATE INDEX "TrimPowertrain_powertrainId_idx" ON "TrimPowertrain"("powertrainId");

-- CreateIndex
CREATE INDEX "TrimPowertrain_trimId_idx" ON "TrimPowertrain"("trimId");

-- CreateIndex
CREATE INDEX "RawImportRecord_importBatchId_idx" ON "RawImportRecord"("importBatchId");

-- CreateIndex
CREATE INDEX "RawImportRecord_sourceId_idx" ON "RawImportRecord"("sourceId");

-- AddForeignKey
ALTER TABLE "Model" ADD CONSTRAINT "Model_makeId_fkey" FOREIGN KEY ("makeId") REFERENCES "Make"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Generation" ADD CONSTRAINT "Generation_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "Model"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trim" ADD CONSTRAINT "Trim_makeId_fkey" FOREIGN KEY ("makeId") REFERENCES "Make"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trim" ADD CONSTRAINT "Trim_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "Model"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trim" ADD CONSTRAINT "Trim_generationId_fkey" FOREIGN KEY ("generationId") REFERENCES "Generation"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrimPowertrain" ADD CONSTRAINT "TrimPowertrain_trimId_fkey" FOREIGN KEY ("trimId") REFERENCES "Trim"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrimPowertrain" ADD CONSTRAINT "TrimPowertrain_powertrainId_fkey" FOREIGN KEY ("powertrainId") REFERENCES "Powertrain"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RawImportRecord" ADD CONSTRAINT "RawImportRecord_importBatchId_fkey" FOREIGN KEY ("importBatchId") REFERENCES "ImportBatch"("id") ON DELETE CASCADE ON UPDATE CASCADE;
