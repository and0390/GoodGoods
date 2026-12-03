import type { Cart, OrderSummary } from "../domain/types";

export type OrderSummaryView = {
  productAmount: number;
  productItemCount: number;
  productDiscountAmount: number;
  /** Negative IDR amount (`<= 0`) for consolidated product/promo voucher discounts. */
  totalAdjustmentAmount: number;
  shippingFeeAmount: number;
  /** Negative IDR amount (`<= 0`) for applied shipping voucher discounts. */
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

/**
 * Projects a {@link Cart}'s `orderSummary`, `appliedVouchers`, and `shipping` into
 * an Order Detail view model with consolidated voucher/shipping discount amounts,
 * pre-discount original total, and savings summary.
 */
export function selectOrderSummaryView(cart: Cart): OrderSummaryView {
  const { orderSummary, appliedVouchers, shipping } = cart;

  const originalTotal =
    orderSummary.product.amount + orderSummary.shippingFee.amount;

  return {
    productAmount: orderSummary.product.amount,
    productItemCount: orderSummary.product.itemCount,
    productDiscountAmount: orderSummary.productDiscount.amount,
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
