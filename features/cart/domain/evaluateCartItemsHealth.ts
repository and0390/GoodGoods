import type { CartCoreItem, CartItemAvailability, CartWarning } from "./types";

const LOW_STOCK_THRESHOLD = 5;

/**
 * Pure domain invariant that evaluates cart line items against live variant stock
 * and merchant operational status without mutating database state.
 *
 * @remarks
 * Enforces deterministic precedence per item:
 * 1. `MERCHANT_UNAVAILABLE` (`merchant.status !== "ACTIVE"` or `ordersPausedUntil > now`):
 *    forces `selected: false` and marks `isAvailable: false`.
 * 2. `OUT_OF_STOCK` (`variant.stock <= 0`): non-destructively forces `selected: false`
 *    while keeping the item in the cart so buyers can switch variants or wait for restock.
 * 3. `QUANTITY_ADJUSTED` (`quantity > variant.stock`): clamps `quantity` to `variant.stock`.
 * 4. `OK`: marks `isLowStock: true` when `variant.stock <= 5`.
 *
 * Generic over `<T extends CartCoreItem>` so calling it with `CartItemData[]` preserves
 * UI presentation fields on `effectiveItems` without downcasting, while calling it with
 * `CartCoreItem[]` preserves the lean evaluation shape.
 *
 * Unavailable and out-of-stock items only set `needsReconciliation = true` and emit a
 * deselection warning when `item.selected` was `true` in storage, preventing duplicate
 * warning spam once reconciliation persists `selected: false`.
 *
 * @typeParam T - Normalized cart item type extending {@link CartCoreItem}.
 * @param rawItems - Normalized cart items loaded from persistence.
 * @param now - Reference timestamp used to evaluate `merchant.ordersPausedUntil` (defaults to `new Date()`).
 * @returns Health-adjusted `effectiveItems`, user-facing `warnings`, and `needsReconciliation` dirty flag.
 */
export function evaluateCartItemsHealth<T extends CartCoreItem>(
  rawItems: readonly T[],
  now: Date = new Date()
): {
  effectiveItems: (T & {
    isAvailable: boolean;
    availability: CartItemAvailability;
  })[];
  warnings: CartWarning[];
  needsReconciliation: boolean;
} {
  const warnings: CartWarning[] = [];
  let needsReconciliation = false;

  const effectiveItems = rawItems.map((item) => {
    const isMerchantUnavailable =
      item.merchant.status !== "ACTIVE" ||
      (item.merchant.ordersPausedUntil !== null &&
        item.merchant.ordersPausedUntil > now);

    if (isMerchantUnavailable) {
      if (item.selected) {
        needsReconciliation = true;
        warnings.push({
          code: "ITEM_UNAVAILABLE_DESELECTED",
          itemId: item.id,
          message: `${item.product.name} is currently unavailable because the store is closed or inactive.`,
        });
      }

      return {
        ...item,
        selected: false,
        isAvailable: false,
        availability: {
          state: "UNAVAILABLE",
          reason: "MERCHANT_UNAVAILABLE",
        } satisfies CartItemAvailability,
      };
    }

    if (item.variant.stock <= 0) {
      if (item.selected) {
        needsReconciliation = true;
        warnings.push({
          code: "ITEM_OUT_OF_STOCK_DESELECTED",
          itemId: item.id,
          message: `${item.product.name} is out of stock and was deselected.`,
        });
      }

      return {
        ...item,
        selected: false,
        isAvailable: false,
        availability: { state: "OUT_OF_STOCK" } satisfies CartItemAvailability,
      };
    }

    if (item.quantity > item.variant.stock) {
      needsReconciliation = true;
      warnings.push({
        code: "QUANTITY_CLAMPED_TO_STOCK",
        itemId: item.id,
        message: `Quantity for ${item.product.name} was adjusted from ${item.quantity} to ${item.variant.stock} due to available stock.`,
      });

      return {
        ...item,
        quantity: item.variant.stock,
        isAvailable: true,
        availability: {
          state: "QUANTITY_ADJUSTED",
          previousQuantity: item.quantity,
          availableStock: item.variant.stock,
        } satisfies CartItemAvailability,
      };
    }

    return {
      ...item,
      isAvailable: true,
      availability: {
        state: "OK",
        isLowStock: item.variant.stock <= LOW_STOCK_THRESHOLD,
      } satisfies CartItemAvailability,
    };
  });

  return {
    effectiveItems,
    warnings,
    needsReconciliation,
  };
}
