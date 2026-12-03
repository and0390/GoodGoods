import type { ShippingServiceCode } from "./types";

/**
 * Warehouse origin coordinates and area metadata from which a merchant dispatches shipments.
 */
export type ShippingOrigin = {
  warehouseId: string;
  shippingAreaCode: string;
  province: string;
  city: string;
  latitude: number | null;
  longitude: number | null;
};

/**
 * Buyer delivery destination coordinates and area metadata.
 */
export type ShippingDestination = {
  shippingAreaCode: string;
  province: string;
  city: string;
  latitude: number | null;
  longitude: number | null;
  /** `true` when no buyer address was available and a default estimate destination was used. */
  isEstimated: boolean;
};

export type ShippingRateRequest = {
  merchantId: string;
  origin: ShippingOrigin;
  destination: ShippingDestination;
  totalWeightGrams: number;
  serviceCode: ShippingServiceCode;
};

export type ShippingRateQuote = {
  serviceCode: ShippingServiceCode;
  chargeableWeightKg: number;
  baseShippingFee: number;
  estimatedDeliveryDays: { min: number; max: number };
};

/**
 * Port for quoting base shipping fees for a consolidated merchant shipment.
 *
 * @remarks
 * Both the development simulator and future external courier integrations implement this interface
 * so the shipping application layer remains agnostic to the underlying carrier.
 */
export interface ShippingRateProvider {
  /**
   * Produces a shipping rate quote for a single merchant parcel.
   *
   * @param request - Origin, destination, total parcel weight in grams, and requested service tier.
   * @returns Quoted base shipping fee in IDR, chargeable weight in kilograms, and delivery window.
   */
  getQuote(request: ShippingRateRequest): Promise<ShippingRateQuote>;
}

/**
 * Default destination (Jakarta Pusat) used for cart estimates before the buyer selects an address.
 */
export const DEFAULT_ESTIMATE_DESTINATION: ShippingDestination = {
  shippingAreaCode: "JKP",
  province: "DKI Jakarta",
  city: "Jakarta Pusat",
  latitude: -6.2087634,
  longitude: 106.845599,
  isEstimated: true,
};

/**
 * Fallback origin (Jakarta Pusat) used only in cart-estimation mode when a merchant has no active warehouse.
 */
export const FALLBACK_ORIGIN: ShippingOrigin = {
  warehouseId: "fallback-origin",
  shippingAreaCode: "JKP",
  province: "DKI Jakarta",
  city: "Jakarta Pusat",
  latitude: -6.2087634,
  longitude: 106.845599,
};
