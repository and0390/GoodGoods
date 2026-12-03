import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DomainBusinessError,
  DomainError,
  DomainInputError,
} from "@/lib/domainError";
import { evaluatePromotionPolicy } from "@/features/promotion";
import { ShippingBusinessError, ShippingInputError } from "./errors";
import {
  buildEvaluatedShipments,
  evaluateShippingPromotions,
  matchPromotionToShipments,
} from "./evaluateShippingPromotions";
import { splitPromotionOverrides } from "./stackGroup";
import type {
  Shipment,
  ShippingItem,
  ShippingPromotion,
  ShippingPromotionPolicy,
} from "./types";

const policy: ShippingPromotionPolicy = {
  invalidOverrideBehavior: "DIAGNOSTIC",
  minimumSpendBasis: "AFTER_FLASH_SALE",
};

function promo(
  overrides: Partial<ShippingPromotion> & { id: string }
): ShippingPromotion {
  return {
    name: overrides.id,
    source: "VOUCHER",
    promoCategory: "FREE_SHIPPING",
    issuerType: "PLATFORM",
    requiresPaymentMethod: null,
    stackGroupId: null,
    type: "PERCENTAGE",
    value: 100,
    maxDiscount: null,
    minPurchaseType: "AMOUNT",
    minPurchase: 0,
    perUserLimit: null,
    usageLimit: null,
    usedCount: 0,
    usages: [],
    merchantId: null,
    categoryId: null,
    code: null,
    endDate: new Date("2026-12-31T23:59:59Z"),
    redemptionType: "AUTO",
    issuerMerchantId: null,
    issuerMerchant: null,
    issuerPartnerId: null,
    variants: [],
    partner: null,
    ...overrides,
  };
}

function item(
  overrides: Partial<ShippingItem> & { id: string; merchantId: string }
): ShippingItem {
  return {
    variantId: `variant-${overrides.id}`,
    categoryIds: ["cat-general"],
    quantity: 1,
    unitWeightGrams: 500,
    lineSubtotalAfterFlashSale: 100_000,
    lineFinalPrice: 100_000,
    ...overrides,
  };
}

function shipment(
  merchantId: string,
  baseShippingFee: number,
  items: ShippingItem[]
): Shipment {
  return {
    id: `shipment:${merchantId}`,
    merchantId,
    serviceCode: "REGULAR",
    baseShippingFee,
    totalWeightGrams: 500,
    chargeableWeightKg: 1,
    items,
  };
}

const single = (fee: number, items?: ShippingItem[]) => [
  shipment("A", fee, items ?? [item({ id: "i1", merchantId: "A" })]),
];

describe("discount calculation and capping", () => {
  it("50% capped at Rp15.000 on Rp20.000 shipping discounts Rp10.000, not Rp15.000", () => {
    const result = evaluateShippingPromotions({
      shipments: single(20_000),
      promotions: [promo({ id: "p", value: 50, maxDiscount: 15_000 })],
      policy,
    });

    assert.equal(result.shipments[0].shippingFee.shippingDiscount, 10_000);
    assert.equal(result.shipments[0].shippingFee.finalShippingFee, 10_000);
  });

  it("free shipping never exceeds the shipping fee", () => {
    const result = evaluateShippingPromotions({
      shipments: single(12_000),
      promotions: [promo({ id: "p", value: 100, maxDiscount: 20_000 })],
      policy,
    });

    assert.equal(result.totalShippingDiscount, 12_000);
    assert.equal(result.totalFinalShippingFee, 0);
    assert.equal(result.shipments[0].isFreeShipping, true);
  });

  it("a fixed voucher larger than the fee is clamped to the fee", () => {
    const result = evaluateShippingPromotions({
      shipments: single(10_000),
      promotions: [promo({ id: "p", type: "FIXED_AMOUNT", value: 15_000 })],
      policy,
    });

    assert.equal(result.totalShippingDiscount, 10_000);
    assert.equal(result.totalFinalShippingFee, 0);
  });

  it("a percentage above 100 is still clamped to the fee", () => {
    const result = evaluateShippingPromotions({
      shipments: single(10_000),
      promotions: [promo({ id: "p", value: 150 })],
      policy,
    });

    assert.equal(result.totalFinalShippingFee, 0);
  });

  it("returns zero totals when there are no shipments", () => {
    const result = evaluateShippingPromotions({
      shipments: [],
      promotions: [promo({ id: "p" })],
      policy,
    });

    assert.equal(result.totalFinalShippingFee, 0);
    assert.equal(result.shipments.length, 0);
  });

  it("ignores non-shipping promotions", () => {
    const result = evaluateShippingPromotions({
      shipments: single(10_000),
      promotions: [promo({ id: "p", promoCategory: "PRICE_DISCOUNT" })],
      policy,
    });

    assert.equal(result.totalShippingDiscount, 0);
    assert.equal(result.promotionDecisions.length, 0);
  });
});

