/*
  Warnings:

  - You are about to drop the column `promotionId` on the `ProductVariant` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "ProductVariant" DROP CONSTRAINT "ProductVariant_promotionId_fkey";

-- AlterTable
ALTER TABLE "ProductVariant" DROP COLUMN "promotionId";

-- CreateTable
CREATE TABLE "_ProductVariantToPromotion" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ProductVariantToPromotion_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_ProductVariantToPromotion_B_index" ON "_ProductVariantToPromotion"("B");

-- AddForeignKey
ALTER TABLE "_ProductVariantToPromotion" ADD CONSTRAINT "_ProductVariantToPromotion_A_fkey" FOREIGN KEY ("A") REFERENCES "ProductVariant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ProductVariantToPromotion" ADD CONSTRAINT "_ProductVariantToPromotion_B_fkey" FOREIGN KEY ("B") REFERENCES "Promotion"("id") ON DELETE CASCADE ON UPDATE CASCADE;
