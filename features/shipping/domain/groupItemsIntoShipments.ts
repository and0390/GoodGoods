import { calculateChargeableWeightKg } from "./chargeableWeight";
import type { ShippingItem } from "./types";

export type ShipmentGroup = {
  merchantId: string;
  items: ShippingItem[];
  totalWeightGrams: number;
  chargeableWeightKg: number;
};

/**
 * Groups shipping items into one consolidated package per merchant in first-seen order.
 *
 * @remarks
 * Because each merchant dispatches from a single warehouse origin, all items from the same
 * merchant share one package and one combined chargeable weight rather than being priced per item.
 *
 * @param items - Selected shipping items to consolidate by `merchantId`.
 * @returns Per-merchant shipment groups with aggregated weight in grams and chargeable weight in kilograms.
 * @throws {@link ShippingInputError} With code `"INVALID_ITEM_WEIGHT"` if a group's total weight is invalid.
 */
export function groupItemsIntoShipments(items: ShippingItem[]): ShipmentGroup[] {
  const byMerchant = new Map<string, ShippingItem[]>();

  for (const item of items) {
    byMerchant.set(item.merchantId, [
      ...(byMerchant.get(item.merchantId) ?? []),
      item,
    ]);
  }

  return [...byMerchant.entries()].map(([merchantId, merchantItems]) => {
    const totalWeightGrams = merchantItems.reduce(
      (sum, item) => sum + item.unitWeightGrams * item.quantity,
      0
    );

    return {
      merchantId,
      items: merchantItems,
      totalWeightGrams,
      chargeableWeightKg: calculateChargeableWeightKg(totalWeightGrams),
    };
  });
}
