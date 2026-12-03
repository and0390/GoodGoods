export default function formatDiscountPercent({
  isVariantSelected,
  selectedVariant,
  priceRange,
}: {
  isVariantSelected: boolean;
  selectedVariant: { totalDiscountPercent: number };
  priceRange: { maxDiscountPercent: number };
}) {
  if (isVariantSelected) {
    return `${Math.ceil(selectedVariant.totalDiscountPercent)}%`;
  }

  const maxDiscountPercent = Math.ceil(priceRange.maxDiscountPercent);
  const prefix = maxDiscountPercent > 0 ? "Up To " : "";

  return `${prefix}${maxDiscountPercent}%`;
}