describe("issuer and target are independent", () => {
  const twoSellers = () => [
    shipment("A", 10_000, [
      item({ id: "a1", merchantId: "A", categoryIds: ["beauty"] }),
    ]),
    shipment("B", 20_000, [
      item({ id: "b1", merchantId: "B", categoryIds: ["electronics"] }),
    ]),
  ];

  it("a voucher issued by merchant A targeting Electronics applies to merchant B's shipment only", () => {
    const result = evaluateShippingPromotions({
      shipments: twoSellers(),
      promotions: [
        promo({ id: "p", issuerType: "MERCHANT", categoryId: "electronics" }),
      ],
      policy,
    });

    const [a, b] = result.shipments;
    assert.equal(a.shippingFee.shippingDiscount, 0);
    assert.equal(b.shippingFee.shippingDiscount, 20_000);
  });

  it("a merchant-issued voucher with no target restriction can match every seller", () => {
    const result = evaluateShippingPromotions({
      shipments: twoSellers(),
      promotions: [promo({ id: "p", issuerType: "MERCHANT" })],
      policy,
    });

    assert.equal(result.totalFinalShippingFee, 0);
  });

  it("the target merchant, not the issuer, restricts the shipment", () => {
    const result = evaluateShippingPromotions({
      shipments: twoSellers(),
      promotions: [promo({ id: "p", issuerType: "PLATFORM", merchantId: "A" })],
      policy,
    });

    const [a, b] = result.shipments;
    assert.equal(a.shippingFee.shippingDiscount, 10_000);
    assert.equal(b.shippingFee.shippingDiscount, 0);
  });

  it("merchant AND category targets must both match", () => {
    const result = evaluateShippingPromotions({
      shipments: twoSellers(),
      promotions: [promo({ id: "p", merchantId: "A", categoryId: "electronics" })],
      policy,
    });

    assert.equal(result.totalShippingDiscount, 0);
    const decision = result.promotionDecisions[0];
    assert.ok(decision.reasons.includes("PRODUCT_RESTRICTION_MISMATCH"));
  });

  it("a variant target only matches that variant", () => {
    const result = evaluateShippingPromotions({
      shipments: twoSellers(),
      promotions: [
        promo({ id: "p", variants: [{ productVariant: { id: "variant-b1" } }] }),
      ],
      policy,
    });

    assert.equal(result.shipments[0].shippingFee.shippingDiscount, 0);
    assert.equal(result.shipments[1].shippingFee.shippingDiscount, 20_000);
  });
});

describe("multi-seller allocation", () => {
  it("splits one capped platform voucher across shipments by fee, summing exactly", () => {
    const result = evaluateShippingPromotions({
      shipments: [
        shipment("A", 10_000, [item({ id: "a1", merchantId: "A" })]),
        shipment("B", 20_000, [item({ id: "b1", merchantId: "B" })]),
      ],
      promotions: [promo({ id: "p", value: 100, maxDiscount: 15_000 })],
      policy,
    });

    assert.equal(result.shipments[0].shippingFee.shippingDiscount, 5_000);
    assert.equal(result.shipments[1].shippingFee.shippingDiscount, 10_000);
    assert.equal(result.totalShippingDiscount, 15_000);
  });

  it("distributes remainders deterministically so the total never drifts", () => {
    const result = evaluateShippingPromotions({
      shipments: [
        shipment("A", 10_000, [item({ id: "a1", merchantId: "A" })]),
        shipment("B", 10_000, [item({ id: "b1", merchantId: "B" })]),
        shipment("C", 10_000, [item({ id: "c1", merchantId: "C" })]),
      ],
      promotions: [promo({ id: "p", type: "FIXED_AMOUNT", value: 10_000 })],
      policy,
    });

    assert.equal(result.totalShippingDiscount, 10_000);
  });

  it("is deterministic for identical input", () => {
    const run = () =>
      evaluateShippingPromotions({
        shipments: [
          shipment("A", 11_000, [item({ id: "a1", merchantId: "A" })]),
          shipment("B", 17_000, [item({ id: "b1", merchantId: "B" })]),
        ],
        promotions: [promo({ id: "p", value: 70, maxDiscount: 15_000 })],
        policy,
      });

    assert.deepEqual(run(), run());
  });
});

