import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type {
  AvailableVoucher,
  AvailableVouchersResponse,
} from "@/features/promotion/domain/types";
import type {
  AppliedCartVoucherSummary,
  Cart,
  CartItem,
  CartItemAvailability,
  MerchantCartGroup,
} from "../domain/types";
import { selectCartCounts } from "./selectCartCounts";
import {
  deriveSelectionState,
  isItemSelectable,
  partitionCartView,
} from "./selectCartGroups";
import { selectOrderSummaryView } from "./selectOrderSummaryView";
import { selectVoucherSections } from "./selectVoucherSections";

function makeCartItem(
  overrides: Partial<CartItem> & {
    id: string;
    availability?: CartItemAvailability;
  }
): CartItem {
  return {
    id: overrides.id,
    name: overrides.name ?? `Product ${overrides.id}`,
    slug: overrides.slug ?? `product-${overrides.id}`,
    productId: overrides.productId ?? `prod-${overrides.id}`,
    quantity: overrides.quantity ?? 1,
    selected: overrides.selected ?? false,
    isFavoritedByUser: overrides.isFavoritedByUser ?? false,
    availability: overrides.availability ?? { state: "OK", isLowStock: false },
    selectedVariant: overrides.selectedVariant ?? {
      id: `var-${overrides.id}`,
      sku: `SKU-${overrides.id}`,
      weight: 500,
      imageUrl: "https://example.com/item.jpg",
      price: {
        originalPrice: 100_000,
        finalPrice: 100_000,
        totalDiscountPercent: 0,
      },
      stock: 10,
      promotionBreakdown: {
        productDiscount: null,
        vouchers: [],
        detailList: [],
      },
      hasFreeShipping: false,
      hasPromotion: false,
    },
  };
}

function makeMerchantGroup(
  id: string,
  itemIds: string[],
  voucherHint: MerchantCartGroup["voucherHint"] = null
): MerchantCartGroup {
  return {
    merchant: {
      id,
      name: `Store ${id}`,
      slug: `store-${id}`,
      logoUrl: null,
      isOfficial: id === "m1",
    },
    itemIds,
    voucherHint,
  };
}

function makeCart(overrides: Partial<Cart> = {}): Cart {
  return {
    id: "cart-1",
    userId: "user-1",
    items: [],
    productCatalog: {},
    shipping: { isEstimated: true, shipments: [] },
    totalQuantity: 0,
    subtotal: 0,
    orderSummary: {
      product: { itemCount: 0, amount: 0 },
      productDiscount: { itemCount: 0, amount: 0 },
      shippingFee: { itemCount: 0, amount: 0 },
      shippingDiscount: { itemCount: 0, amount: 0 },
      totalAdjustment: { itemCount: 0, amount: 0 },
      grandTotal: { itemCount: 0, amount: 0 },
      savings: {
        productSavings: 0,
        voucherSavings: 0,
        shippingSavings: 0,
        totalSavings: 0,
      },
    },
    merchantGroups: [],
    appliedVouchers: [],
    shippingProgress: { state: "NONE_AVAILABLE" },
    warnings: [],
    needsReconciliation: false,
    ...overrides,
  };
}

function makeVoucher(
  overrides: Partial<AvailableVoucher> & {
    id: string;
    sectionCode: string;
    status: AvailableVoucher["status"];
  }
): AvailableVoucher {
  return {
    id: overrides.id,
    name: overrides.name ?? `Voucher ${overrides.id}`,
    title: overrides.title ?? `Save with ${overrides.id}`,
    code: overrides.code ?? null,
    sectionCode: overrides.sectionCode,
    groupId: overrides.groupId ?? overrides.sectionCode,
    status: overrides.status,
    subTitles: overrides.subTitles ?? ["Min. spend Rp100.000"],
    endDate: overrides.endDate ?? "2026-12-31T00:00:00.000Z",
    availableQuota: overrides.availableQuota ?? null,
    errorInfo: overrides.errorInfo ?? null,
    imageUrl: overrides.imageUrl ?? "https://example.com/voucher.png",
    badges: overrides.badges ?? [],
  };
}

