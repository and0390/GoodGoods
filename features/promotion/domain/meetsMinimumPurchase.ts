import type { MinPurchaseType } from "./types";

export type MinimumPurchaseFailure = {
  type: MinPurchaseType;
  isRequired: boolean;
  actual: number;
  shortfall: number;
};

export type MinimumPurchaseEvaluation =
  | {
      met: true;
    }
  | {
      met: false;
      failure: MinimumPurchaseFailure;
    };

/**
 * Evaluates whether qualifying spend or item quantity satisfies a promotion's minimum purchase requirement.
 *
 * @param promotion - Promotion defining `minPurchaseType` (`"AMOUNT"` or `"QUANTITY"`) and threshold `minPurchase`.
 * @param price - Qualifying spend amount in IDR across matching items.
 * @param quantity - Qualifying item unit count across matching items.
 * @returns `{ met: true }` when satisfied, or `{ met: false, failure }` detailing the actual value and shortfall.
 */
export function evaluateMinimumPurchase(
  promotion: {
    minPurchaseType: MinPurchaseType;
    minPurchase: number;
  },
  price: number,
  quantity: number
): MinimumPurchaseEvaluation {
  if (promotion.minPurchaseType === "AMOUNT") {
    if (meetsMinimumSpend(promotion, price)) {
      return { met: true };
    }

    return {
      met: false,
      failure: {
        type: "AMOUNT",
        isRequired: !!promotion.minPurchase,
        actual: price,
        shortfall: promotion.minPurchase - price,
      },
    };
  }

  if (meetsMinimumQuantity(promotion, quantity)) {
    return { met: true };
  }

  return {
    met: false,
    failure: {
      type: "QUANTITY",
      isRequired: !!promotion.minPurchase,
      actual: quantity,
      shortfall: promotion.minPurchase - quantity,
    },
  };
}

/**
 * Checks whether a qualifying spend amount in IDR meets or exceeds `promo.minPurchase`.
 *
 * @param promo - Promotion specifying the minimum spend threshold in IDR.
 * @param price - Qualifying spend amount in IDR.
 * @returns `true` if `price >= promo.minPurchase`.
 */
export function meetsMinimumSpend(
  promo: { minPurchase: number },
  price: number
) {
  return promo.minPurchase <= price;
}

/**
 * Checks whether a qualifying item unit count meets or exceeds `promo.minPurchase`.
 *
 * @param promo - Promotion specifying the minimum item quantity threshold.
 * @param quantity - Qualifying item count.
 * @returns `true` if `quantity >= promo.minPurchase`.
 */
export function meetsMinimumQuantity(
  promo: { minPurchase: number },
  quantity: number
) {
  return promo.minPurchase <= quantity;
}

/**
 * Boolean shorthand for {@link evaluateMinimumPurchase}.
 *
 * @param promo - Promotion defining `minPurchaseType` and `minPurchase`.
 * @param price - Qualifying spend amount in IDR.
 * @param quantity - Qualifying item unit count.
 * @returns `true` when the minimum spend or minimum quantity requirement is satisfied.
 */
export default function meetsMinimumPurchase(
  promo: { minPurchaseType: MinPurchaseType; minPurchase: number },
  price: number,
  quantity: number
) {
  return promo.minPurchaseType === "AMOUNT"
    ? meetsMinimumSpend(promo, price)
    : meetsMinimumQuantity(promo, quantity);
}