describe("minimum purchase", () => {
  it("is measured over matching items across sellers", () => {
    const result = evaluateShippingPromotions({
      shipments: [
        shipment("A", 10_000, [
          item({
            id: "a1",
            merchantId: "A",
            categoryIds: ["electronics"],
            lineSubtotalAfterFlashSale: 60_000,
          }),
        ]),
        shipment("B", 10_000, [
          item({
            id: "b1",
            merchantId: "B",
            categoryIds: ["electronics"],
            lineSubtotalAfterFlashSale: 60_000,
          }),
        ]),
      ],
      promotions: [
        promo({ id: "p", categoryId: "electronics", minPurchase: 100_000 }),
      ],
      policy,
    });

    assert.equal(result.totalFinalShippingFee, 0);
  });

  it("does not count items outside the target", () => {
    const result = evaluateShippingPromotions({
      shipments: [
        shipment("A", 10_000, [
          item({
            id: "a1",
            merchantId: "A",
            categoryIds: ["electronics"],
            lineSubtotalAfterFlashSale: 60_000,
          }),
          item({
            id: "a2",
            merchantId: "A",
            categoryIds: ["beauty"],
            lineSubtotalAfterFlashSale: 90_000,
          }),
        ]),
      ],
      promotions: [
        promo({ id: "p", categoryId: "electronics", minPurchase: 100_000 }),
      ],
      policy,
    });

    const decision = result.promotionDecisions[0];
    assert.equal(result.totalShippingDiscount, 0);
    assert.ok(decision.reasons.includes("MIN_PURCHASE_NOT_MET"));
    assert.equal(decision.minimumPurchaseFailure?.shortfall, 40_000);
  });

  it("quantity minimum compares quantity, not price", () => {
    const quantityPromo = promo({
      id: "p",
      minPurchaseType: "QUANTITY",
      minPurchase: 2,
    });

    const notMet = evaluateShippingPromotions({
      shipments: single(10_000, [
        item({ id: "i1", merchantId: "A", quantity: 1, lineSubtotalAfterFlashSale: 500_000 }),
      ]),
      promotions: [quantityPromo],
      policy,
    });
    assert.equal(notMet.totalShippingDiscount, 0);
    assert.equal(notMet.promotionDecisions[0].minimumPurchaseFailure?.shortfall, 1);

    const met = evaluateShippingPromotions({
      shipments: single(10_000, [
        item({ id: "i1", merchantId: "A", quantity: 2, lineSubtotalAfterFlashSale: 1_000 }),
      ]),
      promotions: [quantityPromo],
      policy,
    });
    assert.equal(met.totalFinalShippingFee, 0);
  });

  it("uses the post-flash-sale amount by default so a product voucher cannot revoke free shipping", () => {
    const shipments = single(10_000, [
      item({
        id: "i1",
        merchantId: "A",
        lineSubtotalAfterFlashSale: 50_000,
        lineFinalPrice: 35_000,
      }),
    ]);
    const promotions = [promo({ id: "p", minPurchase: 40_000 })];

    const byFlashSale = evaluateShippingPromotions({
      shipments,
      promotions,
      policy,
    });
    const byFinalPrice = evaluateShippingPromotions({
      shipments,
      promotions,
      policy: { ...policy, minimumSpendBasis: "AFTER_PRODUCT_VOUCHERS" },
    });

    assert.equal(byFlashSale.totalShippingDiscount, 10_000);
    assert.equal(byFinalPrice.totalShippingDiscount, 0);
  });
});