describe("selectCartGroups", () => {
  it("identifies selectable vs non-selectable availability states", () => {
    assert.equal(
      isItemSelectable(
        makeCartItem({ id: "1", availability: { state: "OK", isLowStock: true } })
      ),
      true
    );
    assert.equal(
      isItemSelectable(
        makeCartItem({
          id: "2",
          availability: {
            state: "QUANTITY_ADJUSTED",
            previousQuantity: 5,
            availableStock: 2,
          },
        })
      ),
      true
    );
    assert.equal(
      isItemSelectable(
        makeCartItem({ id: "3", availability: { state: "OUT_OF_STOCK" } })
      ),
      false
    );
    assert.equal(
      isItemSelectable(
        makeCartItem({
          id: "4",
          availability: { state: "UNAVAILABLE", reason: "MERCHANT_UNAVAILABLE" },
        })
      ),
      false
    );
  });

  it("derives 3-state checkbox strictly from selectable items", () => {
    const okSelected = makeCartItem({ id: "1", selected: true });
    const adjustedSelected = makeCartItem({
      id: "2",
      selected: true,
      availability: {
        state: "QUANTITY_ADJUSTED",
        previousQuantity: 4,
        availableStock: 2,
      },
    });
    const okUnselected = makeCartItem({ id: "3", selected: false });
    const oosUnselected = makeCartItem({
      id: "4",
      selected: false,
      availability: { state: "OUT_OF_STOCK" },
    });

    assert.equal(deriveSelectionState([]), false);
    assert.equal(deriveSelectionState([oosUnselected]), false);
    assert.equal(deriveSelectionState([okUnselected, oosUnselected]), false);
    assert.equal(
      deriveSelectionState([okSelected, adjustedSelected, oosUnselected]),
      true
    );
    assert.equal(
      deriveSelectionState([okSelected, okUnselected, oosUnselected]),
      "indeterminate"
    );
  });

  it("partitions multi-merchant groups, omits all-unavailable groups, and computes selection totals", () => {
    const m1a = makeCartItem({ id: "i1", quantity: 2, selected: true });
    const m1b = makeCartItem({
      id: "i2",
      quantity: 1,
      selected: false,
      availability: { state: "OUT_OF_STOCK" },
    });
    const m2a = makeCartItem({
      id: "i3",
      quantity: 3,
      selected: true,
      availability: {
        state: "QUANTITY_ADJUSTED",
        previousQuantity: 5,
        availableStock: 3,
      },
    });
    const m2b = makeCartItem({ id: "i4", quantity: 1, selected: false });
    const m3Oos = makeCartItem({
      id: "i5",
      quantity: 2,
      selected: false,
      availability: { state: "UNAVAILABLE", reason: "MERCHANT_UNAVAILABLE" },
    });

    const cart = makeCart({
      items: [m1a, m1b, m2a, m2b, m3Oos],
      merchantGroups: [
        makeMerchantGroup("m1", ["i1", "i2"]),
        makeMerchantGroup("m2", ["i3", "i4"]),
        makeMerchantGroup("m3", ["i5"]),
      ],
    });

    const partitioned = partitionCartView(cart);

    // m3 is omitted because it has 0 selectable items
    assert.equal(partitioned.merchantGroups.length, 2);
    assert.deepEqual(
      partitioned.merchantGroups.map((g) => g.merchant.id),
      ["m1", "m2"]
    );

    // m1 has only i1 (selected) -> checked === true despite i2 being OOS
    assert.deepEqual(partitioned.merchantGroups[0].selectableItemIds, ["i1"]);
    assert.equal(partitioned.merchantGroups[0].selectionState, true);

    // m2 has i3 (selected) and i4 (unselected) -> indeterminate
    assert.deepEqual(partitioned.merchantGroups[1].selectableItemIds, [
      "i3",
      "i4",
    ]);
    assert.equal(partitioned.merchantGroups[1].selectionState, "indeterminate");

    // Unavailable items collected in group order
    assert.deepEqual(
      partitioned.unavailableItems.map((i) => i.id),
      ["i2", "i5"]
    );

    // Global totals exclude OOS/unavailable
    assert.deepEqual(partitioned.allSelectableItemIds, ["i1", "i3", "i4"]);
    assert.equal(partitioned.globalSelectionState, "indeterminate");
    assert.deepEqual(partitioned.selectedItemIds, ["i1", "i3"]);
    assert.equal(partitioned.selectedLineCount, 2);
    assert.equal(partitioned.selectedUnitCount, 5);
  });
});

