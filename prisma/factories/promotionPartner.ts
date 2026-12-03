import { Prisma } from "@/app/generated/prisma/client";
import { PROMOTION_PARTNERS } from "./partners";

export function makePromotionPartners(): Prisma.PromotionPartnerCreateManyInput[] {
  return PROMOTION_PARTNERS.map((partner) => ({
    id: partner.id,
    name: partner.name,
    code: partner.code,
    logoUrl: partner.logoUrl,
    isActive: true,
  }));
}
