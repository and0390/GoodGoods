import { IconPencilSearch } from "@tabler/icons-react";
import { ReviewState } from "../utils/reviewReducer";
import StateComponent from "@/components/StateComponent";

export default function ProductReviewEmpty({
  filterState,
}: {
  filterState: ReviewState;
}) {
  const { rating } = filterState;
  const header = rating === null ? "No Reviews Yet" : "No Reviews Found";
  const message =
    rating === null
      ? "Be the first buyer to leave a review and help others make their choice!"
      : "There are no reviews for this filter yet.";

  return (
    <StateComponent
      header={header}
      variant="empty"
      message={message}
      icon={<IconPencilSearch />}
    />
  );
}
