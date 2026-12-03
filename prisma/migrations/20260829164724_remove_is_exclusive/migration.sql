/*
  Warnings:

  - You are about to drop the column `isExclusive` on the `Promotion` table. All the data in the column will be lost.
  - You are about to drop the column `issuer` on the `Promotion` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "PromotionTier" AS ENUM ('PRODUCT', 'MERCHANT', 'PLATFORM', 'SHIPPING', 'PAYMENT');

-- AlterTable
ALTER TABLE "Promotion" DROP COLUMN "isExclusive",
DROP COLUMN "issuer",
ADD COLUMN     "stackGroupId" TEXT;

-- DropEnum
DROP TYPE "PromoIssuer";
