import type { ShippingOrigin } from "../domain/shippingRateProvider";
import prisma from "@/lib/prisma";
import "server-only";

/**
 * Loads the primary active warehouse origin for each requested merchant.
 *
 * @remarks
 * Selects each merchant's default active warehouse when available, otherwise falls back
 * to its oldest active warehouse. Merchants without any active warehouse are omitted from
 * the returned map.
 *
 * @param merchantIds - List of merchant IDs to resolve shipping origins for.
 * @returns Map keyed by `merchantId` pointing to its resolved {@link ShippingOrigin}.
 */
export default async function findMerchantOriginsByMerchantIds(
  merchantIds: string[]
): Promise<Map<string, ShippingOrigin>> {
  const warehouses = await prisma.warehouse.findMany({
    where: { merchantId: { in: merchantIds }, isActive: true },
    select: {
      id: true,
      merchantId: true,
      shippingAreaCode: true,
      province: true,
      city: true,
      latitude: true,
      longitude: true,
    },
    orderBy: [{ isDefault: "desc" }, { createdAt: "asc" }, { id: "asc" }],
  });

  const origins = new Map<string, ShippingOrigin>();

  for (const warehouse of warehouses) {
    if (origins.has(warehouse.merchantId)) continue;

    origins.set(warehouse.merchantId, {
      warehouseId: warehouse.id,
      shippingAreaCode: warehouse.shippingAreaCode,
      province: warehouse.province,
      city: warehouse.city,
      latitude: warehouse.latitude,
      longitude: warehouse.longitude,
    });
  }

  return origins;
}
