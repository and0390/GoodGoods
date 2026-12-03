-- Promotion quota & counter invariants
ALTER TABLE "Promotion"
  ADD CONSTRAINT "promotion_used_count_non_negative_check"
    CHECK ("usedCount" >= 0),
  ADD CONSTRAINT "promotion_usage_limit_positive_check"
    CHECK ("usageLimit" IS NULL OR "usageLimit" > 0),
  ADD CONSTRAINT "promotion_per_user_limit_positive_check"
    CHECK ("perUserLimit" IS NULL OR "perUserLimit" > 0),
  ADD CONSTRAINT "promotion_used_count_within_limit_check"
    CHECK ("usageLimit" IS NULL OR "usedCount" <= "usageLimit");

-- PromotionUsage counter invariant
ALTER TABLE "PromotionUsage"
  ADD CONSTRAINT "promotion_usage_used_count_non_negative_check"
    CHECK ("usedCount" >= 0);