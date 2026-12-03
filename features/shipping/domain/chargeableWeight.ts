import { ShippingInputError } from "./errors";

const TOLERANCE_GRAMS = 300;

/**
 * Calculates billable weight in whole kilograms using the Indonesian courier tolerance rule.
 *
 * @remarks
 * Every parcel is billed at a minimum of `1 kg`, and up to `300 g` above a whole kilogram
 * is tolerated without rounding up (e.g., `1_300 g -> 1 kg`, `1_301 g -> 2 kg`).
 *
 * @param totalWeightGrams - Total parcel weight in grams; must be a non-negative safe integer.
 * @returns Billable weight in whole kilograms (always `>= 1`).
 * @throws {@link ShippingInputError} With code `"INVALID_ITEM_WEIGHT"` when `totalWeightGrams` is negative or not a safe integer.
 */
export function calculateChargeableWeightKg(totalWeightGrams: number): number {
  if (!Number.isSafeInteger(totalWeightGrams) || totalWeightGrams < 0) {
    throw new ShippingInputError(
      "INVALID_ITEM_WEIGHT",
      "Total weight must be a non-negative safe integer",
      { totalWeightGrams }
    );
  }

  return Math.max(1, Math.ceil((totalWeightGrams - TOLERANCE_GRAMS) / 1000));
}
