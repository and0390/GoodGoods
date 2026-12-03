import type {
  AppliedCartVoucherSummary,
  Cart,
  OrderSummary,
} from "../domain/types";

export type VoucherDiscountIssuerType =
  | AppliedCartVoucherSummary["issuerType"]
  | "OTHER";

export type ItemizedVoucherDiscountLine = {
  issuerType: VoucherDiscountIssuerType;
  label: string;
  /** Negative IDR amount (`<= 0`) consistent with `OrderSummary.totalAdjustment.amount`. */
  amount: number;
  voucherCount: number;
};

export type OrderSummaryView = {
  productAmount: number;
  productItemCount: number;
  productDiscountAmount: number;
  voucherDiscountLines: ItemizedVoucherDiscountLine[];
  totalAdjustmentAmount: number;
  shippingFeeAmount: number;
  shippingDiscountAmount: number;
  isShippingEstimated: boolean;
  /** Pre-discount total (`product.amount + shippingFee.amount`) for strike-through display. */
  originalTotal: number;
  grandTotal: number;
  savings: OrderSummary["savings"];
  hasSavings: boolean;
  appliedVoucherCount: number;
  /** Combined positive savings from product vouchers and shipping vouchers. */
  appliedVoucherSavings: number;
};

const ISSUER_ORDER: readonly AppliedCartVoucherSummary["issuerType"][] = [
  "MERCHANT",
  "PARTNER",
  "PLATFORM",
];

const ISSUER_LABEL: Record<AppliedCartVoucherSummary["issuerType"], string> = {
  MERCHANT: "Seller Voucher",
  PARTNER: "Partner Voucher",
  PLATFORM: "GoodGoods Voucher",
};

/**
 * Projects a {@link Cart}'s `orderSummary` and `appliedVouchers` into an
 * itemized Order Detail view model with per-issuer product voucher lines,
 * pre-discount original total, and savings summary.
 */
export function selectOrderSummaryView(cart: Cart): OrderSummaryView {
  const { orderSummary, appliedVouchers, shipping } = cart;

  const byIssuer = new Map<
    AppliedCartVoucherSummary["issuerType"],
    { total: number; count: number }
  >();

  for (const voucher of appliedVouchers) {
    if (
      voucher.promoCategory !== "PRICE_DISCOUNT" ||
      voucher.appliedDiscountAmount <= 0
    ) {
      continue;
    }

    const current = byIssuer.get(voucher.issuerType) ?? { total: 0, count: 0 };
    current.total += voucher.appliedDiscountAmount;
    current.count += 1;
    byIssuer.set(voucher.issuerType, current);
  }

  const voucherDiscountLines: ItemizedVoucherDiscountLine[] = [];

  for (const issuerType of ISSUER_ORDER) {
    const entry = byIssuer.get(issuerType);
    if (!entry || entry.total <= 0) continue;

    voucherDiscountLines.push({
      issuerType,
      label: ISSUER_LABEL[issuerType],
      amount: -entry.total,
      voucherCount: entry.count,
    });
  }

  // Keep totalAdjustment consistency if backend emitted an adjustment not represented by issuer rows
  const summedIssuerAmount = voucherDiscountLines.reduce(
    (sum, line) => sum + line.amount,
    0
  );
  const residualAdjustment =
    orderSummary.totalAdjustment.amount - summedIssuerAmount;

  if (residualAdjustment !== 0) {
    voucherDiscountLines.push({
      issuerType: "OTHER",
      label:
        voucherDiscountLines.length === 0
          ? "Voucher & Promotions"
          : "Other Voucher Adjustment",
      amount: residualAdjustment,
      voucherCount: 0,
    });
  }

  const originalTotal =
    orderSummary.product.amount + orderSummary.shippingFee.amount;

  return {
    productAmount: orderSummary.product.amount,
    productItemCount: orderSummary.product.itemCount,
    productDiscountAmount: orderSummary.productDiscount.amount,
    voucherDiscountLines,
    totalAdjustmentAmount: orderSummary.totalAdjustment.amount,
    shippingFeeAmount: orderSummary.shippingFee.amount,
    shippingDiscountAmount: orderSummary.shippingDiscount.amount,
    isShippingEstimated: shipping.isEstimated,
    originalTotal,
    grandTotal: orderSummary.grandTotal.amount,
    savings: orderSummary.savings,
    hasSavings: orderSummary.savings.totalSavings > 0,
    appliedVoucherCount: appliedVouchers.length,
    appliedVoucherSavings:
      orderSummary.savings.voucherSavings +
      orderSummary.savings.shippingSavings,
  };
}
