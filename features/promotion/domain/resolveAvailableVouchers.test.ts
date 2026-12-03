import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  computeAvailableQuota,
  deriveVoucherSection,
  mapIneligibleVoucher,
  resolveAvailableVoucher,
  resolveAvailableVouchers,
  resolveClosestRestrictionFailure,
  type ResolvableVoucherDecision,
  type ResolvableVoucherPromotion,
} from "./resolveAvailableVouchers";

const NOW = new Date("2026-11-25T12:00:00.000Z");

function makePromo(
  overrides: Partial<ResolvableVoucherPromotion> & { id: string }
): ResolvableVoucherPromotion {
  return {
    name: overrides.id,
    code: null,
    source: "VOUCHER",
    promoCategory: "PRICE_DISCOUNT",
    issuerType: "PLATFORM",
    issuerMerchantId: null,
    issuerMerchant: null,
    partner: null,
    type: "PERCENTAGE",
    value: 10,
    maxDiscount: 50_000,
    minPurchase: 100_000,
    minPurchaseType: "AMOUNT",
    usageLimit: 100,
    usedCount: 20,
    perUserLimit: 3,
    usages: [],
    redemptionType: "AUTO",
    endDate: new Date("2026-12-10T12:00:00.000Z"),
    ...overrides,
  };
}

function makeDecision(
  overrides: Partial<ResolvableVoucherDecision> & { promotionId: string }
): ResolvableVoucherDecision {
  return {
    stackGroupId: "DEFAULT:PLATFORM",
    eligible: true,
    winner: false,
    applied: false,
    reasons: ["ELIGIBLE"],
    ...overrides,
  };
}

