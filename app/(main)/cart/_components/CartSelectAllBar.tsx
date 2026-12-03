"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import type { CheckboxSelection } from "@/features/cart";
import useCartItemSelection from "@/features/cart/hooks/useCartItemSelection";
import { DeleteItemsButton } from "./DeleteItemsButton";

export type CartSelectAllBarProps = {
  globalSelectionState: CheckboxSelection;
  allSelectableItemIds: string[];
  selectedItemIds: string[];
};

export function CartSelectAllBar({
  globalSelectionState,
  allSelectableItemIds,
  selectedItemIds,
}: CartSelectAllBarProps) {
  const { mutate } = useCartItemSelection();
  const selectableCount = allSelectableItemIds.length;

  return (
    <Card className="rounded-t-2xl rounded-b-none py-3 shadow-none ring-0">
      <CardContent className="flex items-center gap-3 px-4">
        <Checkbox
          id="cart-select-all"
          checked={globalSelectionState}
          disabled={selectableCount === 0}
          onCheckedChange={(checked) =>
            mutate({
              itemId: allSelectableItemIds,
              selected: checked,
            })
          }
        />
        <label
          htmlFor="cart-select-all"
          className="cursor-pointer text-base font-semibold select-none"
        >
          Select all ({selectableCount})
        </label>

        <DeleteItemsButton selectedItemIds={selectedItemIds} />
      </CardContent>
    </Card>
  );
}
