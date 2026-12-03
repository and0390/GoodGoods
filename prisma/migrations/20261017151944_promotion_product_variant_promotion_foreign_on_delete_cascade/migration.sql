-- DropForeignKey
ALTER TABLE "Promotion" DROP CONSTRAINT "Promotion_categoryId_fkey";

-- DropForeignKey
ALTER TABLE "PromotionProductVariant" DROP CONSTRAINT "PromotionProductVariant_productVariantId_fkey";

-- DropForeignKey
ALTER TABLE "PromotionProductVariant" DROP CONSTRAINT "PromotionProductVariant_promotionId_fkey";

-- AddForeignKey
ALTER TABLE "PromotionProductVariant" ADD CONSTRAINT "PromotionProductVariant_promotionId_fkey" FOREIGN KEY ("promotionId") REFERENCES "Promotion"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PromotionProductVariant" ADD CONSTRAINT "PromotionProductVariant_productVariantId_fkey" FOREIGN KEY ("productVariantId") REFERENCES "ProductVariant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Promotion" ADD CONSTRAINT "Promotion_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
