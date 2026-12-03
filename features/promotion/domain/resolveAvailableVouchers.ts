import { formatCurrency } from "@/lib/utils";
import {
  deriveVoucherBadges,
  generateProductVoucherLabel,
  generateShippingVoucherLabel,
  generateVoucherSubtitles,
  resolveVoucherImageUrl,
} from "../utils/generateVoucherLabel";
import type {
  PromotionDecisionReason,
  PromotionRestrictionFailure,
  PromotionRestrictionFailureCode,
} from "./decision";
import type { MinimumPurchaseFailure } from "./meetsMinimumPurchase";
import type {
  AvailableVoucher,
  AvailableVoucherCode,
  DiscountCategory,
  DiscountSource,
  DiscountType,
  IssuerType,
  MinPurchaseType,
  RedemptionType,
  VoucherSection,
} from "./types";
import { ShippingDecisionReason } from "@/features/shipping";

/**
 * Structural promotion fields required to project a product or shipping voucher
 * into an {@link AvailableVoucher} card and its owning {@link VoucherSection}.
 */
export type ResolvableVoucherPromotion = {
  id: string;
  name: string;
  code: string | null;
  source: DiscountSource;
  promoCategory: DiscountCategory;
  issuerType: IssuerType;
  issuerMerchantId: string | null;
  issuerMerchant: { id: string; name: string } | null;
  partner: { logoUrl: string | null } | null;
  type: DiscountType;
  value: number;
  maxDiscount: number | null;
  minPurchase: number;
  minPurchaseType: MinPurchaseType;
  usageLimit: number | null;
  usedCount: number;
  perUserLimit: number | null;
  usages: { usedCount: number }[];
  redemptionType: RedemptionType;
  endDate: Date;
};

/**
 * Shared decision fields read from either `PromotionDecision` or `ShippingPromotionDecision`.
 */
export type ResolvableVoucherDecision = {
  promotionId: string;
  stackGroupId: string;
  eligible: boolean;
  winner: boolean;
  applied: boolean;
  reasons: readonly (PromotionDecisionReason | ShippingDecisionReason)[];
  restrictionFailures?: PromotionRestrictionFailure[];
  minimumPurchaseFailure?: MinimumPurchaseFailure;
};

export type UnmappedResolutionReason = "MISSING_PROMOTION_DECISION";

export type UnmappedVoucherResolution = {
  kind: "unmapped";
  promotionId: string;
  reasons: (
    | UnmappedResolutionReason
    | PromotionDecisionReason
    | ShippingDecisionReason
  )[];
};

export type VoucherResolution =
  | {
      kind: "visible";
      voucher: AvailableVoucher;
      section: VoucherSection;
    }
  | {
      kind: "hidden";
      why: "POLICY" | "PER_USER_LIMIT";
    }
  | UnmappedVoucherResolution;

export type ResolvedAvailableVouchers = {
  sections: VoucherSection[];
  vouchers: AvailableVoucher[];
  hiddenCount: number;
  unmapped: UnmappedVoucherResolution[];
};

const RESTRICTION_PRIORITY: ReadonlyArray<PromotionRestrictionFailureCode> = [
  "MERCHANT_MISMATCH",
  "CATEGORY_MISMATCH",
  "VARIANT_MISMATCH",
];

/**
 * Computes the remaining redemption quota visible to the current buyer.
 *
 * @remarks
 * Returns the minimum of remaining personal quota and remaining global campaign quota,
 * or `null` when neither limit is configured.
 *
 * @param promo - Global and per-user usage limit counters.
 * @returns Remaining usable count (`>= 0`), or `null` if uncapped.
 */
export function computeAvailableQuota(promo: {
  usageLimit: number | null;
  usedCount: number;
  perUserLimit: number | null;
  usages: { usedCount: number }[];
}): number | null {
  const userUsedCount = promo.usages[0]?.usedCount ?? 0;

  const personalRemaining =
    promo.perUserLimit !== null
      ? Math.max(0, promo.perUserLimit - userUsedCount)
      : null;

  const globalRemaining =
    promo.usageLimit !== null
      ? Math.max(0, promo.usageLimit - promo.usedCount)
      : null;

  if (personalRemaining !== null && globalRemaining !== null) {
    return Math.min(personalRemaining, globalRemaining);
  }

  return personalRemaining ?? globalRemaining;
}

