import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { ProductPromotion, PromotionDecision } from "@/features/promotion";
import {
  ShippingInvariantError,
  type ShippingPromotion,
  type ShippingPromotionDecision,
} from "@/features/shipping";
import {
  normalizeFullCartItems,
  normalizeSnapshotCartItems,
  type RawFullCartItem,
  type RawSnapshotCartItem,
} from "./normalizeCartItems";
import {
  buildPricedCartItems,
  buildProductCatalog,
  toCartShipping,
} from "./projectCartCatalogAndItems";
import {
  buildMerchantCartGroups,
  buildShippingVoucherProgress,
  type GroupableMerchantItem,
} from "./projectCartVoucherInsights";
import { toPromotionPricingItems, toShippingItems } from "./toEngineInputs";

function makeProductPromo(
  overrides: Partial<ProductPromotion> & { id: string }
): ProductPromotion {
  return {
    name: overrides.id,
    code: null,
    source: "VOUCHER",
    promoCategory: "PRICE_DISCOUNT",
    issuerType: "MERCHANT",
    issuerMerchantId: "m1",
    issuerMerchant: { id: "m1", name: "Store One" },
    issuerPartnerId: null,
    partner: null,
    requiresPaymentMethod: null,
    stackGroupId: null,
    type: "FIXED_AMOUNT",
    value: 20_000,
    maxDiscount: null,
    minPurchaseType: "AMOUNT",
    minPurchase: 0,
    perUserLimit: null,
    usageLimit: null,
    usedCount: 0,
    usages: [],
    merchantId: "m1",
    categoryId: null,
    variants: [],
    redemptionType: "AUTO",
    endDate: new Date("2026-12-31T23:59:59.000Z"),
    ...overrides,
  };
}

function makeShippingPromo(
  overrides: Partial<ShippingPromotion> & { id: string }
): ShippingPromotion {
  return {
    name: overrides.id,
    code: null,
    source: "VOUCHER",
    promoCategory: "FREE_SHIPPING",
    issuerType: "PLATFORM",
    issuerMerchantId: null,
    issuerMerchant: null,
    issuerPartnerId: null,
    partner: null,
    requiresPaymentMethod: null,
    stackGroupId: null,
    type: "PERCENTAGE",
    value: 100,
    maxDiscount: null,
    minPurchaseType: "AMOUNT",
    minPurchase: 100_000,
    perUserLimit: null,
    usageLimit: null,
    usedCount: 0,
    usages: [],
    merchantId: null,
    categoryId: null,
    variants: [],
    redemptionType: "AUTO",
    endDate: new Date("2026-12-31T23:59:59.000Z"),
    ...overrides,
  };
}

