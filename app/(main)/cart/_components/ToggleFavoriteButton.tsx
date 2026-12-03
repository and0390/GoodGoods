"use client";

import { ButtonPrimitive2 } from "@/components/ui/ButtonPrimitive";
import { cn } from "@/lib/utils";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import useToggleFavorite from "../_hooks/useToggleFavorite";

type ToggleFavoriteButtonProps = {
  isFavorited: boolean;
  productId: string;
  className?: string;
};

export const ToggleFavoriteButton = ({
  isFavorited,
  productId,
  className,
}: ToggleFavoriteButtonProps) => {
  const { mutate, isPending } = useToggleFavorite(productId);

  return (
    <ButtonPrimitive2
      type="button"
      aria-label={isFavorited ? "Remove from wishlist" : "Save to wishlist"}
      title={isFavorited ? "Remove from wishlist" : "Save to wishlist"}
      disabled={isPending}
      onClick={() => mutate()}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        className
      )}
    >
      {isFavorited ? (
        <FaHeart className="size-4 text-rose-500" />
      ) : (
        <FaRegHeart className="size-4" />
      )}
    </ButtonPrimitive2>
  );
};