describe("stacking across tiers and groups", () => {
  it("a later tier discounts only the fee left by an earlier tier", () => {
    const result = evaluateShippingPromotions({
      shipments: single(18_000),
      promotions: [
        promo({
          id: "seller",
          issuerType: "MERCHANT",
          type: "FIXED_AMOUNT",
          value: 5_000,
        }),
        promo({ id: "platform", value: 100, maxDiscount: 15_000 }),
      ],
      policy,
    });

    const [shipmentResult] = result.shipments;
    const byId = Object.fromEntries(
      shipmentResult.appliedPromotions.map((p) => [p.id, p.discountAmount])
    );

    assert.equal(byId.seller, 5_000);
    assert.equal(byId.platform, 13_000);
    assert.equal(shipmentResult.shippingFee.finalShippingFee, 0);
  });

  it("within one group only the best voucher wins, ties break by id", () => {
    const result = evaluateShippingPromotions({
      shipments: single(20_000),
      promotions: [
        promo({ id: "b", value: 50 }),
        promo({ id: "a", value: 50 }),
        promo({ id: "small", value: 10 }),
      ],
      policy,
    });

    const decisions = Object.fromEntries(
      result.promotionDecisions.map((d) => [d.promotionId, d])
    );
    assert.equal(decisions.a.winner, true);
    assert.ok(decisions.b.reasons.includes("NOT_STACK_WINNER"));
    assert.ok(decisions.small.reasons.includes("NOT_STACK_WINNER"));
    assert.equal(result.totalShippingDiscount, 10_000);
  });

  it("two winners in the same tier never discount more than the fee", () => {
    const result = evaluateShippingPromotions({
      shipments: single(10_000),
      promotions: [
        promo({ id: "x", stackGroupId: "g1", type: "FIXED_AMOUNT", value: 8_000 }),
        promo({ id: "y", stackGroupId: "g2", type: "FIXED_AMOUNT", value: 8_000 }),
      ],
      policy,
    });

    assert.equal(result.totalShippingDiscount, 10_000);
    assert.equal(result.totalFinalShippingFee, 0);
    const applied = result.shipments[0].appliedPromotions.map((p) => p.discountAmount);
    assert.deepEqual(applied.sort(), [5_000, 5_000]);
  });

  it("a fully discounted fee leaves later tiers with no positive allocation", () => {
    const result = evaluateShippingPromotions({
      shipments: single(10_000),
      promotions: [
        promo({ id: "seller", issuerType: "MERCHANT" }),
        promo({ id: "platform" }),
      ],
      policy,
    });

    const platform = result.promotionDecisions.find((d) => d.promotionId === "platform")!;
    assert.equal(platform.applied, false);
    assert.ok(platform.reasons.includes("NO_POSITIVE_ALLOCATION"));
  });
});

describe("eligibility policy", () => {
  it("rejects payment-bound vouchers without a matching payment method", () => {
    const bound = promo({ id: "p", requiresPaymentMethod: "BCA", issuerType: "PARTNER" });

    const without = evaluateShippingPromotions({
      shipments: single(10_000),
      promotions: [bound],
      policy,
    });
    assert.equal(without.totalShippingDiscount, 0);
    assert.ok(without.promotionDecisions[0].reasons.includes("PAYMENT_METHOD_MISMATCH"));

    const withMethod = evaluateShippingPromotions({
      shipments: single(10_000),
      promotions: [bound],
      policy: { ...policy, paymentMethod: "BCA" },
    });
    assert.equal(withMethod.totalFinalShippingFee, 0);
  });

  it("rejects a voucher whose per-user limit is reached", () => {
    const result = evaluateShippingPromotions({
      shipments: single(10_000),
      promotions: [promo({ id: "p", perUserLimit: 2, usages: [{ usedCount: 2 }] })],
      policy,
    });

    const decision = result.promotionDecisions[0];
    assert.equal(result.totalShippingDiscount, 0);
    assert.ok(decision.reasons.includes("PER_USER_LIMIT_REACHED"));
    assert.deepEqual(decision.usageLimitFailure, { limit: 2, used: 2 });
  });

  it("allows a voucher below its per-user limit", () => {
    const result = evaluateShippingPromotions({
      shipments: single(10_000),
      promotions: [promo({ id: "p", perUserLimit: 2, usages: [{ usedCount: 1 }] })],
      policy,
    });

    assert.equal(result.totalFinalShippingFee, 0);
  });
});

