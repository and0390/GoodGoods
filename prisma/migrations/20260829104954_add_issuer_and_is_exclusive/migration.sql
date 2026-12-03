/*
  Warnings:

  - Added the required column `issuer` to the `Promotion` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PromoIssuer" AS ENUM ('GOODGOODS', 'MERCHANT', 'BCA', 'CIMB_NIAGA', 'AMERICAN_EXPRESS');

-- AlterTable
ALTER TABLE "Promotion" ADD COLUMN     "isExclusive" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "issuer" "PromoIssuer" NOT NULL;