describe("normalizeCartItems & toEngineInputs", () => {
  it("normalizes snapshot and full cart rows and maps them into promotion and shipping engine inputs", () => {
    const snapshotRow: RawSnapshotCartItem = {
      id: "ci-1",
      quantity: 2,
      selected: true,
      variant: {
        id: "v-1",
        price: 75_000,
        weight: 350,
        stock: 8,
        product: {
          id: "p-1",
          name: "USB-C Hub",
          merchantId: "m-1",
          category: {
            id: "cat-leaf",
            parent: {
              id: "cat-parent",
              parent: { id: "cat-root", parent: null },
            },
          },
          merchant: { status: "ACTIVE", ordersPausedUntil: null },
        },
      },
    };

    const fullRow: RawFullCartItem = {
      ...snapshotRow,
      variant: {
        ...snapshotRow.variant,
        sku: "HUB-01",
        product: {
          ...snapshotRow.variant.product,
          slug: "usb-c-hub",
          imageUrls: ["/img/hub.png"],
          isFavoritedByUser: true,
          merchant: {
            ...snapshotRow.variant.product.merchant,
            id: "m-1",
            slug: "tech-store",
            name: "Tech Store",
            logoUrl: "/img/logo.png",
            type: "OFFICIAL",
          },
        },
      },
    };

    const [coreItem] = normalizeSnapshotCartItems([snapshotRow]);
    const [fullItem] = normalizeFullCartItems([fullRow]);

    assert.deepEqual(coreItem.product.categoryIds, [
      "cat-leaf",
      "cat-parent",
      "cat-root",
    ]);
    assert.equal(coreItem.variant.unitPrice, 75_000);
    assert.equal(fullItem.variant.sku, "HUB-01");
    assert.equal(fullItem.merchant.name, "Tech Store");

    const pricingFromCore = toPromotionPricingItems([coreItem]);
    const pricingFromFull = toPromotionPricingItems([fullItem]);
    assert.deepEqual(pricingFromCore, pricingFromFull);
    assert.deepEqual(pricingFromCore[0], {
      id: "ci-1",
      variantId: "v-1",
      merchantId: "m-1",
      categoryIds: ["cat-leaf", "cat-parent", "cat-root"],
      quantity: 2,
      selected: true,
      unitPrice: 75_000,
    });

    const shippingItems = toShippingItems(
      [coreItem],
      [
        {
          id: "ci-1",
          quantity: 2,
          linePrice: {
            lineOriginalPrice: 150_000,
            lineProductDiscount: 10_000,
            lineFinalPrice: 125_000,
          },
        },
      ]
    );

    assert.deepEqual(shippingItems[0], {
      id: "ci-1",
      variantId: "v-1",
      merchantId: "m-1",
      categoryIds: ["cat-leaf", "cat-parent", "cat-root"],
      quantity: 2,
      unitWeightGrams: 350,
      lineSubtotalAfterFlashSale: 140_000,
      lineFinalPrice: 125_000,
    });

    assert.throws(
      () =>
        toShippingItems([], [
          {
            id: "missing-id",
            quantity: 1,
            linePrice: {
              lineOriginalPrice: 10_000,
              lineProductDiscount: 0,
              lineFinalPrice: 10_000,
            },
          },
        ]),
      (err) =>
        err instanceof ShippingInvariantError &&
        err.code === "UNMATCHED_PRICED_CART_LINE"
    );
  });
});

describe("projectCartCatalogAndItems", () => {
  it("projects product catalog, priced cart items, and shipping view models cleanly", () => {
    const catalog = buildProductCatalog(
      [
        {
          id: "p1",
          name: "Cable",
          merchantId: "m1",
          category: { id: "c1", parent: null },
          options: [],
          variants: [
            {
              id: "v1",
              sku: "CBL-1",
              price: 50_000,
              stock: 5,
              optionValues: [{ optionValueId: "ov1" }],
            },
          ],
        },
      ],
      []
    );

    assert.equal(catalog.p1.variantOptions[0].price.finalPrice, 50_000);

    const items = buildPricedCartItems({
      items: [
        {
          id: "ci-1",
          quantity: 3,
          selected: false,
          availability: { state: "OK", isLowStock: false },
          variant: {
            id: "v1",
            sku: "CBL-1",
            unitPrice: 50_000,
            weight: 100,
            stock: 10,
          },
          product: {
            id: "p1",
            slug: "cable",
            name: "Cable",
            imageUrls: ["/img/cable.png"],
            categoryIds: ["c1"],
            isFavoritedByUser: false,
          },
          merchant: {
            id: "m1",
            slug: "m1",
            name: "Merchant 1",
            logoUrl: null,
            type: "REGULAR",
            status: "ACTIVE",
            ordersPausedUntil: null,
          },
        },
      ],
      evaluatedItemsById: new Map(),
      productPromos: [],
      freeShippingItemIds: new Set(["ci-1"]),
    });

    assert.equal(items[0].selectedVariant.hasFreeShipping, true);
    assert.equal(
      items[0].selectedVariant.promotionBreakdown.detailList[0].amountLabel,
      "Rp150.000"
    );

    const shipping = toCartShipping({
      destination: {
        isEstimated: true,
        province: "DKI Jakarta",
        city: "Jakarta Pusat",
        shippingAreaCode: "JKT",
        latitude: null,
        longitude: null,
      },
      shipments: [
        {
          shipmentId: "s1",
          merchantId: "m1",
          serviceCode: "REGULAR",
          itemIds: ["ci-1"],
          totalWeightGrams: 300,
          chargeableWeightKg: 1,
          shippingFee: {
            originalShippingFee: 15_000,
            shippingDiscount: 15_000,
            finalShippingFee: 0,
            discountPercent: 100,
          },
          appliedPromotions: [
            {
              id: "ship-1",
              name: "Free Ship",
              issuerType: "PLATFORM",
              tier: "PLATFORM",
              discountAmount: 15_000,
            },
          ],
          hasShippingDiscount: true,
          isFreeShipping: true,
        },
      ],
    });

    assert.equal(shipping.isEstimated, true);
    assert.equal(shipping.shipments[0].finalShippingFee, 0);
  });
});

