import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import type { Cart } from "../../domain/types";
import { selectCartCounts } from "../../selectors/selectCartCounts";
import { CartEmptyState } from "../states/CartEmptyState";
import { CartHoverItemRow } from "./CartHoverItemRow";

const MAX_PREVIEW_ITEMS = 4;

export type CartHoverItemListProps = {
  cart: Cart | null;
};

export function CartHoverItemList({ cart }: CartHoverItemListProps) {
  const items = cart?.items ?? [];
  const hasItems = items.length > 0;
  const { totalCartUnits } = selectCartCounts(cart);

  const previewItems = items.slice(0, MAX_PREVIEW_ITEMS);
  const remainingItemsCount = Math.max(0, items.length - previewItems.length);

  const grandTotal = cart?.orderSummary.grandTotal.amount ?? 0;
  const totalSavings = cart?.orderSummary.savings.totalSavings ?? 0;

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between px-4 py-3.5">
        <h3 className="text-base font-bold text-popover-foreground">
          Your Cart{" "}
          <span className="font-semibold text-muted-foreground">
            ({totalCartUnits})
          </span>
        </h3>

        <Button
          variant="link"
          asChild
          className="h-auto p-0 text-sm font-semibold hover:no-underline"
        >
          <Link href="/cart">See all</Link>
        </Button>
      </div>

      <Separator />

      {hasItems ? (
        <>
          <div className="flex w-full flex-col gap-3.5 p-4">
            {previewItems.map((cartItem) => (
              <CartHoverItemRow key={cartItem.id} cartItem={cartItem} />
            ))}

            {remainingItemsCount > 0 && (
              <p className="pt-0.5 text-center text-xs text-muted-foreground">
                {remainingItemsCount} other{" "}
                {remainingItemsCount === 1 ? "item" : "items"} in your cart
              </p>
            )}
          </div>

          <Separator />

          <div className="flex flex-col gap-2.5 bg-muted/20 p-4">
            {grandTotal > 0 && (
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                  Selected total
                </span>
                <div className="flex flex-col items-end">
                  <span className="text-sm font-bold">
                    {formatCurrency(grandTotal)}
                  </span>
                  {totalSavings > 0 && (
                    <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                      Saved {formatCurrency(totalSavings)}
                    </span>
                  )}
                </div>
              </div>
            )}

            <Button asChild size="sm" className="w-full font-semibold">
              <Link href="/cart">See your cart</Link>
            </Button>
          </div>
        </>
      ) : (
        <CartEmptyState size="sm" surface="transparent" />
      )}
    </div>
  );
}

export default CartHoverItemList;
