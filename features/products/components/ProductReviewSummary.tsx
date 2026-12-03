"use client";

import { ProductDetail } from "@/app/(shared)/_types/productDetail";
import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import { Separator } from "@/components/ui/separator";
import formatRating from "@/features/product-reviews/utils/formatRating";
import formatCount from "@/lib/formatCount";
import { Star } from "lucide-react";

export default function ProductReviewSummary({
  product,
}: {
  product: ProductDetail;
}) {
  const { avgRating, reviewCount } = product.rating;

  const handleScrollToReviews = () => {
    const reviewSection = document.getElementById("product-reviews");

    if (reviewSection) {
      const NAVBAR_OFFSET = 134;

      const elementTop = reviewSection.getBoundingClientRect().top;
      const targetY = elementTop + window.scrollY - NAVBAR_OFFSET;

      window.scrollTo({
        top: targetY,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="flex items-center gap-1.5 text-sm font-normal">
      <p className="text-card-foreground">
        Sold <span className="text-muted-foreground">{product.sold}</span>
      </p>
      <Separator orientation="vertical" />
      <div className="flex items-center justify-start gap-1">
        <Star className="size-4 fill-rating text-rating" />
        <ButtonPrimitive2
          className="underline underline-offset-4"
          onClick={handleScrollToReviews}
        >
          {formatRating(avgRating)}{" "}
          <span className="text-muted-foreground">
            ({formatCount(reviewCount)} reviews)
          </span>
        </ButtonPrimitive2>
      </div>
    </div>
  );
}