describe("projectCartVoucherInsights", () => {
  it("computes uncapped percentage shipping savings against quoted fee and ignores QUANTITY thresholds in SHORTFALL", () => {
    const uncappedFreeShip = makeShippingPromo({
      id: "ship-100",
      type: "PERCENTAGE",
      value: 100,
      maxDiscount: null,
      minPurchaseType: "AMOUNT",
      minPurchase: 100_000,
    });
    const qtyFreeShip = makeShippingPromo({
      id: "ship-qty",
      minPurchaseType: "QUANTITY",
      minPurchase: 3,
    });

    const decisions: ShippingPromotionDecision[] = [
      {
        promotionId: "ship-100",
        tier: "PLATFORM",
        stackGroupId: "SHIPPING:DEFAULT:PLATFORM",
        eligible: false,
        winner: false,
        applied: false,
        overrideApplied: false,
        requestedDiscountAmount: 0,
        appliedDiscountAmount: 0,
        reasons: ["MIN_PURCHASE_NOT_MET"],
        minimumPurchaseFailure: {
          type: "AMOUNT",
          isRequired: true,
          actual: 60_000,
          shortfall: 40_000,
        },
      },
      {
        promotionId: "ship-qty",
        tier: "PLATFORM",
        stackGroupId: "SHIPPING:DEFAULT:PLATFORM",
        eligible: false,
        winner: false,
        applied: false,
        overrideApplied: false,
        requestedDiscountAmount: 0,
        appliedDiscountAmount: 0,
        reasons: ["MIN_PURCHASE_NOT_MET"],
        minimumPurchaseFailure: {
          type: "QUANTITY",
          isRequired: true,
          actual: 1,
          shortfall: 2,
        },
      },
    ];

    const progress = buildShippingVoucherProgress({
      shippingPromos: [uncappedFreeShip, qtyFreeShip],
      shippingDecisions: decisions,
      selectedItemCount: 1,
      totalOriginalShippingFee: 22_000,
      appliedShippingDiscount: 0,
    });

    assert.deepEqual(progress, {
      state: "SHORTFALL",
      minSpend: 100_000,
      shortfall: 40_000,
      potentialSaving: 22_000,
    });
  });

  it("sums stacked QUANTITY and AMOUNT applied store vouchers, excludes exhausted vouchers, and avoids fixed-over-percentage bias", () => {
    const exhaustedPromo = makeProductPromo({
      id: "exhausted",
      perUserLimit: 1,
      usages: [{ usedCount: 1 }],
      value: 90_000,
    });
    const smallFixed = makeProductPromo({
      id: "m2-fixed",
      issuerMerchantId: "m2",
      merchantId: "m2",
      type: "FIXED_AMOUNT",
      value: 5_000,
    });
    const bigUncappedPct = makeProductPromo({
      id: "m2-pct",
      issuerMerchantId: "m2",
      merchantId: "m2",
      type: "PERCENTAGE",
      value: 50,
      maxDiscount: null,
    });
    const appliedQty = makeProductPromo({
      id: "m1-qty",
      minPurchaseType: "QUANTITY",
      minPurchase: 2,
      value: 15_000,
    });
    const appliedStacked = makeProductPromo({
      id: "m1-stack",
      stackGroupId: "M1_BONUS",
      value: 10_000,
    });

    const decisions: PromotionDecision[] = [
      {
        promotionId: "exhausted",
        tier: "MERCHANT",
        stackGroupId: "DEFAULT:MERCHANT",
        eligible: false,
        winner: false,
        applied: false,
        overrideApplied: false,
        requestedDiscountAmount: 0,
        appliedDiscountAmount: 0,
        reasons: ["PER_USER_LIMIT_REACHED"],
      },
    ];

    const items: GroupableMerchantItem[] = [
      {
        id: "i1",
        selected: true,
        isAvailable: true,
        quantity: 2,
        variant: { id: "v1", unitPrice: 100_000 },
        product: { categoryIds: ["c1"] },
        merchant: {
          id: "m1",
          name: "Store One",
          slug: "store-one",
          type: "OFFICIAL",
        },
      },
      {
        id: "i2",
        selected: false,
        isAvailable: true,
        quantity: 1,
        variant: { id: "v2", unitPrice: 1_000_000 },
        product: { categoryIds: ["c2"] },
        merchant: {
          id: "m2",
          name: "Store Two",
          slug: "store-two",
          type: "REGULAR",
        },
      },
    ];

    const groups = buildMerchantCartGroups({
      items,
      evaluatedItemsById: new Map([
        [
          "i1",
          {
            linePrice: {
              lineOriginalPrice: 200_000,
              lineProductDiscount: 0,
              lineFinalPrice: 175_000,
            },
          },
        ],
      ]),
      productPromos: [
        exhaustedPromo,
        appliedQty,
        appliedStacked,
        smallFixed,
        bigUncappedPct,
      ],
      productDecisions: decisions,
      appliedVouchers: [
        {
          id: "m1-qty",
          code: null,
          title: "Discount Rp15.000",
          promoCategory: "PRICE_DISCOUNT",
          issuerType: "MERCHANT",
          appliedDiscountAmount: 15_000,
        },
        {
          id: "m1-stack",
          code: null,
          title: "Discount Rp10.000",
          promoCategory: "PRICE_DISCOUNT",
          issuerType: "MERCHANT",
          appliedDiscountAmount: 10_000,
        },
      ],
    });

    assert.equal(groups.length, 2);
    assert.equal(groups[0].voucherHint?.status, "APPLIED");
    assert.equal(groups[0].voucherHint?.maxDiscountAmount, 25_000);
    assert.equal(groups[1].voucherHint?.status, "NO_ITEM_SELECTED");
    assert.equal(groups[1].voucherHint?.maxDiscountAmount, 500_000);
  });

  it("excludes payment-method-restricted vouchers when 0 items are selected (NO_ITEM_SELECTED)", () => {
    const paymentBoundStoreVoucher = makeProductPromo({
      id: "m1-va-only",
      requiresPaymentMethod: "VA_BCA",
      value: 50_000,
    });
    const paymentBoundShippingVoucher = makeShippingPromo({
      id: "ship-va-only",
      requiresPaymentMethod: "VA_BCA",
      maxDiscount: 30_000,
    });

    const groups = buildMerchantCartGroups({
      items: [
        {
          id: "i1",
          selected: false,
          isAvailable: true,
          quantity: 1,
          variant: { id: "v1", unitPrice: 200_000 },
          product: { categoryIds: ["c1"] },
          merchant: {
            id: "m1",
            name: "Store One",
            slug: "store-one",
            type: "OFFICIAL",
          },
        },
      ],
      evaluatedItemsById: new Map(),
      productPromos: [paymentBoundStoreVoucher],
      productDecisions: [],
      appliedVouchers: [],
    });

    assert.equal(groups[0].voucherHint, null);

    const shippingProgress = buildShippingVoucherProgress({
      shippingPromos: [paymentBoundShippingVoucher],
      shippingDecisions: [],
      selectedItemCount: 0,
      totalOriginalShippingFee: 0,
      appliedShippingDiscount: 0,
    });

    assert.deepEqual(shippingProgress, { state: "NONE_AVAILABLE" });
  });
});
