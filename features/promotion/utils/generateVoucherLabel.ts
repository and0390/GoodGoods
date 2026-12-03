import type {
  AvailableVoucherBadge,
  DiscountCategory,
  DiscountType,
  IssuerType,
  MinPurchaseType,
  RedemptionType,
} from "../domain/types";
import { formatCurrency } from "@/lib/utils";

const LOW_STOCK_THRESHOLD = 10;
const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

/**
 * Formats a human-readable discount headline for a product price voucher.
 *
 * @param voucher - Voucher discount type, numeric value, and optional IDR cap.
 * @returns Display label (e.g., `"20% off (Max. Rp50.000)"` or `"Discount Rp15.000"`).
 */
export function generateProductVoucherLabel(voucher: {
  type: DiscountType;
  value: number;
  maxDiscount: number | null;
}): string {
  if (voucher.type === "PERCENTAGE") {
    const maxPart = voucher.maxDiscount
      ? ` (Max. ${formatCurrency(voucher.maxDiscount)})`
      : "";
    return `${voucher.value}% off${maxPart}`;
  }

  return `Discount ${formatCurrency(voucher.value)}`;
}

/**
 * Formats a human-readable discount headline for a shipping voucher.
 *
 * @param voucher - Voucher discount type, numeric value, and optional IDR cap.
 * @returns Display label for the shipping voucher card.
 */
export function generateShippingVoucherLabel(voucher: {
  type: DiscountType;
  value: number;
  maxDiscount: number | null;
}) {
  if (voucher.type === "PERCENTAGE") {
    const base =
      voucher.value === 100
        ? "Free shipping"
        : `Free shipping ${voucher.value}% off`;
    const maxPart =
      voucher.maxDiscount != null
        ? ` (Max. ${formatCurrency(voucher.maxDiscount)})`
        : "";
    return `${base}${maxPart}`;
  }

  return `Free shipping ${formatCurrency(voucher.value)}`;
}

/**
 * Formats a human-readable minimum purchase subtitle for a voucher card.
 *
 * @param params - Minimum purchase mode (`"AMOUNT"` or `"QUANTITY"`) and threshold value.
 * @returns Display subtitle (e.g., `"Min. purchase Rp100.000"` or `"Min. 2 items"`).
 */
export function generateVoucherMinPurchaseLabel({
  minPurchaseType,
  minPurchase,
}: {
  minPurchaseType: MinPurchaseType;
  minPurchase: number;
}) {
  if (minPurchaseType === "AMOUNT") {
    return `Min. purchase ${formatCurrency(minPurchase)}`;
  }

  return `Min. ${minPurchase} item${minPurchase > 1 ? "s" : ""}`;
}

/**
 * Builds the subtitle lines displayed beneath a voucher card headline.
 *
 * @param promo - Voucher discount cap and minimum purchase configuration.
 * @returns Ordered subtitle strings covering max discount cap and minimum transaction threshold.
 */
export function generateVoucherSubtitles(promo: {
  maxDiscount: number | null;
  minPurchase: number;
  minPurchaseType: MinPurchaseType;
}): string[] {
  const subTitles: string[] = [];

  if (promo.maxDiscount !== null) {
    subTitles.push(`Max. discount ${formatCurrency(promo.maxDiscount)}`);
  }

  if (!promo.minPurchase || promo.minPurchase === 0) {
    subTitles.push("No minimum transaction");
  } else if (promo.minPurchaseType === "AMOUNT") {
    subTitles.push(`Min. transaction ${formatCurrency(promo.minPurchase)}`);
  } else if (promo.minPurchaseType === "QUANTITY") {
    subTitles.push(`Min ${promo.minPurchase} item(s)`);
  }

  return subTitles;
}

/**
 * Derives display badges (`ENDING_SOON`, `LOW_STOCK`, `AUTO_APPLY`) for a voucher card.
 *
 * @param promo - Voucher expiration, global quota, and redemption mode fields.
 * @param now - Reference clock timestamp (defaults to `new Date()`).
 * @returns Ordered list of applicable voucher badges.
 */
export function deriveVoucherBadges(
  promo: {
    endDate: Date;
    usageLimit: number | null;
    usedCount: number;
    redemptionType: RedemptionType;
  },
  now: Date = new Date()
): AvailableVoucherBadge[] {
  const badges: AvailableVoucherBadge[] = [];
  const remainingMs = promo.endDate.getTime() - now.getTime();

  if (remainingMs > 0 && remainingMs < THREE_DAYS_MS) {
    badges.push("ENDING_SOON");
  }

  if (promo.usageLimit !== null) {
    const remainingGlobalStock = promo.usageLimit - promo.usedCount;
    if (
      remainingGlobalStock > 0 &&
      remainingGlobalStock <= LOW_STOCK_THRESHOLD
    ) {
      badges.push("LOW_STOCK");
    }
  }

  if (promo.redemptionType === "AUTO") {
    badges.push("AUTO_APPLY");
  }

  return badges;
}

/**
 * Resolves the icon/logo URL displayed on a voucher card.
 *
 * @param voucher - Voucher category, issuer type, and optional partner branding metadata.
 * @returns Relative asset path or partner logo URL.
 */
export function resolveVoucherImageUrl(voucher: {
  promoCategory: DiscountCategory;
  issuerType: IssuerType;
  partner: { logoUrl: string | null } | null;
}): string {
  if (voucher.promoCategory === "FREE_SHIPPING") {
    return "/images/vouchers/shipping-voucher-default-logo.png";
  }

  if (voucher.issuerType === "PARTNER" && voucher.partner?.logoUrl) {
    return voucher.partner.logoUrl;
  }

  return "/images/vouchers/goodgoods-logo.png";
}
