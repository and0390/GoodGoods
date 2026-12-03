import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DomainBusinessError } from "@/lib/domainError";
import { ShippingBusinessError } from "../domain/errors";
import {
  evaluateCartShipping,
  evaluateCheckoutShipping,
} from "./evaluateShippingFee";
import { calculateChargeableWeightKg } from "../domain/chargeableWeight";
import { groupItemsIntoShipments } from "../domain/groupItemsIntoShipments";
import type {
  ShippingDestination,
  ShippingOrigin,
  ShippingRateProvider,
} from "../domain/shippingRateProvider";
import type { ShippingItem } from "../domain/types";
import { simulatedShippingRateProvider } from "../infrastructure/simulatedShippingRateProvider";

const origin = (
  code: string,
  latitude: number | null,
  longitude: number | null
): ShippingOrigin => ({
  warehouseId: `wh-${code}`,
  shippingAreaCode: code,
  province: "-",
  city: "-",
  latitude,
  longitude,
});

const jakarta: ShippingDestination = {
  shippingAreaCode: "JKP",
  province: "DKI Jakarta",
  city: "Jakarta Pusat",
  latitude: -6.2087634,
  longitude: 106.845599,
  isEstimated: true,
};

const BEKASI = origin("BKS", -6.2383, 107.0008);
const BANDUNG = origin("BDG", -6.9019, 107.6192);
const MEDAN = origin("MED", 3.5896, 98.6738);

function line(
  id: string,
  merchantId: string,
  overrides: Partial<ShippingItem> = {}
): ShippingItem {
  return {
    id,
    variantId: `v-${id}`,
    merchantId,
    categoryIds: [],
    quantity: 1,
    unitWeightGrams: 500,
    lineSubtotalAfterFlashSale: 100_000,
    lineFinalPrice: 100_000,
    ...overrides,
  };
}

describe("chargeable weight", () => {
  it("bills at least 1 kg and tolerates up to 300 g over a whole kilogram", () => {
    const cases: [number, number][] = [
      [0, 1],
      [1, 1],
      [1_000, 1],
      [1_300, 1],
      [1_301, 2],
      [2_300, 2],
      [2_301, 3],
    ];

    for (const [grams, kg] of cases) {
      assert.equal(calculateChargeableWeightKg(grams), kg, `${grams} g`);
    }
  });

  it("rejects invalid weights", () => {
    assert.throws(() => calculateChargeableWeightKg(-1), {
      code: "INVALID_ITEM_WEIGHT",
    });
    assert.throws(() => calculateChargeableWeightKg(1.5), {
      code: "INVALID_ITEM_WEIGHT",
    });
  });
});

describe("one package per merchant", () => {
  it("combines a merchant's items into one chargeable weight instead of charging per item", () => {
    const groups = groupItemsIntoShipments([
      line("a1", "A", { unitWeightGrams: 300 }),
      line("a2", "A", { unitWeightGrams: 400 }),
      line("a3", "A", { unitWeightGrams: 200 }),
      line("b1", "B", { unitWeightGrams: 500 }),
    ]);

    assert.equal(groups.length, 2);
    assert.equal(groups[0].totalWeightGrams, 900);
    assert.equal(groups[0].chargeableWeightKg, 1);
    assert.equal(groups[1].merchantId, "B");
  });

  it("multiplies unit weight by quantity", () => {
    const [group] = groupItemsIntoShipments([
      line("a1", "A", { unitWeightGrams: 700, quantity: 2 }),
    ]);
    assert.equal(group.totalWeightGrams, 1_400);
    assert.equal(group.chargeableWeightKg, 2);
  });
});

describe("simulated rate provider", () => {
  const quote = (
    o: ShippingOrigin,
    grams: number,
    serviceCode: "ECONOMY" | "REGULAR" | "NEXT_DAY" = "REGULAR"
  ) =>
    simulatedShippingRateProvider.getQuote({
      merchantId: "A",
      origin: o,
      destination: jakarta,
      totalWeightGrams: grams,
      serviceCode,
    });

  it("prices by distance zone", async () => {
    assert.equal((await quote(BEKASI, 900)).baseShippingFee, 9_000);
    assert.equal((await quote(BANDUNG, 900)).baseShippingFee, 14_000);
    assert.equal((await quote(MEDAN, 900)).baseShippingFee, 28_000);
  });

  it("scales by chargeable kilograms and service", async () => {
    assert.equal((await quote(BEKASI, 1_400)).baseShippingFee, 18_000);
    assert.equal((await quote(BEKASI, 900, "ECONOMY")).baseShippingFee, 7_000);
    assert.equal(
      (await quote(BEKASI, 900, "NEXT_DAY")).baseShippingFee,
      14_500
    );
  });

  it("falls back to area codes without coordinates", async () => {
    assert.equal(
      (await quote(origin("JKP", null, null), 900)).baseShippingFee,
      9_000
    );
    assert.equal(
      (await quote(origin("SBY", null, null), 900)).baseShippingFee,
      14_000
    );
  });
});

describe("evaluateShipping orchestration", () => {
  const fixedProvider: ShippingRateProvider = {
    async getQuote(request) {
      return {
        serviceCode: request.serviceCode,
        chargeableWeightKg: 1,
        baseShippingFee: request.merchantId === "A" ? 10_000 : 20_000,
        estimatedDeliveryDays: { min: 1, max: 2 },
      };
    },
  };
  const origins = new Map([
    ["A", BEKASI],
    ["B", BANDUNG],
  ]);

  it("quotes one shipment per merchant and totals them", async () => {
    const result = await evaluateCartShipping({
      items: [line("a1", "A"), line("a2", "A"), line("b1", "B")],
      origins,
      promotions: [],
      rateProvider: fixedProvider,
    });

    assert.equal(result.shipments.length, 2);
    assert.equal(result.totalOriginalShippingFee, 30_000);
    assert.equal(result.totalFinalShippingFee, 30_000);
    assert.equal(result.destination.isEstimated, true);
  });

  it("returns zero shipping when nothing is selected", async () => {
    const result = await evaluateCartShipping({
      items: [],
      origins,
      promotions: [],
      rateProvider: fixedProvider,
    });

    assert.equal(result.totalFinalShippingFee, 0);
    assert.equal(result.shipments.length, 0);
  });

  it("estimates from a fallback origin in cart mode but rejects in checkout mode", async () => {
    const items = [line("c1", "C")];

    const cart = await evaluateCartShipping({
      items,
      origins,
      promotions: [],
      rateProvider: fixedProvider,
    });
    assert.deepEqual(cart.fallbackOriginMerchantIds, ["C"]);

    await assert.rejects(
      evaluateCheckoutShipping({
        items,
        origins,
        promotions: [],
        rateProvider: fixedProvider,
      }),
      (error: unknown) =>
        error instanceof ShippingBusinessError &&
        error instanceof DomainBusinessError &&
        error.code === "SHIPPING_ORIGIN_UNAVAILABLE"
    );
  });
});
