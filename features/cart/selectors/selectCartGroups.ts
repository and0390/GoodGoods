import type { Cart, CartItem, MerchantCartGroup } from "../domain/types";

export type CheckboxSelection = boolean | "indeterminate";

export type HydratedMerchantCartGroup = {
  merchant: MerchantCartGroup["merchant"];
  voucherHint: MerchantCartGroup["voucherHint"];
  /** Selectable items (`OK` or `QUANTITY_ADJUSTED`) belonging to this merchant. */
  items: CartItem[];
  /** Item IDs eligible to be toggled by the merchant checkbox. */
  selectableItemIds: string[];
  /** Three-state selection derived strictly from `items`. */
  selectionState: CheckboxSelection;
};

export type PartitionedCartView = {
  /** Active merchant groups that contain at least one selectable item. */
  merchantGroups: HydratedMerchantCartGroup[];
  /** Items with `OUT_OF_STOCK` or `UNAVAILABLE` availability across all merchants. */
  unavailableItems: CartItem[];
  /** All selectable item IDs across the entire cart (target for global Select All). */
  allSelectableItemIds: string[];
  /** Three-state selection derived strictly from selectable items. */
  globalSelectionState: CheckboxSelection;
  /** Currently selected selectable item IDs (single source of truth for bulk delete & checkout). */
  selectedItemIds: string[];
  /** Count of selected selectable cart line items. */
  selectedLineCount: number;
  /** Sum of `quantity` across selected selectable cart line items. */
  selectedUnitCount: number;
};

/**
 * Returns `true` when a cart item can participate in selection and checkout.
 */
export function isItemSelectable(item: CartItem): boolean {
  return (
    item.availability.state === "OK" ||
    item.availability.state === "QUANTITY_ADJUSTED"
  );
}

/**
 * Derives a 3-state checkbox value (`false` | `true` | `"indeterminate"`)
 * strictly from selectable items.
 */
export function deriveSelectionState(
  selectableItems: readonly CartItem[]
): CheckboxSelection {
  const eligible = selectableItems.filter(isItemSelectable);
  if (eligible.length === 0) return false;

  let selectedCount = 0;
  for (const item of eligible) {
    if (item.selected) {
      selectedCount += 1;
    }
  }

  if (selectedCount === 0) return false;
  if (selectedCount === eligible.length) return true;
  return "indeterminate";
}

/**
 * Partitions a {@link Cart} into active merchant groups (omitting groups with
 * zero selectable items) and a separate unavailable items list, while deriving
 * merchant-level and global 3-state selection metadata.
 */
export function partitionCartView(cart: Cart): PartitionedCartView {
  const itemsById = new Map<string, CartItem>(
    cart.items.map((item) => [item.id, item])
  );

  const merchantGroups: HydratedMerchantCartGroup[] = [];
  const unavailableItems: CartItem[] = [];
  const seenItemIds = new Set<string>();

  for (const group of cart.merchantGroups) {
    const selectableItems: CartItem[] = [];

    for (const itemId of group.itemIds) {
      const item = itemsById.get(itemId);
      if (!item || seenItemIds.has(item.id)) continue;
      seenItemIds.add(item.id);

      if (isItemSelectable(item)) {
        selectableItems.push(item);
      } else {
        unavailableItems.push(item);
      }
    }

    if (selectableItems.length > 0) {
      merchantGroups.push({
        merchant: group.merchant,
        voucherHint: group.voucherHint,
        items: selectableItems,
        selectableItemIds: selectableItems.map((item) => item.id),
        selectionState: deriveSelectionState(selectableItems),
      });
    }
  }

  // Defensive fallback for any cart item not present in merchantGroups
  const allSelectableItems: CartItem[] = merchantGroups.flatMap(
    (group) => group.items
  );

  for (const item of cart.items) {
    if (seenItemIds.has(item.id)) continue;
    seenItemIds.add(item.id);

    if (isItemSelectable(item)) {
      allSelectableItems.push(item);
    } else {
      unavailableItems.push(item);
    }
  }

  const allSelectableItemIds = allSelectableItems.map((item) => item.id);
  const selectedItems = allSelectableItems.filter((item) => item.selected);
  const selectedItemIds = selectedItems.map((item) => item.id);
  const selectedUnitCount = selectedItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return {
    merchantGroups,
    unavailableItems,
    allSelectableItemIds,
    globalSelectionState: deriveSelectionState(allSelectableItems),
    selectedItemIds,
    selectedLineCount: selectedItems.length,
    selectedUnitCount,
  };
}
