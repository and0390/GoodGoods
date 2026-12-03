import { ShippingBusinessError } from "../domain/errors";
import { groupItemsIntoShipments } from "../domain/groupItemsIntoShipments";
import { evaluateShippingPromotions } from "../domain/evaluateShippingPromotions";
import {
  DEFAULT_ESTIMATE_DESTINATION,
  FALLBACK_ORIGIN,
  type ShippingDestination,
  type ShippingOrigin,
  type ShippingRateProvider,
} from "../domain/shippingRateProvider";
import type {
  InvalidOverrideBehavior,
  Shipment,
  ShippingEvaluationResult,
  ShippingItem,
  ShippingPromotion,
  ShippingServiceCode,
} from "../domain/types";

/**
 * Input payload for {@link evaluateShippingFee}.
 */
export type EvaluateShippingInput = {
  /** Selected cart or checkout items with spend amounts already computed by the product pricing engine. */
  items: ShippingItem[];
  origins: Map<string, ShippingOrigin>;
  promotions: ShippingPromotion[];
  rateProvider: ShippingRateProvider;
  destination?: ShippingDestination;
  serviceCode?: ShippingServiceCode;
  /** Shipping stack-group overrides only (keys prefixed with `SHIPPING:`). */
  overrides?: Record<string, string | null>;
  paymentMethod?: string | null;
  invalidOverrideBehavior: InvalidOverrideBehavior;
};

/**
 * Full shipping evaluation output including rate quotation metadata and promotion breakdown.
 */
export type ShippingEvaluation = ShippingEvaluationResult & {
  /** Merchant IDs priced from {@link FALLBACK_ORIGIN} because they have no active warehouse. */
  fallbackOriginMerchantIds: string[];
  destination: ShippingDestination;
};

/**
 * Quotes one consolidated shipment per merchant and evaluates eligible shipping promotions.
 *
 * @remarks
 * Depends only on the {@link ShippingRateProvider} port, keeping orchestration decoupled from
 * concrete courier integrations. When a merchant has no active warehouse, checkout mode
 * (`"THROW"`) rejects the request whereas cart estimation mode (`"DIAGNOSTIC"`) falls back
 * to {@link FALLBACK_ORIGIN} and records the merchant ID in `fallbackOriginMerchantIds`.
 *
 * @param input - Shipping items, merchant origins, candidate promotions, rate provider, and policy options.
 * @returns Evaluated per-merchant shipments, shipping totals, promotion decisions, and override diagnostics.
 * @throws {@link ShippingBusinessError} With code `"SHIPPING_ORIGIN_UNAVAILABLE"` when a merchant has no active warehouse and `invalidOverrideBehavior` is `"THROW"`, or `"PROMOTION_UNAVAILABLE"` when an override is invalid in `"THROW"` mode.
 * @throws {@link ShippingInputError} When shipment weights, fees, quantities, or item amounts fail domain validation.
 *
 * @example
 * ```ts
 * const evaluation = await evaluateShippingFee({
 *   items: shippingItems,
 *   origins: merchantOrigins,
 *   promotions: shippingVouchers,
 *   rateProvider: simulatedShippingRateProvider,
 *   invalidOverrideBehavior: "DIAGNOSTIC",
 * });
 * ```
 */
export async function evaluateShippingFee({
  items,
  origins,
  promotions,
  rateProvider,
  destination = DEFAULT_ESTIMATE_DESTINATION,
  serviceCode = "REGULAR",
  overrides,
  paymentMethod,
  invalidOverrideBehavior,
}: EvaluateShippingInput): Promise<ShippingEvaluation> {
  const fallbackOriginMerchantIds: string[] = [];

  const groups = groupItemsIntoShipments(items);

  const shipments = await Promise.all(
    groups.map(async (group): Promise<Shipment> => {
      let origin = origins.get(group.merchantId);

      if (!origin) {
        if (invalidOverrideBehavior === "THROW") {
          throw new ShippingBusinessError(
            "SHIPPING_ORIGIN_UNAVAILABLE",
            `Merchant ${group.merchantId} has no active warehouse`
          );
        }
        origin = FALLBACK_ORIGIN;
        fallbackOriginMerchantIds.push(group.merchantId);
      }

      const quote = await rateProvider.getQuote({
        merchantId: group.merchantId,
        origin,
        destination,
        totalWeightGrams: group.totalWeightGrams,
        serviceCode,
      });

      return {
        id: `shipment:${group.merchantId}`,
        merchantId: group.merchantId,
        serviceCode: quote.serviceCode,
        baseShippingFee: quote.baseShippingFee,
        totalWeightGrams: group.totalWeightGrams,
        chargeableWeightKg: quote.chargeableWeightKg,
        items: group.items,
      };
    })
  );

  const result = evaluateShippingPromotions({
    shipments,
    promotions,
    overrides,
    policy: {
      paymentMethod,
      invalidOverrideBehavior,
      minimumSpendBasis: "AFTER_FLASH_SALE",
    },
  });

  return { ...result, fallbackOriginMerchantIds, destination };
}

/**
 * Evaluates shipping rates and shipping promotions in lenient cart-estimation mode (`"DIAGNOSTIC"`).
 *
 * @param input - Shipping evaluation inputs excluding `invalidOverrideBehavior`.
 * @returns Shipping evaluation result with non-blocking diagnostics and fallback origin reporting.
 * @throws {@link ShippingInputError} When shipment or item inputs fail domain validation.
 */
export function evaluateCartShipping(
  input: Omit<EvaluateShippingInput, "invalidOverrideBehavior">
) {
  return evaluateShippingFee({
    ...input,
    invalidOverrideBehavior: "DIAGNOSTIC",
  });
}

/**
 * Evaluates shipping rates and shipping promotions in strict checkout mode (`"THROW"`).
 *
 * @param input - Shipping evaluation inputs excluding `invalidOverrideBehavior`.
 * @returns Final shipping evaluation result validated for checkout.
 * @throws {@link ShippingBusinessError} With code `"SHIPPING_ORIGIN_UNAVAILABLE"` or `"PROMOTION_UNAVAILABLE"` on invalid warehouse or voucher state.
 * @throws {@link ShippingInputError} When shipment or item inputs fail domain validation.
 */
export function evaluateCheckoutShipping(
  input: Omit<EvaluateShippingInput, "invalidOverrideBehavior">
) {
  return evaluateShippingFee({ ...input, invalidOverrideBehavior: "THROW" });
}
