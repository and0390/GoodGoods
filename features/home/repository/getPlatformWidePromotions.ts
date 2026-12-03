import prisma from "@/lib/prisma";
import "server-only";
import { BEST_PROMOTION_REQUIRED_FIELDS } from "../utils/promotionQuery";

export default async function getPlatformWidePromotions() {
  return prisma.promotion.findMany({
    where: {
      ...AUTO_APPLY_PROMOTIONS_CRITERIA,
      scope: "PLATFORM_WIDE",
      source: "VOUCHER",
    },
    select: BEST_PROMOTION_REQUIRED_FIELDS,
  });
}
