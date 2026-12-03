"use client";

import {
  Option,
  ProductDetail,
  Variant,
} from "@/app/(shared)/_types/productDetail";
import React from "react";
import encodeVariantKey from "../utils/encodeVariantKey";

function buildInitialSelection(
  defaultVariant: Variant | null | undefined,
  options: Option[]
) {
  const initialOptionMap: Record<string, string> = {};

  if (!defaultVariant) return initialOptionMap;

  const defaultOptionValueIds = new Set(defaultVariant.optionValueIds);

  for (const option of options) {
    const matched = option.values.find((value) =>
      defaultOptionValueIds.has(value.id)
    );
    if (matched) initialOptionMap[option.id] = matched.id;
  }

  return initialOptionMap;
}

export default function useVariantSelection({
  product,
}: {
  product: ProductDetail;
}) {
  const variantByComboKey = React.useMemo(() => {
    const map = new Map(
      product.variants.map((variant) => [
        encodeVariantKey(variant.optionValueIds),
        variant,
      ])
    );

    return map;
  }, [product.variants]);

  const [selectedVariant, setSelectedVariant] = React.useState(() =>
    buildInitialSelection(
      product.variants.find((variant) => variant.isDefault),
      product.options
    )
  );

  const variant = React.useMemo(
    () =>
      variantByComboKey.get(encodeVariantKey(Object.values(selectedVariant))) ??
      null,
    [selectedVariant, variantByComboKey]
  );

  return {
    selectedVariant,
    setSelectedVariant,
    variant,
  };
}
