import type { Cart } from "../domain/types";
import { isItemSelectable } from "./selectCartGroups";

export type CartCountsView = {
  /** Total quantity across ALL items in the cart (including unselected and unavailable), for navbar badge & HoverCard header. */
  totalCartUnits: number;
  /** Number of distinct line items in the cart. */
  totalLineCount: number;
  /** Total quantity across selected & selectable items, for Checkout CTA. */
  selectedUnitCount: number;
  /** Number of selected & selectable line items. */
  selectedLineCount: number;
};

/**
 * Computes cart-wide unit/line counts vs. selected checkout unit/line counts.
 */
export function selectCartCounts(
  cart: Cart | null | undefined
): CartCountsView {
  if (!cart) {
    return {
      totalCartUnits: 0,
      totalLineCount: 0,
      selectedUnitCount: 0,
      selectedLineCount: 0,
    };
  }

  let totalCartUnits = 0;
  let selectedUnitCount = 0;
  let selectedLineCount = 0;

  for (const item of cart.items) {
    totalCartUnits += item.quantity;

    if (item.selected && isItemSelectable(item)) {
      selectedUnitCount += item.quantity;
      selectedLineCount += 1;
    }
  }

  return {
    totalCartUnits,
    totalLineCount: cart.items.length,
    selectedUnitCount,
    selectedLineCount,
  };
}
