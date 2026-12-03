"use client";

import { Button } from "@/components/ui/button";
import useAddToCartMutation, {
  CartItemPayload,
} from "@/features/cart/hooks/useAddToCartMutation";
import { cn } from "@/lib/utils";
import { IconShoppingCartPlus } from "@tabler/icons-react";
import { useRouter } from "next/navigation";

type AddToCartButtonProps = {
  item: CartItemPayload;
  quantity: number;
  isAuthenticated: boolean;
} & React.ComponentProps<typeof Button>;

export default function AddToCartButton({
  item,
  isAuthenticated,
  quantity,
  className,
  ...props
}: AddToCartButtonProps) {
  const { mutate } = useAddToCartMutation();
  const router = useRouter();

  const handleOnClick = () => {
    if (isAuthenticated) {
      mutate({ item, increment: quantity });
    } else {
      router.push("/login");
    }
  };

  return (
    <Button
      {...props}
      variant="outline"
      className={cn(
        "h-12 bg-primary text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground lg:w-fit lg:gap-3 lg:rounded-lg lg:bg-background lg:px-5 lg:text-base lg:text-primary lg:hover:bg-primary-foreground lg:hover:text-primary",
        className
      )}
      onClick={handleOnClick}
    >
      <IconShoppingCartPlus className="hidden size-6 lg:inline" />
      Add to Cart
    </Button>
  );
}
