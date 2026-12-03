import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { computeOrderSummary } from "./computeOrderSummary";
import { evaluateCartItemsHealth } from "./evaluateCartItemsHealth";
import type { CartCoreItem, CartItemData } from "./types";

const NOW = new Date("2026-11-29T12:00:00.000Z");

function makeCoreItem(
  overrides: Partial<CartCoreItem> & { id: string }
): CartCoreItem {
  return {
    quantity: 1,
    selected: true,
    variant: {
      id: `var-${overrides.id}`,
      unitPrice: 100_000,
      weight: 500,
      stock: 10,
    },
    product: {
      id: `prod-${overrides.id}`,
      name: `Product ${overrides.id}`,
      categoryIds: ["cat-1"],
    },
    merchant: {
      id: "m1",
      status: "ACTIVE",
      ordersPausedUntil: null,
    },
    ...overrides,
  };
}

describe("evaluateCartItemsHealth", () => {
  it("non-destructively deselects OOS and paused-merchant items and clamps over-stock quantities", () => {
    const health = evaluateCartItemsHealth(
      [
        makeCoreItem({
          id: "oos-selected",
          quantity: 2,
          selected: true,
          variant: { id: "v1", unitPrice: 100_000, weight: 500, stock: 0 },
          product: { id: "p1", name: "Sold Out Headphones", categoryIds: ["c1"] },
        }),
        makeCoreItem({
          id: "paused-unselected",
          quantity: 1,
          selected: false,
          variant: { id: "v2", unitPrice: 50_000, weight: 200, stock: 10 },
          product: { id: "p2", name: "Paused Store Mouse", categoryIds: ["c1"] },
          merchant: {
            id: "m2",
            status: "ACTIVE",
            ordersPausedUntil: new Date("2026-12-05T00:00:00.000Z"),
          },
        }),
        makeCoreItem({
          id: "clamped",
          quantity: 5,
          selected: true,
          variant: { id: "v3", unitPrice: 100_000, weight: 500, stock: 2 },
          product: { id: "p3", name: "Mechanical Keyboard", categoryIds: ["c1"] },
        }),
      ],
      NOW
    );

    assert.equal(health.needsReconciliation, true);
    assert.equal(health.warnings.length, 2);
    assert.equal(health.effectiveItems[0].selected, false);
    assert.deepEqual(health.effectiveItems[0].availability, {
      state: "OUT_OF_STOCK",
    });
    assert.equal(health.effectiveItems[1].selected, false);
    assert.deepEqual(health.effectiveItems[1].availability, {
      state: "UNAVAILABLE",
      reason: "MERCHANT_UNAVAILABLE",
    });
    assert.equal(health.effectiveItems[2].quantity, 2);
    assert.deepEqual(health.effectiveItems[2].availability, {
      state: "QUANTITY_ADJUSTED",
      previousQuantity: 5,
      availableStock: 2,
    });
  });

  it("preserves CartItemData subtype fields without downcasting and marks low stock", () => {
    const fullItem: CartItemData = {
      id: "full-1",
      quantity: 1,
      selected: true,
      variant: {
        id: "v1",
        sku: "SKU-001",
        unitPrice: 150_000,
        weight: 400,
        stock: 3,
      },
      product: {
        id: "p1",
        slug: "wireless-mouse",
        name: "Wireless Mouse",
        imageUrls: ["/img/mouse.png"],
        categoryIds: ["c1"],
        isFavoritedByUser: true,
      },
      merchant: {
        id: "m1",
        slug: "store-one",
        name: "Store One",
        logoUrl: null,
        type: "OFFICIAL",
        status: "ACTIVE",
        ordersPausedUntil: null,
      },
    };

    const { effectiveItems, needsReconciliation, warnings } =
      evaluateCartItemsHealth([fullItem], NOW);

    assert.equal(needsReconciliation, false);
    assert.equal(warnings.length, 0);
    assert.equal(effectiveItems[0].product.slug, "wireless-mouse");
    assert.equal(effectiveItems[0].variant.sku, "SKU-001");
    assert.deepEqual(effectiveItems[0].availability, {
      state: "OK",
      isLowStock: true,
    });
  });
});

describe("computeOrderSummary", () => {
  it("computes ledger totals and positive savings across product, voucher, and shipping discounts", () => {
    const { orderSummary, totalQuantity } = computeOrderSummary(
      [
        {
          quantity: 2,
          linePrice: {
            lineOriginalPrice: 200_000,
            lineProductDiscount: 20_000,
            lineVoucherDiscount: 15_000,
            lineFinalPrice: 165_000,
          },
        },
      ],
      165_000,
      { totalOriginalFee: 25_000, totalDiscount: 10_000 }
    );

    assert.equal(totalQuantity, 2);
    assert.equal(orderSummary.product.amount, 200_000);
    assert.equal(orderSummary.productDiscount.amount, -20_000);
    assert.equal(orderSummary.totalAdjustment.amount, -15_000);
    assert.equal(orderSummary.shippingDiscount.amount, -10_000);
    assert.equal(orderSummary.grandTotal.amount, 180_000);
    assert.deepEqual(orderSummary.savings, {
      productSavings: 20_000,
      voucherSavings: 15_000,
      shippingSavings: 10_000,
      totalSavings: 45_000,
    });
  });
});
