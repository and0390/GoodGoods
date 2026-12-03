/*
  Warnings:

  - You are about to drop the column `maxShippingDiscount` on the `Promotion` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Promotion" DROP COLUMN "maxShippingDiscount",
ADD COLUMN     "partnerId" TEXT;

-- CreateTable
CREATE TABLE "PromotionPartner" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "logoUrl" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PromotionPartner_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PromotionPartner_code_key" ON "PromotionPartner"("code");

-- AddForeignKey
ALTER TABLE "Promotion" ADD CONSTRAINT "Promotion_partnerId_fkey" FOREIGN KEY ("partnerId") REFERENCES "PromotionPartner"("id") ON DELETE SET NULL ON UPDATE CASCADE;
