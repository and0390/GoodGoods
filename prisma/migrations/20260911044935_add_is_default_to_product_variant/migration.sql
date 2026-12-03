-- AlterTable
ALTER TABLE "ProductVariant" ADD COLUMN     "isDefault" BOOLEAN NOT NULL DEFAULT false;
CREATE UNIQUE INDEX "ProductVariant_productId_isDefault_unique"
ON "ProductVariant" ("productId")
WHERE "isDefault" = true;