import { ImageWithSkeleton2 } from "@/features/product-reviews/components/ImageWithSkeleton";
import DiscountBadge from "@/features/products/components/DiscountBadge";
import { cn, formatCurrency } from "@/lib/utils";
import Link from "next/link";
import type { CartItem } from "../../domain/types";
import { isItemSelectable } from "../../selectors/selectCartGroups";

function getUnavailableTag(cartItem: CartItem): string {
  if (cartItem.availability.state === "OUT_OF_STOCK") {
    return "Out of stock";
  }
  if (
    cartItem.availability.state === "UNAVAILABLE" &&
    cartItem.availability.reason === "MERCHANT_UNAVAILABLE"
  ) {
    return "Store closed";
  }
  return "Unavailable";
}

export type CartHoverItemRowProps = {
  cartItem: CartItem;
  className?: string;
};

export function CartHoverItemRow({
  cartItem,
  className,
}: CartHoverItemRowProps) {
  const {
    id: variantId,
    price,
    imageUrl,
    hasPromotion,
  } = cartItem.selectedVariant;

  const selectable = isItemSelectable(cartItem);
  const productHref = `/products/${cartItem.productId}/${cartItem.slug}?variantId=${variantId}`;

  return (
    <div
      className={cn(
        "flex w-full items-start gap-3 bg-card [&_[data-slot=skeleton]]:rounded-sm",
        !selectable && "opacity-60",
        className
      )}
    >
      <Link href={productHref} className="relative shrink-0">
        <ImageWithSkeleton2
          src={imageUrl}
          alt={`${cartItem.name} preview`}
          width={60}
          height={60}
          className={cn(
            "aspect-square size-[60px] overflow-hidden rounded-sm object-cover",
            !selectable && "grayscale"
          )}
        />
        {selectable && hasPromotion && price.totalDiscountPercent > 0 && (
          <DiscountBadge value={price.totalDiscountPercent} />
        )}
      </Link>

      <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col items-start gap-1">
          <Link
            href={productHref}
            className="line-clamp-2 text-sm leading-snug font-medium transition-colors hover:text-primary"
          >
            {cartItem.name}
          </Link>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-muted-foreground">
              Qty: {cartItem.quantity}
            </span>

            {!selectable && (
              <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                {getUnavailableTag(cartItem)}
              </span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end text-right">
          <span className="text-sm font-bold">
            {formatCurrency(
              selectable && hasPromotion
                ? price.finalPrice
                : price.originalPrice
            )}
          </span>
          {selectable &&
            hasPromotion &&
            price.originalPrice > price.finalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {formatCurrency(price.originalPrice)}
              </span>
            )}
        </div>
      </div>
    </div>
  );
}

export default CartHoverItemRow;