/**
 * Selects the most actionable target-restriction failure from item-level failures.
 *
 * @remarks
 * Groups failures by `itemId`, picks the closest-matching item (fewest failed
 * restriction dimensions), and breaks ties using {@link RESTRICTION_PRIORITY}
 * (`MERCHANT_MISMATCH` -> `CATEGORY_MISMATCH` -> `VARIANT_MISMATCH`).
 *
 * @param failures - Per-item restriction failure records emitted by a promotion engine.
 * @returns The most relevant failure code, or `null` when `failures` is empty.
 */
export function resolveClosestRestrictionFailure(
  failures: readonly PromotionRestrictionFailure[]
): PromotionRestrictionFailureCode | null {
  if (failures.length === 0) return null;

  const failuresByItem = new Map<
    string,
    Set<PromotionRestrictionFailureCode>
  >();

  for (const failure of failures) {
    let codes = failuresByItem.get(failure.itemId);
    if (!codes) {
      codes = new Set();
      failuresByItem.set(failure.itemId, codes);
    }
    codes.add(failure.code);
  }

  let closestCodes: Set<PromotionRestrictionFailureCode> | null = null;
  for (const codes of failuresByItem.values()) {
    if (!closestCodes || codes.size < closestCodes.size) {
      closestCodes = codes;
    }
  }

  if (!closestCodes) return null;

  for (const priorityCode of RESTRICTION_PRIORITY) {
    if (closestCodes.has(priorityCode)) {
      return priorityCode;
    }
  }

  return null;
}

/**
 * Maps a promotion to its buyer-facing drawer {@link VoucherSection}.
 *
 * @remarks
 * - All `FREE_SHIPPING` vouchers group under `"SHIPPING"`.
 * - Merchant-issued `PRICE_DISCOUNT` vouchers group per `issuerMerchantId`
 *   (`"MERCHANT:<id>"`) with the store's name and `["SELLER_VOUCHER"]` tag.
 * - Platform and partner `PRICE_DISCOUNT` vouchers group under `"GOODGOODS"`.
 *
 * @param promo - Category and issuer identity fields of the promotion.
 * @returns Section metadata linked via `section.code`.
 */
export function deriveVoucherSection(promo: {
  promoCategory: DiscountCategory;
  issuerType: IssuerType;
  issuerMerchantId: string | null;
  issuerMerchant: { name: string } | null;
}): VoucherSection {
  if (promo.promoCategory === "FREE_SHIPPING") {
    return {
      code: "SHIPPING",
      title: "Free Shipping",
      tags: [],
    };
  }

  if (promo.issuerType === "MERCHANT") {
    const merchantId = promo.issuerMerchantId ?? "UNKNOWN";
    return {
      code: `MERCHANT:${merchantId}`,
      title: promo.issuerMerchant?.name ?? "Store Voucher",
      tags: ["SELLER_VOUCHER"],
    };
  }

  return {
    code: "GOODGOODS",
    title: "Voucher & Promos",
    tags: [],
  };
}

/**
 * Translates an ineligible promotion decision into a client-facing error code and message.
 *
 * @param decision - Ineligible product or shipping promotion decision.
 * @returns Mapped error metadata, or `null` if no known ineligibility reason is present.
 */
