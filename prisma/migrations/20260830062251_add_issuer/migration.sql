/*
  Warnings:

  - Added the required column `issuerType` to the `Promotion` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "IssuerType" AS ENUM ('PLATFORM', 'MERCHANT', 'PARTNER');

-- AlterTable
ALTER TABLE "Promotion" ADD COLUMN     "issuerType" "IssuerType" NOT NULL,
ADD COLUMN     "merchantId" TEXT;

-- DropEnum
DROP TYPE "PromotionTier";
