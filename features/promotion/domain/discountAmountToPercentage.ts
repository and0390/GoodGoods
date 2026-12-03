/**
 * Computes the percentage reduction from an original price to a discounted price.
 *
 * @param discountPrice - Final discounted price in IDR.
 * @param originalPrice - Original price in IDR before discount.
 * @returns Unrounded percentage discount (`0` when `originalPrice <= 0`).
 */
export default function discountAmountToPercentage(
  discountPrice: number,
  originalPrice: number
) {
  if (originalPrice <= 0) return 0;
  const discount = originalPrice - discountPrice;
  return (discount / originalPrice) * 100;
}
