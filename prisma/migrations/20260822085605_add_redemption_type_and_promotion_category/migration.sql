-- CreateEnum
CREATE TYPE "RedemptionType" AS ENUM ('AUTO', 'PROMO_CODE');

-- CreateEnum
CREATE TYPE "PromoCategory" AS ENUM ('PRICE_DISCOUNT', 'FREE_SHIPPING');

-- AlterTable
ALTER TABLE "Promotion" ADD COLUMN     "promoCategory" "PromoCategory" NOT NULL DEFAULT 'PRICE_DISCOUNT',
ADD COLUMN     "redemptionType" "RedemptionType" NOT NULL DEFAULT 'AUTO',
ADD COLUMN     "requiresPaymentMethod" TEXT;
