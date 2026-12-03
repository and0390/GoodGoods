/*
  Warnings:

  - You are about to drop the column `partnerId` on the `Promotion` table. All the data in the column will be lost.
  - You are about to drop the column `scope` on the `Promotion` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Promotion" DROP CONSTRAINT "Promotion_partnerId_fkey";

-- RenameColumn
ALTER TABLE "Promotion"
RENAME COLUMN "partnerId" TO "issuerPartnerId";

-- AlterTable
ALTER TABLE "Promotion"
DROP COLUMN "scope",
ADD COLUMN "issuerMerchantId" TEXT;

-- AddForeignKey
ALTER TABLE "Promotion" ADD CONSTRAINT "Promotion_issuerPartnerId_fkey" FOREIGN KEY ("issuerPartnerId") REFERENCES "PromotionPartner"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
