/*
  Warnings:

  - You are about to drop the `_ProductVariantToPromotion` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_ProductVariantToPromotion" DROP CONSTRAINT "_ProductVariantToPromotion_A_fkey";

-- DropForeignKey
ALTER TABLE "_ProductVariantToPromotion" DROP CONSTRAINT "_ProductVariantToPromotion_B_fkey";

-- DropTable
DROP TABLE "_ProductVariantToPromotion";

-- CreateTable
CREATE TABLE "PromotionProductVariant" (
    "promotionId" TEXT NOT NULL,
    "productVariantId" TEXT NOT NULL,

    CONSTRAINT "PromotionProductVariant_pkey" PRIMARY KEY ("promotionId","productVariantId")
);

-- AddForeignKey
ALTER TABLE "PromotionProductVariant" ADD CONSTRAINT "PromotionProductVariant_promotionId_fkey" FOREIGN KEY ("promotionId") REFERENCES "Promotion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PromotionProductVariant" ADD CONSTRAINT "PromotionProductVariant_productVariantId_fkey" FOREIGN KEY ("productVariantId") REFERENCES "ProductVariant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