export function mapIneligibleVoucher(
  decision: ResolvableVoucherDecision
): { code: AvailableVoucherCode; message: string } | null {
  const { minimumPurchaseFailure, reasons } = decision;

  if (reasons.includes("MIN_PURCHASE_NOT_MET")) {
    if (minimumPurchaseFailure?.type === "QUANTITY") {
      return {
        code: "MIN_QUANTITY_NOT_MET",
        message: `Add ${minimumPurchaseFailure.shortfall} more item(s) to use this voucher.`,
      };
    }

    if (minimumPurchaseFailure?.type === "AMOUNT") {
      return {
        code: "MIN_SPEND_NOT_MET",
        message: `Spend ${formatCurrency(minimumPurchaseFailure.shortfall)} more to use this voucher.`,
      };
    }
  }

  if (reasons.includes("PRODUCT_RESTRICTION_MISMATCH")) {
    const closestFailure = resolveClosestRestrictionFailure(
      decision.restrictionFailures ?? []
    );

    switch (closestFailure) {
      case "MERCHANT_MISMATCH":
        return {
          code: "MERCHANT_MISMATCH",
          message: "This voucher is not valid for the selected merchant.",
        };
      case "CATEGORY_MISMATCH":
        return {
          code: "CATEGORY_MISMATCH",
          message:
            "This voucher is not valid for the selected product category.",
        };
      case "VARIANT_MISMATCH":
        return {
          code: "VARIANT_MISMATCH",
          message:
            "This voucher is not valid for the selected product variant.",
        };
      default:
        return null;
    }
  }

  if (reasons.includes("GLOBAL_USAGE_LIMIT_REACHED")) {
    return {
      code: "QUOTA_EXHAUSTED",
      message: "Sold Out.",
    };
  }

  return null;
}

/**
 * Resolves a single voucher promotion and its engine decision into a `visible`, `hidden`, or `unmapped` outcome.
 *
 * @param promo - Candidate voucher promotion (`source === "VOUCHER"`).
 * @param decision - Matching engine decision for `promo.id`, if present.
 * @param groupsWithAppliedWinner - Stack group IDs that have at least one applied (`applied: true`) voucher.
 * @param now - Reference clock timestamp for expiration badge evaluation.
 * @returns Structured {@link VoucherResolution} classification.
 */
export function resolveAvailableVoucher(
  promo: ResolvableVoucherPromotion,
  decision: ResolvableVoucherDecision | undefined,
  groupsWithAppliedWinner: ReadonlySet<string>,
  now: Date = new Date()
): VoucherResolution {
  if (!decision) {
    return {
      kind: "unmapped",
      promotionId: promo.id,
      reasons: ["MISSING_PROMOTION_DECISION"],
    };
  }

  if (decision.reasons.includes("POLICY_REJECTED")) {
    return { kind: "hidden", why: "POLICY" };
  }

  if (decision.reasons.includes("PER_USER_LIMIT_REACHED")) {
    return { kind: "hidden", why: "PER_USER_LIMIT" };
  }

  const groupId = decision.stackGroupId;
  const imageUrl = resolveVoucherImageUrl(promo);
  const title =
    promo.promoCategory === "PRICE_DISCOUNT"
      ? generateProductVoucherLabel(promo)
      : generateShippingVoucherLabel(promo);
  const subTitles = generateVoucherSubtitles(promo);
  const badges = deriveVoucherBadges(promo, now);
  const section = deriveVoucherSection(promo);
  const availableQuota = computeAvailableQuota(promo);

  const baseVoucher = {
    id: promo.id,
    name: promo.name,
    title,
    groupId,
    imageUrl,
    availableQuota,
    subTitles,
    badges,
    sectionCode: section.code,
    code: promo.code,
    endDate: promo.endDate.toISOString(),
  };

  if (!decision.eligible) {
    const errorInfo = mapIneligibleVoucher(decision);

    if (!errorInfo) {
      return {
        kind: "unmapped",
        promotionId: promo.id,
        reasons: [...decision.reasons],
      };
    }

    return {
      kind: "visible",
      section,
      voucher: {
        ...baseVoucher,
        status: "DISABLED",
        errorInfo,
      },
    };
  }

  if (decision.reasons.includes("OVERRIDE_INVALID")) {
    return {
      kind: "visible",
      section,
      voucher: {
        ...baseVoucher,
        status: "DISABLED",
        errorInfo: {
          code: "SELECTION_REJECTED",
          message: "This voucher is not eligible.",
        },
      },
    };
  }

  if (decision.applied) {
    return {
      kind: "visible",
      section,
      voucher: {
        ...baseVoucher,
        status: "APPLIED",
        errorInfo: null,
      },
    };
  }

  if (decision.winner && decision.reasons.includes("NO_POSITIVE_ALLOCATION")) {
    return {
      kind: "visible",
      section,
      voucher: {
        ...baseVoucher,
        status: "DISABLED",
        errorInfo: {
          code: "ZERO_DISCOUNT_IMPACT",
          message: "This voucher has no discount impact for the current cart.",
        },
      },
    };
  }

  if (!decision.winner) {
    if (!groupsWithAppliedWinner.has(decision.stackGroupId)) {
      return {
        kind: "visible",
        section,
        voucher: {
          ...baseVoucher,
          status: "ACTIVE",
          errorInfo: null,
        },
      };
    }

    return {
      kind: "visible",
      section,
      voucher: {
        ...baseVoucher,
        status: "DISABLED",
        errorInfo: {
          code: "EXCLUSIVITY_VIOLATION",
          message: "Cannot be combined with another voucher in this group.",
        },
      },
    };
  }

  return {
    kind: "visible",
    section,
    voucher: {
      ...baseVoucher,
      status: "ACTIVE",
      errorInfo: null,
    },
  };
}

