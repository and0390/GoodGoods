"use client";

import QuantityInputGroupBase from "@/app/(shared)/_components/QuantityInputGroup";
import useUpdateCartQuantity from "@/features/cart/hooks/useUpdateCartQuantity";
import { useDebouncedCallback } from "use-debounce";

type QuantityInputGroupProps = {
  cartItemId: string;
  initialQuantity: number;
  max: number;
  onChangeValue?: (value: number) => void;
};

export const QuantityInputGroup = ({
  cartItemId,
  initialQuantity,
  max,
  onChangeValue,
}: QuantityInputGroupProps) => {
  const { mutate } = useUpdateCartQuantity();

  const debouncedMutate = useDebouncedCallback((nextQuantity: number) => {
    mutate({ itemId: cartItemId, quantity: nextQuantity });
  }, 300);

  return (
    <QuantityInputGroupBase
      initialQuantity={initialQuantity}
      max={max}
      onChangeValue={(value) => {
        onChangeValue?.(value);
        if (value === initialQuantity) {
          debouncedMutate.cancel();
          return;
        }
        debouncedMutate(value);
      }}
    />
  );
};
