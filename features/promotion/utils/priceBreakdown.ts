import { formatCurrency } from "@/lib/utils";
import type {
  AppliedProductPromotionDetail,
  PriceBreakdownItem,
  PriceBreakdownItemId,
  PromotionBreakdown,
} from "../domain/types";

export type PromotionBreakdownInput = {
  lineOriginalPrice: number;
  lineFinalPrice: number;
  appliedFlashSale: AppliedProductPromotionDetail | null;
  appliedVouchers: AppliedProductPromotionDetail[];
};

/**
 * Builds the UI-ready promotion breakdown and itemized price summary list for a priced line item.
 *
 * @param input - Original and final line totals in IDR alongside applied flash sale and voucher details.
 * @returns Structured {@link PromotionBreakdown} containing `productDiscount`, `vouchers`, and ordered `detailList`.
 */
export function buildPriceBreakdown({
  appliedFlashSale,
  appliedVouchers,
  lineFinalPrice,
  lineOriginalPrice,
}: PromotionBreakdownInput): PromotionBreakdown {
  const activeFlashSale =
    appliedFlashSale && appliedFlashSale.discountAmount > 0
      ? appliedFlashSale
      : null;

  const activeVouchers = appliedVouchers.filter(
    (voucher) => voucher.discountAmount > 0
  );

  const appliedPromotions = [
    ...(activeFlashSale ? [activeFlashSale] : []),
    ...activeVouchers,
  ];

  return {
    productDiscount: activeFlashSale
      ? {
          id: activeFlashSale.id,
          discountAmount: activeFlashSale.discountAmount,
          discountPercent: activeFlashSale.discountPercent,
          source: activeFlashSale.source,
        }
      : null,
    vouchers: activeVouchers.map((voucher) => ({
      id: voucher.id,
      discountAmount: voucher.discountAmount,
      discountPercent: voucher.discountPercent,
      source: voucher.source,
    })),
    detailList: generatePriceBreakdownList({
      lineOriginalPrice,
      lineFinalPrice,
      appliedPromotions,
    }),
  };
}

const displayOrder: readonly PriceBreakdownItemId[] = [
  "PRODUCT_DISCOUNT",
  "SELLER_VOUCHER_DISCOUNT",
  "PARTNER_VOUCHER_DISCOUNT",
  "PLATFORM_VOUCHER_DISCOUNT",
];

function generatePriceBreakdownList({
  lineOriginalPrice,
  lineFinalPrice,
  appliedPromotions,
}: {
  lineOriginalPrice: number;
  lineFinalPrice: number;
  appliedPromotions: AppliedProductPromotionDetail[];
}): PriceBreakdownItem[] {
  const list: PriceBreakdownItem[] = [
    {
      id: "ORIGINAL_PRICE",
      amountLabel: formatCurrency(lineOriginalPrice),
      title: "Original price",
    },
  ];

  const discountTotals = new Map<PriceBreakdownItemId, number>();
  const discountTitles = new Map<PriceBreakdownItemId, string>();

  for (const promotion of appliedPromotions) {
    if (promotion.discountAmount <= 0) continue;

    const category = evaluatePriceBreakdownCategory(promotion);

    discountTotals.set(
      category.id,
      (discountTotals.get(category.id) ?? 0) + promotion.discountAmount
    );

    discountTitles.set(category.id, category.title);
  }

  for (const id of displayOrder) {
    const amount = discountTotals.get(id) ?? 0;

    if (amount <= 0) continue;

    list.push({
      id,
      amountLabel: `-${formatCurrency(amount)}`,
      title: discountTitles.get(id)!,
    });
  }

  list.push({
    id: "FINAL_PRICE",
    title: "Estimated final price",
    amountLabel: formatCurrency(lineFinalPrice),
  });

  return list;
}

function evaluatePriceBreakdownCategory(
  promotion: AppliedProductPromotionDetail
): {
  id: PriceBreakdownItemId;
  title: string;
} {
  if (promotion.source === "FLASH_SALE") {
    return {
      id: "PRODUCT_DISCOUNT",
      title: "Product discount",
    };
  }

  switch (promotion.issuerType) {
    case "MERCHANT":
      return {
        id: "SELLER_VOUCHER_DISCOUNT",
        title: "Merchant voucher discount",
      };
    case "PARTNER":
      return {
        id: "PARTNER_VOUCHER_DISCOUNT",
        title: "Partner voucher discount",
      };
    case "PLATFORM":
      return {
        id: "PLATFORM_VOUCHER_DISCOUNT",
        title: "GoodGoods voucher discount",
      };
  }
}