describe("selectOrderSummaryView", () => {
  it("groups PRICE_DISCOUNT vouchers by issuer in canonical order and ignores FREE_SHIPPING", () => {
    const appliedVouchers: AppliedCartVoucherSummary[] = [
      {
        id: "v-platform",
        code: "GG10",
        title: "GoodGoods Rp20.000 Off",
        promoCategory: "PRICE_DISCOUNT",
        issuerType: "PLATFORM",
        appliedDiscountAmount: 20_000,
      },
      {
        id: "v-merchant-1",
        code: null,
        title: "Store A Rp10.000 Off",
        promoCategory: "PRICE_DISCOUNT",
        issuerType: "MERCHANT",
        appliedDiscountAmount: 10_000,
      },
      {
        id: "v-merchant-2",
        code: null,
        title: "Store B Rp5.000 Off",
        promoCategory: "PRICE_DISCOUNT",
        issuerType: "MERCHANT",
        appliedDiscountAmount: 5_000,
      },
      {
        id: "v-partner",
        code: "BANK5",
        title: "Partner Rp7.500 Off",
        promoCategory: "PRICE_DISCOUNT",
        issuerType: "PARTNER",
        appliedDiscountAmount: 7_500,
      },
      {
        id: "v-ship",
        code: null,
        title: "Free Shipping Rp15.000",
        promoCategory: "FREE_SHIPPING",
        issuerType: "PLATFORM",
        appliedDiscountAmount: 15_000,
      },
    ];

    const cart = makeCart({
      appliedVouchers,
      shipping: { isEstimated: true, shipments: [] },
      orderSummary: {
        product: { itemCount: 3, amount: 300_000 },
        productDiscount: { itemCount: 0, amount: -25_000 },
        shippingFee: { itemCount: 0, amount: 20_000 },
        shippingDiscount: { itemCount: 0, amount: -15_000 },
        totalAdjustment: { itemCount: 0, amount: -42_500 },
        grandTotal: { itemCount: 0, amount: 237_500 },
        savings: {
          productSavings: 25_000,
          voucherSavings: 42_500,
          shippingSavings: 15_000,
          totalSavings: 82_500,
        },
      },
    });

    const summary = selectOrderSummaryView(cart);

    assert.deepEqual(summary.voucherDiscountLines, [
      {
        issuerType: "MERCHANT",
        label: "Seller Voucher",
        amount: -15_000,
        voucherCount: 2,
      },
      {
        issuerType: "PARTNER",
        label: "Partner Voucher",
        amount: -7_500,
        voucherCount: 1,
      },
      {
        issuerType: "PLATFORM",
        label: "GoodGoods Voucher",
        amount: -20_000,
        voucherCount: 1,
      },
    ]);
    assert.equal(summary.originalTotal, 320_000);
    assert.equal(summary.grandTotal, 237_500);
    assert.equal(summary.hasSavings, true);
    assert.equal(summary.appliedVoucherCount, 5);
    assert.equal(summary.appliedVoucherSavings, 57_500);
    assert.equal(summary.isShippingEstimated, true);
  });

  it("emits fallback Voucher & Promotions row if totalAdjustment is non-zero without appliedVouchers", () => {
    const cart = makeCart({
      appliedVouchers: [],
      orderSummary: {
        product: { itemCount: 1, amount: 100_000 },
        productDiscount: { itemCount: 0, amount: 0 },
        shippingFee: { itemCount: 0, amount: 10_000 },
        shippingDiscount: { itemCount: 0, amount: 0 },
        totalAdjustment: { itemCount: 0, amount: -10_000 },
        grandTotal: { itemCount: 0, amount: 100_000 },
        savings: {
          productSavings: 0,
          voucherSavings: 10_000,
          shippingSavings: 0,
          totalSavings: 10_000,
        },
      },
    });

    const summary = selectOrderSummaryView(cart);
    assert.deepEqual(summary.voucherDiscountLines, [
      {
        issuerType: "OTHER",
        label: "Voucher & Promotions",
        amount: -10_000,
        voucherCount: 0,
      },
    ]);
  });
});

