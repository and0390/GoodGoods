import { calculateChargeableWeightKg } from "../domain/chargeableWeight";
import type {
  ShippingDestination,
  ShippingOrigin,
  ShippingRateProvider,
  ShippingRateRequest,
} from "../domain/shippingRateProvider";
import type { ShippingServiceCode } from "../domain/types";

type Zone = "LOCAL" | "REGIONAL" | "LONG_HAUL";

const RATE_PER_KG: Record<Zone, number> = {
  LOCAL: 9_000,
  REGIONAL: 14_000,
  LONG_HAUL: 28_000,
};

const SERVICE: Record<
  ShippingServiceCode,
  { multiplier: number; days: { min: number; max: number } }
> = {
  ECONOMY: { multiplier: 0.8, days: { min: 3, max: 6 } },
  REGULAR: { multiplier: 1, days: { min: 2, max: 4 } },
  NEXT_DAY: { multiplier: 1.6, days: { min: 1, max: 1 } },
};

const LOCAL_MAX_KM = 40;
const REGIONAL_MAX_KM = 1_000;
const EARTH_RADIUS_KM = 6_371;

function haversineKm(
  a: { latitude: number; longitude: number },
  b: { latitude: number; longitude: number }
) {
  const toRad = (degrees: number) => (degrees * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.latitude)) *
      Math.cos(toRad(b.latitude)) *
      Math.sin(dLon / 2) ** 2;

  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

function resolveZone(
  origin: ShippingOrigin,
  destination: ShippingDestination
): Zone {
  if (
    origin.latitude !== null &&
    origin.longitude !== null &&
    destination.latitude !== null &&
    destination.longitude !== null
  ) {
    const km = haversineKm(
      { latitude: origin.latitude, longitude: origin.longitude },
      { latitude: destination.latitude, longitude: destination.longitude }
    );

    if (km <= LOCAL_MAX_KM) return "LOCAL";
    return km <= REGIONAL_MAX_KM ? "REGIONAL" : "LONG_HAUL";
  }

  return origin.shippingAreaCode === destination.shippingAreaCode
    ? "LOCAL"
    : "REGIONAL";
}

/**
 * Calculates a simulated shipping fee in IDR rounded to the nearest `Rp500`.
 *
 * @param params - Parcel weight, distance zone, and requested courier service tier.
 * @param params.chargeableWeightKg - Billable parcel weight in whole kilograms.
 * @param params.zone - Resolved distance zone (`"LOCAL"`, `"REGIONAL"`, or `"LONG_HAUL"`).
 * @param params.serviceCode - Courier speed tier (`"ECONOMY"`, `"REGULAR"`, or `"NEXT_DAY"`).
 * @returns Simulated base shipping fee in IDR.
 */
export function calculateSimulatedShippingFee({
  chargeableWeightKg,
  zone,
  serviceCode,
}: {
  chargeableWeightKg: number;
  zone: Zone;
  serviceCode: ShippingServiceCode;
}) {
  const raw =
    chargeableWeightKg * RATE_PER_KG[zone] * SERVICE[serviceCode].multiplier;
  return Math.round(raw / 500) * 500;
}

/**
 * Development {@link ShippingRateProvider} that simulates distance-zone and weight-based rates.
 *
 * @remarks
 * Uses Haversine distance when coordinates are available (falling back to area code equality)
 * and prices parcels as `chargeableWeightKg * zoneRate * serviceMultiplier`, rounded to `Rp500`.
 */
export const simulatedShippingRateProvider: ShippingRateProvider = {
  getQuote: async (request: ShippingRateRequest) => {
    const chargeableWeightKg = calculateChargeableWeightKg(
      request.totalWeightGrams
    );
    const zone = resolveZone(request.origin, request.destination);

    return {
      serviceCode: request.serviceCode,
      chargeableWeightKg,
      baseShippingFee: calculateSimulatedShippingFee({
        chargeableWeightKg,
        zone,
        serviceCode: request.serviceCode,
      }),
      estimatedDeliveryDays: SERVICE[request.serviceCode].days,
    };
  },
};
