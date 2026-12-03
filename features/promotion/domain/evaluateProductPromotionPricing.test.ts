import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PricingBusinessError } from "./errors";
import {
  evaluateCartSummaryPricing,
  evaluateCheckoutPricing,
  evaluateItemEstimate,
  evaluatePromotionPricing,
} from "./evaluateProductPromotionPricing";
import type { ProductPromotion } from "./types";

function promo(
  overrides: Partial<ProductPromotion> & { id: string }
): ProductPromotion {
  return {
    name: overrides.id,
    source: "VOUCHER",
    promoCategory: "PRICE_DISCOUNT",
    issuerType: "PLATFORM",
    requiresPaymentMethod: null,
    stackGroupId: null,
    type: "FIXED_AMOUNT",
    value: 10_000,
    maxDiscount: null,
    minPurchaseType: "AMOUNT",
    minPurchase: 0,
    perUserLimit: null,
    usageLimit: null,
    usedCount: 0,
    usages: [],
    merchantId: null,
    categoryId: null,
    variants: [],
    endDate: new Date("2026-12-31T23:59:59Z"),
    code: null,
    redemptionType: "AUTO",
    issuerMerchantId: null,
    issuerMerchant: null,
    issuerPartnerId: null,
    partner: null,
    ...overrides,
  };
}

