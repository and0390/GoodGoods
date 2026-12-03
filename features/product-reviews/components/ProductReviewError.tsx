import StateComponent from "@/components/StateComponent";
import { Button } from "@/components/ui/button";
import { IconExclamationCircle } from "@tabler/icons-react";
import { RefetchOptions } from "@tanstack/react-query";

export default function ProductReviewError({
  refetch,
}: {
  refetch: (options?: RefetchOptions | undefined) => void;
}) {
  return (
    <StateComponent
      className="py-3 md:py-0"
      variant="failure"
      header="Failed to load reviews"
      message="Something went wrong while fetching data."
      action={{
        label: "Try again",
        onClick: () => refetch(),
      }}
    />
  );
}
