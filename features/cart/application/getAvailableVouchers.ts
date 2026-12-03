import "server-only";
import {
  evaluateCartSummaryPricing,
  resolveAvailableVouchers,
  type AvailableVouchersResponse,
  type OverrideDiagnostic,
  type ResolvableVoucherDecision,
  type UnmappedVoucherResolution,
} from "@/features/promotion";
import {
  evaluateCartShipping,
  splitPromotionOverrides,
} from "@/features/shipping";
import { simulatedShippingRateProvider } from "@/features/shipping/server";
import type { AppLogger } from "@/lib/logger";
import { loadVoucherEvaluationContext } from "./loadVoucherEvaluationContext";
import {
  toPromotionPricingItems,
  toShippingItems,
} from "./mappers/toEngineInputs";

/**
 * Diagnostic summary captured while evaluating available cart vouchers.
 */
export type AvailableCartVouchersDiagnostics = {
  cartId: string | null;
  selectedItemCount: number;
  shipmentCount: number;
  visibleCount: number;
  hiddenCount: number;
  unmapped: UnmappedVoucherResolution[];
  overrideDiagnostics: OverrideDiagnostic[];
};

const EMPTY_RESPONSE: AvailableVouchersResponse = {
  sections: [],
  summary: {
    productDiscountTotal: 0,
    shippingDiscountTotal: 0,
    totalSavings: 0,
  },
  vouchers: [],
};

/**
 * Application use case that evaluates product and shipping promotions for a buyer's
 * active (health-checked) cart selection and projects all candidate vouchers into
 * ordered, deduplicated drawer sections (`SHIPPING` -> `GOODGOODS` -> `MERCHANT:<id>`).
 *
 * @remarks
 * Short-circuits with an empty `AvailableVouchersResponse` envelope when the cart is missing
 * or zero available items remain selected after `evaluateCartItemsHealth`. Emits structured
 * Pino telemetry for unmapped engine decisions and rejected client overrides.
 *
 * @param params - Evaluation input parameters.
 * @param params.userId - Authenticated buyer ID.
 * @param params.overrides - Optional stack-group overrides keyed by group ID (`null` opts out).
 * @param params.now - Reference clock timestamp for expiration badge and merchant pause checks.
 * @param params.logger - Optional request-scoped structured logger.
 * @returns Client-facing {@link AvailableVouchersResponse} with sections, savings summary, and voucher cards.
 */
export async function getAvailableVouchers({
  userId,
  overrides = {},
  now = new Date(),
  logger,
}: {
  userId: string;
  overrides?: Record<string, string | null>;
  now?: Date;
  logger?: AppLogger;
}): Promise<AvailableVouchersResponse> {
  const log = logger?.child({ useCase: "getAvailableVouchers" });

  const context = await loadVoucherEvaluationContext(userId, now);
  const selectedItemCount =
    context?.items.filter((item) => item.selected).length ?? 0;

  if (!context || selectedItemCount === 0) {
    log?.debug(
      { cartId: context?.cartId ?? null, selectedItemCount },
      "VOUCHER_EVAL_SKIPPED_EMPTY_SELECTION"
    );
    return EMPTY_RESPONSE;
  }

  const { product: productOverrides, shipping: shippingOverrides } =
    splitPromotionOverrides(overrides);

  const baseline = evaluateCartSummaryPricing({
    items: toPromotionPricingItems(context.items),
    promotions: context.productPromotions,
    overrides: productOverrides,
  });

  const shippingEvaluation = await evaluateCartShipping({
    items: toShippingItems(context.items, baseline.items),
    origins: context.merchantOrigins,
    promotions: context.shippingPromotions,
    rateProvider: simulatedShippingRateProvider,
    overrides: shippingOverrides,
  });

  const allDecisions: ResolvableVoucherDecision[] = [
    ...baseline.promotionDecisions,
    ...shippingEvaluation.promotionDecisions,
  ];

  const { sections, vouchers, hiddenCount, unmapped } =
    resolveAvailableVouchers({
      promotions: [...context.productPromotions, ...context.shippingPromotions],
      decisions: allDecisions,
      now,
    });

  if (unmapped.length > 0) {
    log?.warn(
      { cartId: context.cartId, unmapped },
      "VOUCHER_RESOLUTION_UNMAPPED"
    );
  }

  const overrideDiagnostics = [
    ...baseline.overrideDiagnostics,
    ...shippingEvaluation.overrideDiagnostics,
  ];

  if (overrideDiagnostics.length > 0) {
    log?.debug(
      { cartId: context.cartId, overrideDiagnostics },
      "VOUCHER_OVERRIDE_REJECTED"
    );
  }

  log?.debug(
    {
      cartId: context.cartId,
      selectedItemCount,
      shipmentCount: shippingEvaluation.shipments.length,
      visibleCount: vouchers.length,
      hiddenCount,
    },
    "VOUCHER_EVAL_COMPLETED"
  );

  return {
    sections,
    summary: {
      productDiscountTotal: baseline.totalDiscount,
      shippingDiscountTotal: shippingEvaluation.totalShippingDiscount,
      totalSavings:
        baseline.totalDiscount + shippingEvaluation.totalShippingDiscount,
    },
    vouchers,
  };
}
