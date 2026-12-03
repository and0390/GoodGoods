import type { DiscountCategory, IssuerType } from "@/features/promotion";

export default function getVoucherImageUrl(voucher: {
  promoCategory: DiscountCategory;
  issuerType: IssuerType;
  partner: { logoUrl: string | null } | null;
}) {
  if (voucher.promoCategory === "FREE_SHIPPING")
    return "/images/vouchers/shipping-voucher-default-logo.png";

  if (voucher.issuerType === "PARTNER" && voucher.partner?.logoUrl)
    return voucher.partner.logoUrl;

  return "/images/vouchers/goodgoods-logo.png";
}
