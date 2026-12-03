-- Ensure that each merchant can have at most one default warehouse.
-- Multiple non-default warehouses are still allowed.
CREATE UNIQUE INDEX "Warehouse_one_default_per_merchant"
ON "Warehouse" ("merchantId")
WHERE "isDefault" = TRUE;


-- A warehouse marked as the default must also be active.
-- Inactive warehouses cannot be assigned as the default warehouse.
ALTER TABLE "Warehouse"
ADD CONSTRAINT warehouse_default_must_be_active
CHECK (NOT "isDefault" OR "isActive");


-- Latitude and longitude must either both be provided or both be NULL.
-- Partial coordinate data is not allowed.
ALTER TABLE "Warehouse"
ADD CONSTRAINT warehouse_coords_together
CHECK (
  ("latitude" IS NULL) = ("longitude" IS NULL)
);


-- Ensure that provided geographic coordinates fall within valid ranges.
-- Latitude must be between -90 and 90 degrees.
-- Longitude must be between -180 and 180 degrees.
-- Both coordinates may be NULL when the warehouse location is not geocoded.
ALTER TABLE "Warehouse"
ADD CONSTRAINT warehouse_coords_range
CHECK (
  ("latitude" IS NULL OR "latitude" BETWEEN -90 AND 90)
  AND
  ("longitude" IS NULL OR "longitude" BETWEEN -180 AND 180)
);