describe("overrides", () => {
  const promotions = [
    promo({ id: "a", value: 50 }),
    promo({ id: "b", value: 100, maxDiscount: 4_000 }),
  ];
  const group = "SHIPPING:DEFAULT:PLATFORM";

  it("honours an explicit selection over the automatic best", () => {
    const result = evaluateShippingPromotions({
      shipments: single(20_000),
      promotions,
      overrides: { [group]: "b" },
      policy,
    });

    assert.equal(result.totalShippingDiscount, 4_000);
    const b = result.promotionDecisions.find((d) => d.promotionId === "b")!;
    assert.equal(b.overrideApplied, true);
  });

  it("null opts the group out", () => {
    const result = evaluateShippingPromotions({
      shipments: single(20_000),
      promotions,
      overrides: { [group]: null },
      policy,
    });

    assert.equal(result.totalShippingDiscount, 0);
  });

  it("an ineligible selection yields a diagnostic in cart mode and throws in checkout mode", () => {
    const ineligible = [promo({ id: "a", minPurchase: 999_999 })];

    const cart = evaluateShippingPromotions({
      shipments: single(20_000),
      promotions: ineligible,
      overrides: { [group]: "a" },
      policy,
    });
    assert.equal(cart.totalShippingDiscount, 0);
    assert.equal(cart.overrideDiagnostics[0].reason, "PROMOTION_NOT_ELIGIBLE");

    assert.throws(
      () =>
        evaluateShippingPromotions({
          shipments: single(20_000),
          promotions: ineligible,
          overrides: { [group]: "a" },
          policy: { ...policy, invalidOverrideBehavior: "THROW" },
        }),
      (err: unknown) =>
        err instanceof ShippingBusinessError &&
        err instanceof DomainBusinessError &&
        err instanceof DomainError &&
        err.category === "BUSINESS" &&
        err.code === "PROMOTION_UNAVAILABLE"
    );
  });

  it("an unknown group is a diagnostic in cart mode and throws in checkout mode", () => {
    const cart = evaluateShippingPromotions({
      shipments: single(20_000),
      promotions,
      overrides: { "SHIPPING:nope": "a" },
      policy,
    });
    assert.equal(cart.overrideDiagnostics[0].reason, "UNKNOWN_STACK_GROUP");

    assert.throws(
      () =>
        evaluateShippingPromotions({
          shipments: single(20_000),
          promotions,
          overrides: { "SHIPPING:nope": "a" },
          policy: { ...policy, invalidOverrideBehavior: "THROW" },
        }),
      ShippingBusinessError
    );
  });

  it("product and shipping overrides are split by prefix", () => {
    const { product, shipping } = splitPromotionOverrides({
      "DEFAULT:PLATFORM": "p1",
      "SHIPPING:DEFAULT:PLATFORM": "s1",
      "SHIPPING:custom": null,
    });

    assert.deepEqual({ ...product }, { "DEFAULT:PLATFORM": "p1" });
    assert.deepEqual(
      { ...shipping },
      { "SHIPPING:DEFAULT:PLATFORM": "s1", "SHIPPING:custom": null }
    );
  });
});

describe("input validation", () => {
  it("rejects duplicate shipment ids and negative fees", () => {
    const dup = [shipment("A", 1_000, []), shipment("A", 1_000, [])];
    assert.throws(
      () => evaluateShippingPromotions({ shipments: dup, promotions: [], policy }),
      (err: unknown) =>
        err instanceof ShippingInputError &&
        err instanceof DomainInputError &&
        err.category === "INPUT" &&
        err.code === "DUPLICATE_SHIPMENT_ID"
    );

    assert.throws(
      () =>
        evaluateShippingPromotions({
          shipments: [shipment("A", -1, [])],
          promotions: [],
          policy,
        }),
      (err: unknown) =>
        err instanceof ShippingInputError &&
        err instanceof DomainInputError &&
        err.code === "INVALID_SHIPPING_FEE"
    );
  });
});

