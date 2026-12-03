-- CartItem quantity bounds invariant
ALTER TABLE "CartItem"
  ADD CONSTRAINT "cart_item_quantity_bounds_check"
    CHECK ("quantity" >= 1 AND "quantity" <= 999);

-- ProductVariant non-negative stock invariant
ALTER TABLE "ProductVariant"
  ADD CONSTRAINT "product_variant_stock_non_negative_check"
    CHECK ("stock" >= 0);
