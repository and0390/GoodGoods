import "server-only";
import getPaginatedProductReview from "@/app/(shared)/_lib/getPaginatedProductReview";
import { getSessionCached } from "@/app/(shared)/_lib/getSessionCached";
import getProductReviewSummaryCached from "../services/getReviewSummaryCached";
import ProductReviews from "./ProductReviews";
import { getDeviceInfo } from "@/lib/device";

type ProductReviewsStreamerProps = {
  productId: string;
  isAuthenticated: boolean;
};

export default async function ProductReviewsStreamer({
  productId,
  isAuthenticated,
}: ProductReviewsStreamerProps) {
  const { isDesktop } = await getDeviceInfo();
  return (
    <ProductReviews
      isDesktopDevice={isDesktop}
      productId={productId}
      isAuthenticated={isAuthenticated}
    />
  );
}
