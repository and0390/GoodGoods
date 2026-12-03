-- This is an empty migration.
ALTER TABLE "Promotion"
ADD CONSTRAINT "promotion_issuer_consistency_check"
CHECK (
  (
    "issuerType" = 'PLATFORM'
    AND "issuerMerchantId" IS NULL
    AND "issuerPartnerId" IS NULL
  )
  OR
  (
    "issuerType" = 'MERCHANT'
    AND "issuerMerchantId" IS NOT NULL
    AND "issuerPartnerId" IS NULL
  )
  OR
  (
    "issuerType" = 'PARTNER'
    AND "issuerPartnerId" IS NOT NULL
    AND "issuerMerchantId" IS NULL
  )
);