/**
 * Batch-resolves candidate product and shipping promotions against their engine decisions,
 * producing deduplicated, ordered {@link VoucherSection} groups and visible {@link AvailableVoucher} cards.
 *
 * @remarks
 * Filters to `source === "VOUCHER"` promotions, emits only non-empty sections in deterministic
 * `SHIPPING` -> `GOODGOODS` -> `MERCHANT:<id>` order, and surfaces any unmapped decisions
 * for application-layer telemetry without throwing.
 *
 * @param params - Candidate promotions, engine decisions, and optional reference clock.
 * @returns Visible vouchers, ordered sections, hidden count, and unmapped diagnostics.
 */
export function resolveAvailableVouchers({
  promotions,
  decisions,
  now = new Date(),
}: {
  promotions: readonly ResolvableVoucherPromotion[];
  decisions: readonly ResolvableVoucherDecision[];
  now?: Date;
}): ResolvedAvailableVouchers {
  const decisionByPromotionId = new Map(
    decisions.map((decision) => [decision.promotionId, decision])
  );

  const groupsWithAppliedWinner = new Set(
    decisions
      .filter((decision) => decision.applied)
      .map((decision) => decision.stackGroupId)
  );

  const resolutions = promotions
    .filter((promo) => promo.source === "VOUCHER")
    .map((promo) =>
      resolveAvailableVoucher(
        promo,
        decisionByPromotionId.get(promo.id),
        groupsWithAppliedWinner,
        now
      )
    );

  const sectionMap = new Map<string, VoucherSection>();
  const vouchers: AvailableVoucher[] = [];
  const unmapped: UnmappedVoucherResolution[] = [];
  let hiddenCount = 0;

  for (const res of resolutions) {
    if (res.kind === "visible") {
      if (!sectionMap.has(res.section.code)) {
        sectionMap.set(res.section.code, res.section);
      }
      vouchers.push(res.voucher);
    } else if (res.kind === "hidden") {
      hiddenCount += 1;
    } else {
      unmapped.push(res);
    }
  }

  const sections: VoucherSection[] = [];

  const shippingSection = sectionMap.get("SHIPPING");
  if (shippingSection) {
    sections.push(shippingSection);
    sectionMap.delete("SHIPPING");
  }

  const platformSection = sectionMap.get("GOODGOODS");
  if (platformSection) {
    sections.push(platformSection);
    sectionMap.delete("GOODGOODS");
  }

  sections.push(...sectionMap.values());

  return {
    sections,
    vouchers,
    hiddenCount,
    unmapped,
  };
}
