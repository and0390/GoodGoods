import type { OrderSummary } from "./types";

/**
 * Pure Cart domain calculator that builds the financial {@link OrderSummary} ledger
 * and total savings breakdown from priced selected items and quoted shipping totals.
 *
 * @remarks
 * Ledger discount rows (`productDiscount`, `shippingDiscount`, `totalAdjustment`) are
 * emitted as negative IDR amounts (`<= 0`) for direct rendering in the Order Detail card,
 * whereas `orderSummary.savings` exposes positive IDR amounts (`>= 0`) for "You saved" banners.
 *
 * @param selectedItems - Priced selected cart lines containing original, flash-sale, voucher, and final line amounts in IDR.
 * @param subtotal - Post-flash-sale and post-product-voucher merchandise subtotal in IDR.
 * @param shipping - Quoted original shipping fee and applied shipping discount totals in IDR.
 * @param shipping.totalOriginalFee - Sum of base shipping fees across all shipments in IDR.
 * @param shipping.totalDiscount - Sum of applied shipping voucher discounts across all shipments in IDR.
 * @returns Total selected unit count (`totalQuantity`) and the structured {@link OrderSummary}.
 */
export function computeOrderSummary(
  selectedItems: readonly {
    linePrice: {
      lineProductDiscount: number;
      lineVoucherDiscount: number;
      lineOriginalPrice: number;
      lineFinalPrice: number;
    };
    quantity: number;
  }[],
  subtotal: number,
  shipping: { totalOriginalFee: number; totalDiscount: number }
): {
  totalQuantity: number;
  orderSummary: OrderSummary;
} {
  const originalSubtotal = selectedItems.reduce(
    (sum, item) => sum + item.linePrice.lineOriginalPrice,
    0
  );

  const productDiscountSubtotal = selectedItems.reduce(
    (sum, item) => sum + item.linePrice.lineProductDiscount,
    0
  );

  const voucherDiscountSubtotal = selectedItems.reduce(
    (sum, item) => sum + item.linePrice.lineVoucherDiscount,
    0
  );

  const totalQuantity = selectedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const grandTotalAmount =
    subtotal + shipping.totalOriginalFee - shipping.totalDiscount;

  const totalSavings =
    productDiscountSubtotal + shipping.totalDiscount + voucherDiscountSubtotal;

  const orderSummary: OrderSummary = {
    product: {
      amount: originalSubtotal,
      itemCount: totalQuantity,
    },
    productDiscount: {
      amount: -productDiscountSubtotal,
      itemCount: 0,
    },
    shippingFee: {
      amount: shipping.totalOriginalFee,
      itemCount: 0,
    },
    shippingDiscount: {
      amount: -shipping.totalDiscount,
      itemCount: 0,
    },
    grandTotal: {
      itemCount: 0,
      amount: grandTotalAmount,
    },
    totalAdjustment: {
      itemCount: 0,
      amount: -voucherDiscountSubtotal,
    },
    savings: {
      productSavings: productDiscountSubtotal,
      shippingSavings: shipping.totalDiscount,
      voucherSavings: voucherDiscountSubtotal,
      totalSavings,
    },
  };

  return {
    totalQuantity,
    orderSummary,
  };
}