describe("resolveAvailableVouchers", () => {
  it("groups and deduplicates sections in SHIPPING -> GOODGOODS -> MERCHANT:<id> order with store titles and SELLER_VOUCHER tags", () => {
    const promotions = [
      makePromo({
        id: "m1-a",
        issuerType: "MERCHANT",
        issuerMerchantId: "m1",
        issuerMerchant: { id: "m1", name: "Asus Official Store" },
      }),
      makePromo({
        id: "m1-b",
        issuerType: "MERCHANT",
        issuerMerchantId: "m1",
        issuerMerchant: { id: "m1", name: "Asus Official Store" },
      }),
      makePromo({
        id: "m2-a",
        issuerType: "MERCHANT",
        issuerMerchantId: "m2",
        issuerMerchant: { id: "m2", name: "Logitech Official Store" },
      }),
      makePromo({
        id: "plat-1",
        issuerType: "PLATFORM",
      }),
      makePromo({
        id: "partner-1",
        issuerType: "PARTNER",
        partner: { logoUrl: "/images/bca.png" },
      }),
      makePromo({
        id: "ship-1",
        promoCategory: "FREE_SHIPPING",
        issuerType: "PLATFORM",
        type: "PERCENTAGE",
        value: 100,
        maxDiscount: 20_000,
      }),
      makePromo({
        id: "flash-sale-ignored",
        source: "FLASH_SALE",
      }),
    ];

    const decisions = [
      makeDecision({
        promotionId: "m1-a",
        stackGroupId: "DEFAULT:MERCHANT",
        winner: true,
        applied: true,
        reasons: ["ELIGIBLE", "APPLIED"],
      }),
      makeDecision({
        promotionId: "m1-b",
        stackGroupId: "DEFAULT:MERCHANT",
        reasons: ["ELIGIBLE", "NOT_STACK_WINNER"],
      }),
      makeDecision({
        promotionId: "m2-a",
        stackGroupId: "DEFAULT:MERCHANT",
        reasons: ["ELIGIBLE", "NOT_STACK_WINNER"],
      }),
      makeDecision({
        promotionId: "plat-1",
        stackGroupId: "DEFAULT:PLATFORM",
        winner: true,
        applied: true,
        reasons: ["ELIGIBLE", "APPLIED"],
      }),
      makeDecision({
        promotionId: "partner-1",
        stackGroupId: "DEFAULT:PARTNER",
        winner: true,
        applied: true,
        reasons: ["ELIGIBLE", "APPLIED"],
      }),
      makeDecision({
        promotionId: "ship-1",
        stackGroupId: "SHIPPING:DEFAULT:PLATFORM",
        winner: true,
        applied: true,
        reasons: ["ELIGIBLE", "APPLIED"],
      }),
    ];

    const result = resolveAvailableVouchers({
      promotions,
      decisions,
      now: NOW,
    });

    assert.equal(result.unmapped.length, 0);
    assert.equal(result.hiddenCount, 0);
    assert.deepEqual(result.sections, [
      { code: "SHIPPING", title: "Free Shipping", tags: [] },
      { code: "GOODGOODS", title: "Voucher & Promos", tags: [] },
      {
        code: "MERCHANT:m1",
        title: "Asus Official Store",
        tags: ["SELLER_VOUCHER"],
      },
      {
        code: "MERCHANT:m2",
        title: "Logitech Official Store",
        tags: ["SELLER_VOUCHER"],
      },
    ]);

    assert.equal(result.vouchers.length, 6);
    const byId = new Map(result.vouchers.map((v) => [v.id, v]));
    assert.equal(byId.get("ship-1")?.sectionCode, "SHIPPING");
    assert.equal(byId.get("plat-1")?.sectionCode, "GOODGOODS");
    assert.equal(byId.get("partner-1")?.sectionCode, "GOODGOODS");
    assert.equal(byId.get("m1-a")?.sectionCode, "MERCHANT:m1");
    assert.equal(byId.get("m1-b")?.sectionCode, "MERCHANT:m1");
    assert.equal(byId.get("m2-a")?.sectionCode, "MERCHANT:m2");
  });

  it("picks the closest-matching item restriction failure rather than a coarser failure from an unrelated item", () => {
    const failureCode = resolveClosestRestrictionFailure([
      { itemId: "item-2", code: "MERCHANT_MISMATCH" },
      { itemId: "item-2", code: "CATEGORY_MISMATCH" },
      { itemId: "item-2", code: "VARIANT_MISMATCH" },
      { itemId: "item-1", code: "VARIANT_MISMATCH" },
    ]);

    assert.equal(failureCode, "VARIANT_MISMATCH");

    const errorInfo = mapIneligibleVoucher(
      makeDecision({
        promotionId: "p1",
        eligible: false,
        reasons: ["PRODUCT_RESTRICTION_MISMATCH"],
        restrictionFailures: [
          { itemId: "item-2", code: "MERCHANT_MISMATCH" },
          { itemId: "item-2", code: "VARIANT_MISMATCH" },
          { itemId: "item-1", code: "VARIANT_MISMATCH" },
        ],
      })
    );

    assert.equal(errorInfo?.code, "VARIANT_MISMATCH");
  });

  it("prioritizes actionable ineligibility reasons over OVERRIDE_INVALID and formats quantity shortfall as an integer", () => {
    const qtyPromo = makePromo({
      id: "qty-1",
      minPurchaseType: "QUANTITY",
      minPurchase: 3,
    });
    const qtyDecision = makeDecision({
      promotionId: "qty-1",
      eligible: false,
      reasons: ["MIN_PURCHASE_NOT_MET", "OVERRIDE_INVALID"],
      minimumPurchaseFailure: {
        type: "QUANTITY",
        isRequired: true,
        actual: 1,
        shortfall: 2,
      },
    });

    const resolution = resolveAvailableVoucher(
      qtyPromo,
      qtyDecision,
      new Set(),
      NOW
    );

    assert.equal(resolution.kind, "visible");
    assert.equal(resolution.voucher.status, "DISABLED");
    assert.equal(resolution.voucher.errorInfo?.code, "MIN_QUANTITY_NOT_MET");
    assert.equal(
      resolution.voucher.errorInfo?.message,
      "Add 2 more item(s) to use this voucher."
    );
  });

  it("surfaces QUOTA_EXHAUSTED for globally sold-out vouchers and hides PER_USER_LIMIT_REACHED vouchers", () => {
    const soldOutPromo = makePromo({
      id: "sold-out",
      redemptionType: "PROMO_CODE",
      code: "PAYDAY50",
      usageLimit: 50,
      usedCount: 50,
    });
    const personalExhaustedPromo = makePromo({
      id: "used-up",
      perUserLimit: 1,
      usages: [{ usedCount: 1 }],
    });

    const result = resolveAvailableVouchers({
      promotions: [soldOutPromo, personalExhaustedPromo],
      decisions: [
        makeDecision({
          promotionId: "sold-out",
          eligible: false,
          reasons: ["GLOBAL_USAGE_LIMIT_REACHED"],
        }),
        makeDecision({
          promotionId: "used-up",
          eligible: false,
          reasons: ["PER_USER_LIMIT_REACHED"],
        }),
      ],
      now: NOW,
    });

    assert.equal(result.hiddenCount, 1);
    assert.equal(result.vouchers.length, 1);
    assert.equal(result.vouchers[0].id, "sold-out");
    assert.equal(result.vouchers[0].status, "DISABLED");
    assert.equal(result.vouchers[0].availableQuota, 0);
    assert.equal(result.vouchers[0].errorInfo?.code, "QUOTA_EXHAUSTED");
    assert.equal(result.vouchers[0].errorInfo?.message, "Sold Out.");
  });

  it("keeps non-winning siblings ACTIVE when group winner had zero positive allocation", () => {
    const p1 = makePromo({ id: "p1" });
    const p2 = makePromo({ id: "p2" });

    const result = resolveAvailableVouchers({
      promotions: [p1, p2],
      decisions: [
        makeDecision({
          promotionId: "p1",
          stackGroupId: "DEFAULT:PLATFORM",
          eligible: true,
          winner: true,
          applied: false,
          reasons: ["ELIGIBLE", "NO_POSITIVE_ALLOCATION"],
        }),
        makeDecision({
          promotionId: "p2",
          stackGroupId: "DEFAULT:PLATFORM",
          eligible: true,
          winner: false,
          applied: false,
          reasons: ["ELIGIBLE", "NOT_STACK_WINNER"],
        }),
      ],
      now: NOW,
    });

    const byId = new Map(result.vouchers.map((v) => [v.id, v]));
    assert.equal(byId.get("p1")?.status, "DISABLED");
    assert.equal(byId.get("p1")?.errorInfo?.code, "ZERO_DISCOUNT_IMPACT");
    assert.equal(byId.get("p2")?.status, "ACTIVE");
    assert.equal(byId.get("p2")?.errorInfo, null);
  });

  it("computes availableQuota as min(personalRemaining, globalRemaining) and guards ENDING_SOON against already-expired dates", () => {
    assert.equal(
      computeAvailableQuota({
        usageLimit: 10,
        usedCount: 7,
        perUserLimit: 5,
        usages: [{ usedCount: 1 }],
      }),
      3
    );

    const expiredPromo = makePromo({
      id: "expired",
      endDate: new Date("2026-11-25T11:59:59.000Z"),
    });
    const endingSoonPromo = makePromo({
      id: "ending-soon",
      endDate: new Date("2026-11-26T12:00:00.000Z"),
      usageLimit: 100,
      usedCount: 95,
    });

    const res = resolveAvailableVouchers({
      promotions: [expiredPromo, endingSoonPromo],
      decisions: [
        makeDecision({ promotionId: "expired" }),
        makeDecision({ promotionId: "ending-soon" }),
      ],
      now: NOW,
    });

    const byId = new Map(res.vouchers.map((v) => [v.id, v]));
    assert.equal(byId.get("expired")?.badges.includes("ENDING_SOON"), false);
    assert.deepEqual(byId.get("ending-soon")?.badges, [
      "ENDING_SOON",
      "LOW_STOCK",
      "AUTO_APPLY",
    ]);
  });

  it("falls back to Store Voucher title only when issuerMerchant is null", () => {
    assert.deepEqual(
      deriveVoucherSection({
        promoCategory: "PRICE_DISCOUNT",
        issuerType: "MERCHANT",
        issuerMerchantId: "m-99",
        issuerMerchant: null,
      }),
      {
        code: "MERCHANT:m-99",
        title: "Store Voucher",
        tags: ["SELLER_VOUCHER"],
      }
    );
  });
});
