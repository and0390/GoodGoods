import { Prisma, RedemptionType } from "@/app/generated/prisma/client";
import prisma from "@/lib/prisma";

export const BEST_PROMOTION_REQUIRED_FIELDS = {
  value: true,
  name: true,
  minPurchase: true,
  type: true,
  source: true,
  maxDiscount: true,
} satisfies Prisma.PromotionSelect;

export function buildEligiblePromotionWhere(
  userId: string | null
): Prisma.PromotionWhereInput {
  const now = new Date();
  return {
    OR: [
      {
        ...buildActivePromotionCriteriaWhere(),
        redemptionType: RedemptionType.AUTO,
      },
      ...(userId
        ? [
            {
              isActive: true,
              startDate: { lte: now },
              endDate: { gte: now },
              redemptionType: RedemptionType.PROMO_CODE,
              usages: { some: { userId } },
            },
          ]
        : []),
    ],
  };
}

export function buildPromotionFieldsSelect(userId: string | null) {
  return {
    ...BEST_PROMOTION_REQUIRED_FIELDS,
    id: true,
    usages: {
      where: userId ? { userId } : { id: { in: [] } },
      select: { usedCount: true },
    },
    minPurchaseType: true,
    partner: { select: { logoUrl: true } },
    endDate: true,
    usageLimit: true,
    usedCount: true,
    redemptionType: true,
    requiresPaymentMethod: true,
    source: true,
    code: true,
    issuerMerchantId: true,
    issuerMerchant: { select: { id: true, name: true } },
    issuerPartnerId: true,
    issuerMerchant: {
      select: {
        name: true,
        id: true,
      },
    },
    stackGroupId: true,
    categoryId: true,
    perUserLimit: true,
    promoCategory: true,
    issuerType: true,
    merchantId: true,
    variants: {
      select: {
        productVariant: { select: { id: true, price: true, productId: true } },
      },
    },
  } satisfies Prisma.PromotionSelect;
}

export function buildActivePromotionCriteriaWhere() {
  const now = new Date();
  return {
    isActive: true,
    endDate: { gte: now },
    startDate: { lte: now },
    OR: [
      { usageLimit: null },
      {
        redemptionType: "AUTO",
        usageLimit: { not: null },
        usedCount: { lt: prisma.promotion.fields.usageLimit },
      },
      {
        redemptionType: "PROMO_CODE",
        usageLimit: { not: null },
      },
    ],
  } satisfies Prisma.PromotionWhereInput;
}

export function buildMinPurchaseTypeWhere(): Prisma.PromotionWhereInput {
  return {
    OR: [
      { minPurchaseType: "AMOUNT" },
      { minPurchaseType: "QUANTITY", minPurchase: 1 },
    ],
  };
}