describe("evaluatePromotionPricing decision tracking & pipeline", () => {
  it("preserves policy-rejected and cascaded decisions in a single pass without stitching", () => {
    const items = [
      {
        id: "i1",
        variantId: "v1",
        merchantId: "m1",
        categoryIds: ["cat1"],
        quantity: 1,
        unitPrice: 100_000,
        selected: true,
      },
    ];

    const promotions = [
      promo({
        id: "pay-only",
        issuerType: "PARTNER",
        requiresPaymentMethod: "VA_BCA",
        value: 25_000,
      }),
      promo({
        id: "plat-big",
        issuerType: "PLATFORM",
        value: 20_000,
      }),
      promo({
        id: "plat-small",
        issuerType: "PLATFORM",
        value: 5_000,
      }),
    ];

    const result = evaluateCartSummaryPricing({ items, promotions });

    assert.equal(result.subtotal, 80_000);
    assert.deepEqual(
      result.promotionDecisions.map((d) => d.promotionId),
      ["pay-only", "plat-big", "plat-small"]
    );

    const byId = new Map(
      result.promotionDecisions.map((d) => [d.promotionId, d])
    );

    assert.equal(byId.get("pay-only")?.eligible, false);
    assert.deepEqual(byId.get("pay-only")?.reasons, [
      "POLICY_REJECTED",
      "PAYMENT_METHOD_MISMATCH",
    ]);

    assert.equal(byId.get("plat-big")?.winner, true);
    assert.equal(byId.get("plat-big")?.applied, true);
    assert.equal(byId.get("plat-big")?.appliedDiscountAmount, 20_000);

    assert.equal(byId.get("plat-small")?.eligible, true);
    assert.equal(byId.get("plat-small")?.winner, false);
    assert.ok(byId.get("plat-small")?.reasons.includes("NOT_STACK_WINNER"));
  });

  it("applies flash sales before vouchers and keeps flash sale winners", () => {
    const items = [
      {
        id: "i1",
        variantId: "v1",
        merchantId: "m1",
        categoryIds: ["cat1"],
        quantity: 2,
        unitPrice: 50_000,
        selected: true,
      },
    ];

    const promotions = [
      promo({
        id: "fs-1",
        source: "FLASH_SALE",
        type: "PERCENTAGE",
        value: 10, // 5_000 off per unit -> 90_000 line total after flash sale
      }),
      promo({
        id: "v-1",
        source: "VOUCHER",
        type: "FIXED_AMOUNT",
        value: 15_000,
      }),
    ];

    const result = evaluateCartSummaryPricing({ items, promotions });

    assert.equal(result.flashSaleWinners.length, 1);
    assert.equal(result.flashSaleWinners[0].id, "fs-1");
    assert.equal(result.items[0].linePrice.lineOriginalPrice, 100_000);
    assert.equal(result.items[0].linePrice.lineProductDiscount, 10_000);
    assert.equal(result.items[0].linePrice.lineVoucherDiscount, 15_000);
    assert.equal(result.items[0].linePrice.lineFinalPrice, 75_000);
    assert.equal(result.subtotal, 75_000);
  });

  it("flags override for a policy-rejected group as UNKNOWN_STACK_GROUP and throws in checkout", () => {
    const items = [
      {
        id: "i1",
        variantId: "v1",
        merchantId: "m1",
        categoryIds: ["cat1"],
        quantity: 1,
        unitPrice: 100_000,
        selected: true,
      },
    ];

    const promotions = [
      promo({
        id: "pay-only",
        issuerType: "PARTNER",
        requiresPaymentMethod: "VA_BCA",
      }),
    ];

    const cartResult = evaluateCartSummaryPricing({
      items,
      promotions,
      overrides: { "DEFAULT:PARTNER": "pay-only" },
    });

    assert.equal(cartResult.overrideDiagnostics.length, 1);
    assert.equal(
      cartResult.overrideDiagnostics[0].reason,
      "UNKNOWN_STACK_GROUP"
    );

    assert.throws(
      () =>
        evaluateCheckoutPricing({
          items,
          promotions,
          overrides: { "DEFAULT:PARTNER": "pay-only" },
        }),
      PricingBusinessError
    );
  });

  it("marks NO_POSITIVE_ALLOCATION when an earlier tier already discounts the item to zero", () => {
    const result = evaluatePromotionPricing({
      items: [
        {
          id: "i1",
          variantId: "v1",
          merchantId: "m1",
          categoryIds: [],
          quantity: 1,
          unitPrice: 20_000,
        },
      ],
      tierOrder: ["MERCHANT", "PARTNER", "PLATFORM"],
      promotions: [
        promo({ id: "m-full", issuerType: "MERCHANT", value: 20_000 }),
        promo({ id: "p-extra", issuerType: "PLATFORM", value: 10_000 }),
      ],
      overrides: {},
      policy: {
        allowUnrestrictedPromotions: true,
        invalidOverrideBehavior: "DIAGNOSTIC",
      },
    });

    assert.equal(result.subtotal, 0);
    const plat = result.promotionDecisions.find(
      (d) => d.promotionId === "p-extra"
    );
    assert.equal(plat?.winner, true);
    assert.equal(plat?.applied, false);
    assert.ok(plat?.reasons.includes("NO_POSITIVE_ALLOCATION"));
  });

  it("records UNRESTRICTED_PROMOTION_NOT_ALLOWED in decision.reasons for evaluateItemEstimate", () => {
    const res = evaluateItemEstimate({
      item: {
        id: "v1",
        variantId: "v1",
        merchantId: "m1",
        categoryIds: ["cat1"],
        unitPrice: 100_000,
      },
      promotions: [
        promo({ id: "global-voucher", value: 20_000 }),
        promo({ id: "merchant-voucher", merchantId: "m1", value: 10_000 }),
      ],
    });

    const globalDecision = res.promotionDecisions.find(
      (d) => d.promotionId === "global-voucher"
    );
    assert.deepEqual(globalDecision?.reasons, [
      "POLICY_REJECTED",
      "UNRESTRICTED_PROMOTION_NOT_ALLOWED",
    ]);
    assert.equal(res.subtotal, 90_000);
  });

  it("cross-tier custom stack groups enforce global mutual exclusivity and respect sequential tiers", () => {
    const items = [
      {
        id: "i1",
        variantId: "v1",
        merchantId: "m1",
        categoryIds: ["cat1"],
        quantity: 1,
        unitPrice: 110_000,
        selected: true,
      },
    ];

    const promoA = promo({
      id: "PROMO_A",
      issuerType: "MERCHANT",
      stackGroupId: "FLASH_A",
      value: 15_000,
      minPurchase: 100_000,
    });
    const promoB = promo({
      id: "PROMO_B",
      issuerType: "PARTNER",
      stackGroupId: "FLASH_B",
      value: 20_000,
      minPurchase: 50_000,
    });
    const promoC = promo({
      id: "PROMO_C",
      issuerType: "PLATFORM",
      stackGroupId: "FLASH_A",
      value: 30_000,
      minPurchase: 50_000,
    });

    // 1. Auto: PROMO_C (30k) beats PROMO_A (15k) in FLASH_A, stacks with PROMO_B (20k) -> 50k total discount.
    const auto = evaluateCartSummaryPricing({
      items,
      promotions: [promoA, promoB, promoC],
    });
    assert.equal(auto.subtotal, 60_000);
    const decA = auto.promotionDecisions.find(
      (d) => d.promotionId === "PROMO_A"
    );
    const decC = auto.promotionDecisions.find(
      (d) => d.promotionId === "PROMO_C"
    );
    assert.equal(decA?.winner, false);
    assert.ok(decA?.reasons.includes("NOT_STACK_WINNER"));
    assert.equal(decC?.winner, true);
    assert.equal(decC?.appliedDiscountAmount, 30_000);

    // 2. Sequential fallback: when PROMO_B (20k) reduces subtotal from 110k to 90k
    //    and PROMO_C requires minPurchase 100k, PROMO_C becomes ineligible at PLATFORM,
    //    so PROMO_A (15k in MERCHANT) wins FLASH_A instead of dropping both!
    const promoCHighMin = promo({
      id: "PROMO_C",
      issuerType: "PLATFORM",
      stackGroupId: "FLASH_A",
      value: 30_000,
      minPurchase: 100_000,
    });
    const fallback = evaluateCartSummaryPricing({
      items,
      promotions: [promoA, promoB, promoCHighMin],
    });
    assert.equal(fallback.subtotal, 75_000); // 110k - 15k (PROMO_A) - 20k (PROMO_B)

    // 3. Explicit override targeting later-tier PROMO_C works in Checkout (THROW) mode with 0 diagnostics.
    const overrideC = evaluateCheckoutPricing({
      items,
      promotions: [promoA, promoB, promoC],
      overrides: { FLASH_A: "PROMO_C" },
    });
    assert.equal(overrideC.subtotal, 60_000);
    assert.equal(overrideC.overrideDiagnostics.length, 0);

    // 4. Non-existent promotion ID emits exactly ONE PROMOTION_NOT_FOUND diagnostic.
    const notFound = evaluateCartSummaryPricing({
      items,
      promotions: [promoA, promoB, promoC],
      overrides: { FLASH_A: "UNKNOWN_ID" },
    });
    assert.deepEqual(notFound.overrideDiagnostics, [
      {
        stackGroupId: "FLASH_A",
        promotionId: "UNKNOWN_ID",
        reason: "PROMOTION_NOT_FOUND",
      },
    ]);
    // Only PROMO_B (20k) applies -> 90k subtotal.
    assert.equal(notFound.subtotal, 90_000);

    // 5. Known promotion from another group emits PROMOTION_NOT_IN_STACK_GROUP
    //    without corrupting PROMO_B's own applied decision in FLASH_B.
    const wrongGroup = evaluateCartSummaryPricing({
      items,
      promotions: [promoA, promoB, promoC],
      overrides: { FLASH_A: "PROMO_B" },
    });
    assert.deepEqual(wrongGroup.overrideDiagnostics, [
      {
        stackGroupId: "FLASH_A",
        promotionId: "PROMO_B",
        reason: "PROMOTION_NOT_IN_STACK_GROUP",
      },
    ]);
    assert.equal(wrongGroup.subtotal, 90_000);
    const decB = wrongGroup.promotionDecisions.find(
      (d) => d.promotionId === "PROMO_B"
    );
    assert.equal(decB?.applied, true);
    assert.ok(!decB?.reasons.includes("OVERRIDE_INVALID"));
  });
});
