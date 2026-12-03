-- CreateEnum
CREATE TYPE "MinPurchaseType" AS ENUM ('AMOUNT', 'QUANTITY');

-- AlterTable
ALTER TABLE "Promotion" ADD COLUMN     "minPurchaseType" "MinPurchaseType" NOT NULL DEFAULT 'AMOUNT',
ADD COLUMN     "termsAndConditions" JSONB;