describe("modular shipping promotion helpers", () => {
  it("evaluateShippingPromotionPolicy checks payment method and unrestricted rules in isolation", () => {
    const unrestricted = {
      merchantId: null,
      categoryId: null,
      variants: [],
      requiresPaymentMethod: null,
    };
    const restricted = {
      merchantId: "A",
      categoryId: null,
      variants: [],
      requiresPaymentMethod: null,
    };

    assert.deepEqual(
      evaluatePromotionPolicy(unrestricted, { paymentMethod: null }),
      { isAllowed: true }
    );
    assert.deepEqual(
      evaluatePromotionPolicy(unrestricted, {
        allowUnrestrictedPromotions: false,
        paymentMethod: null,
      }),
      { isAllowed: false, reason: "UNRESTRICTED_PROMOTION_NOT_ALLOWED" }
    );
    assert.deepEqual(
      evaluatePromotionPolicy(restricted, {
        allowUnrestrictedPromotions: false,
        paymentMethod: null,
      }),
      { isAllowed: true }
    );
    assert.deepEqual(
      evaluatePromotionPolicy(
        { ...unrestricted, requiresPaymentMethod: "VA_BCA" },
        { paymentMethod: "VA_BCA" }
      ),
      { isAllowed: true }
    );
    assert.deepEqual(
      evaluatePromotionPolicy(
        { ...unrestricted, requiresPaymentMethod: "VA_BCA" },
        { paymentMethod: "QRIS" }
      ),
      { isAllowed: false, reason: "PAYMENT_METHOD_MISMATCH" }
    );
  });

  it("records UNRESTRICTED_PROMOTION_NOT_ALLOWED in decision.reasons when disallowed by policy", () => {
    const res = evaluateShippingPromotions({
      shipments: single(20_000),
      promotions: [
        promo({ id: "global-free", value: 100 }),
        promo({ id: "merchant-free", merchantId: "A", value: 50 }),
      ],
      policy: { ...policy, allowUnrestrictedPromotions: false },
    });

    const globalDecision = res.promotionDecisions.find(
      (d) => d.promotionId === "global-free"
    );
    assert.deepEqual(globalDecision?.reasons, [
      "POLICY_REJECTED",
      "UNRESTRICTED_PROMOTION_NOT_ALLOWED",
    ]);
    assert.equal(res.totalShippingDiscount, 10_000);
  });

  it("cross-tier custom stack groups enforce global mutual exclusivity and allow later-tier overrides", () => {
    const promoA = promo({
      id: "PROMO_A",
      issuerType: "MERCHANT",
      stackGroupId: "FLASH_A",
      type: "FIXED_AMOUNT",
      value: 5_000,
    });
    const promoB = promo({
      id: "PROMO_B",
      issuerType: "PARTNER",
      stackGroupId: "FLASH_B",
      type: "FIXED_AMOUNT",
      value: 4_000,
    });
    const promoC = promo({
      id: "PROMO_C",
      issuerType: "PLATFORM",
      stackGroupId: "FLASH_A",
      type: "FIXED_AMOUNT",
      value: 10_000,
    });

    // 1. Automatic resolution: PROMO_C (10k) beats PROMO_A (5k) in FLASH_A,
    //    and PROMO_B (4k, FLASH_B) stacks with PROMO_C -> total 14k (not 19k).
    const auto = evaluateShippingPromotions({
      shipments: single(20_000),
      promotions: [promoA, promoB, promoC],
      policy,
    });
    assert.equal(auto.totalShippingDiscount, 14_000);
    const autoA = auto.promotionDecisions.find((d) => d.promotionId === "PROMO_A");
    const autoC = auto.promotionDecisions.find((d) => d.promotionId === "PROMO_C");
    assert.equal(autoA?.winner, false);
    assert.ok(autoA?.reasons.includes("NOT_STACK_WINNER"));
    assert.equal(autoC?.winner, true);
    assert.equal(autoC?.appliedDiscountAmount, 10_000);

    // 2. Explicit override targeting later-tier PROMO_C works in THROW mode with 0 diagnostics.
    const overrideC = evaluateShippingPromotions({
      shipments: single(20_000),
      promotions: [promoA, promoB, promoC],
      overrides: { "SHIPPING:FLASH_A": "PROMO_C" },
      policy: { ...policy, invalidOverrideBehavior: "THROW" },
    });
    assert.equal(overrideC.totalShippingDiscount, 14_000);
    assert.equal(overrideC.overrideDiagnostics.length, 0);
    const overC = overrideC.promotionDecisions.find(
      (d) => d.promotionId === "PROMO_C"
    );
    assert.equal(overC?.overrideApplied, true);
    assert.ok(!overC?.reasons.includes("OVERRIDE_INVALID"));

    // 3. Explicit override targeting earlier-tier PROMO_A blocks PROMO_C.
    const overrideA = evaluateShippingPromotions({
      shipments: single(20_000),
      promotions: [promoA, promoB, promoC],
      overrides: { "SHIPPING:FLASH_A": "PROMO_A" },
      policy: { ...policy, invalidOverrideBehavior: "THROW" },
    });
    assert.equal(overrideA.totalShippingDiscount, 9_000);

    // 4. Non-existent promotion ID emits exactly ONE PROMOTION_NOT_FOUND diagnostic.
    const notFound = evaluateShippingPromotions({
      shipments: single(20_000),
      promotions: [promoA, promoB, promoC],
      overrides: { "SHIPPING:FLASH_A": "NON_EXISTENT" },
      policy,
    });
    assert.deepEqual(notFound.overrideDiagnostics, [
      {
        stackGroupId: "SHIPPING:FLASH_A",
        promotionId: "NON_EXISTENT",
        reason: "PROMOTION_NOT_FOUND",
      },
    ]);
    // Only PROMO_B (4k) applies; neither PROMO_A nor PROMO_C wins FLASH_A.
    assert.equal(notFound.totalShippingDiscount, 4_000);

    // 5. Known promotion from another group emits PROMOTION_NOT_IN_STACK_GROUP
    //    without corrupting PROMO_B's own applied decision in FLASH_B.
    const wrongGroup = evaluateShippingPromotions({
      shipments: single(20_000),
      promotions: [promoA, promoB, promoC],
      overrides: { "SHIPPING:FLASH_A": "PROMO_B" },
      policy,
    });
    assert.deepEqual(wrongGroup.overrideDiagnostics, [
      {
        stackGroupId: "SHIPPING:FLASH_A",
        promotionId: "PROMO_B",
        reason: "PROMOTION_NOT_IN_STACK_GROUP",
      },
    ]);
    assert.equal(wrongGroup.totalShippingDiscount, 4_000);
    const decB = wrongGroup.promotionDecisions.find(
      (d) => d.promotionId === "PROMO_B"
    );
    assert.equal(decB?.applied, true);
    assert.ok(!decB?.reasons.includes("OVERRIDE_INVALID"));
  });

  it("matchPromotionToShipments matches shipments with at least one qualifying item and collects failures", () => {
    const voucher = promo({ id: "elec", categoryId: "electronics" });
    const s1 = shipment("A", 10_000, [
      item({ id: "a1", merchantId: "A", categoryIds: ["fashion"] }),
      item({ id: "a2", merchantId: "A", categoryIds: ["electronics"] }),
    ]);
    const s2 = shipment("B", 15_000, [
      item({ id: "b1", merchantId: "B", categoryIds: ["fashion"] }),
    ]);

    const result = matchPromotionToShipments(voucher, [s1, s2]);
    assert.equal(result.matches.length, 1);
    assert.equal(result.matches[0].shipment.id, "shipment:A");
    assert.deepEqual(
      result.matches[0].matchingItems.map((i) => i.id),
      ["a2"]
    );
    assert.deepEqual(result.failures, [
      { itemId: "a1", code: "CATEGORY_MISMATCH" },
      { itemId: "b1", code: "CATEGORY_MISMATCH" },
    ]);
  });

  it("buildEvaluatedShipments computes discount percent and isFreeShipping accurately", () => {
    const sZero = shipment("Z", 0, [item({ id: "z1", merchantId: "Z" })]);
    const sFree = shipment("F", 20_000, [item({ id: "f1", merchantId: "F" })]);
    const sPartial = shipment("P", 20_000, [
      item({ id: "p1", merchantId: "P" }),
    ]);

    const evaluated = buildEvaluatedShipments(
      [sZero, sFree, sPartial],
      new Map([
        [sZero.id, 0],
        [sFree.id, 0],
        [sPartial.id, 15_000],
      ]),
      new Map()
    );

    assert.equal(evaluated[0].isFreeShipping, false);
    assert.equal(evaluated[0].shippingFee.discountPercent, 0);

    assert.equal(evaluated[1].isFreeShipping, true);
    assert.equal(evaluated[1].hasShippingDiscount, true);
    assert.equal(evaluated[1].shippingFee.discountPercent, 100);

    assert.equal(evaluated[2].isFreeShipping, false);
    assert.equal(evaluated[2].hasShippingDiscount, true);
    assert.equal(evaluated[2].shippingFee.shippingDiscount, 5_000);
    assert.equal(evaluated[2].shippingFee.discountPercent, 25);
  });
});