describe("selectVoucherSections", () => {
  it("hydrates sections in order, stably sorts APPLIED -> ACTIVE -> DISABLED, and splits first 2 vs overflow", () => {
    const response: AvailableVouchersResponse = {
      sections: [
        { code: "SHIPPING", title: "Free Shipping", tags: [] },
        { code: "GOODGOODS", title: "GoodGoods Vouchers", tags: [] },
        {
          code: "MERCHANT:m1",
          title: "Store M1 Vouchers",
          tags: ["SELLER_VOUCHER"],
        },
        { code: "EMPTY_SECTION", title: "Empty", tags: [] },
      ],
      summary: {
        productDiscountTotal: 25_000,
        shippingDiscountTotal: 15_000,
        totalSavings: 40_000,
      },
      vouchers: [
        makeVoucher({ id: "s-dis", sectionCode: "SHIPPING", status: "DISABLED" }),
        makeVoucher({ id: "s-act-1", sectionCode: "SHIPPING", status: "ACTIVE" }),
        makeVoucher({ id: "s-app", sectionCode: "SHIPPING", status: "APPLIED" }),
        makeVoucher({ id: "s-act-2", sectionCode: "SHIPPING", status: "ACTIVE" }),
        makeVoucher({
          id: "g-act",
          sectionCode: "GOODGOODS",
          status: "ACTIVE",
        }),
        makeVoucher({
          id: "m1-app",
          sectionCode: "MERCHANT:m1",
          status: "APPLIED",
        }),
      ],
    };

    const view = selectVoucherSections(response);

    assert.equal(view.sections.length, 3);
    assert.deepEqual(
      view.sections.map((s) => s.code),
      ["SHIPPING", "GOODGOODS", "MERCHANT:m1"]
    );

    const shipping = view.sections[0];
    assert.equal(shipping.isSellerSection, false);
    assert.deepEqual(
      shipping.visibleVouchers.map((v) => v.id),
      ["s-app", "s-act-1"]
    );
    assert.deepEqual(
      shipping.overflowVouchers.map((v) => v.id),
      ["s-act-2", "s-dis"]
    );
    assert.equal(shipping.appliedCount, 1);
    assert.equal(shipping.activeCount, 2);
    assert.equal(shipping.disabledCount, 1);

    assert.equal(view.sections[2].isSellerSection, true);
    assert.equal(view.totalVoucherCount, 6);
    assert.equal(view.totalAppliedCount, 2);
    assert.equal(view.allDisabled, false);
  });

  it("flags allDisabled when every voucher in response is DISABLED", () => {
    const response: AvailableVouchersResponse = {
      sections: [{ code: "GOODGOODS", title: "GoodGoods", tags: [] }],
      summary: {
        productDiscountTotal: 0,
        shippingDiscountTotal: 0,
        totalSavings: 0,
      },
      vouchers: [
        makeVoucher({ id: "g1", sectionCode: "GOODGOODS", status: "DISABLED" }),
        makeVoucher({ id: "g2", sectionCode: "GOODGOODS", status: "DISABLED" }),
      ],
    };

    const view = selectVoucherSections(response);
    assert.equal(view.allDisabled, true);
    assert.equal(view.totalAppliedCount, 0);
  });
});

describe("selectCartCounts", () => {
  it("distinguishes totalCartUnits (all items) from selectedUnitCount (selected & selectable only)", () => {
    const cart = makeCart({
      totalQuantity: 2, // backend selected-only quantity
      items: [
        makeCartItem({ id: "1", quantity: 2, selected: true }),
        makeCartItem({ id: "2", quantity: 4, selected: false }),
        makeCartItem({
          id: "3",
          quantity: 3,
          selected: true, // even if stale true, OOS is not selectable
          availability: { state: "OUT_OF_STOCK" },
        }),
      ],
    });

    assert.deepEqual(selectCartCounts(cart), {
      totalCartUnits: 9,
      totalLineCount: 3,
      selectedUnitCount: 2,
      selectedLineCount: 1,
    });
  });

  it("returns zeroes for null or undefined cart", () => {
    assert.deepEqual(selectCartCounts(null), {
      totalCartUnits: 0,
      totalLineCount: 0,
      selectedUnitCount: 0,
      selectedLineCount: 0,
    });
    assert.deepEqual(selectCartCounts(undefined), {
      totalCartUnits: 0,
      totalLineCount: 0,
      selectedUnitCount: 0,
      selectedLineCount: 0,
    });
  });
});
