export type VariantForDefault = {
  id: string;
  isDefault: boolean;
  stock: number;
  price: number;
  promoCount: number;
};

export default function resolveDefaultVariant<T extends VariantForDefault>(
  variants: T[]
): { variant: T; isSellerChosen: boolean } {
  const explicit = variants.find((variant) => variant.isDefault);

  if (explicit) {
    return { variant: explicit, isSellerChosen: true };
  }

  const available = variants.filter((variant) => variant.stock > 0);
  const pool = available.length > 0 ? available : variants;
  const picked = [...pool].sort((a, b) => {
    if (b.promoCount !== a.promoCount) {
      return b.promoCount - a.promoCount;
    }
    return b.promoCount - a.promoCount;
  })[0];
  return { variant: picked, isSellerChosen: false };
}
