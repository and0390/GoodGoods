"use client";

import {
  HoverCard,
  HoverCardContentAnimated,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import React from "react";
import type { Cart } from "../../domain/types";
import { useCartQuery } from "../../hooks/useCartQuery";
import { selectCartCounts } from "../../selectors/selectCartCounts";
import CartButton from "../CartButton";
import { CartEmptyState } from "../states/CartEmptyState";
import { CartErrorState } from "../states/CartErrorState";
import { CartHoverCardContentSkeleton } from "./CartHoverCardContentSkeleton";
import { CartHoverItemList } from "./CartHoverItemList";

export type CartHoverCardProps = {
  isAuthenticated: boolean;
  cart: Promise<Cart | null> | null;
};

export function CartHoverCard({ cart, isAuthenticated }: CartHoverCardProps) {
  const [openHoverCard, setOpenHoverCard] = React.useState(false);

  const initialCart = cart ? React.use(cart) : undefined;

  const { isPending, data, isSuccess, refetch } = useCartQuery({
    enabled: isAuthenticated && openHoverCard,
    initialData: initialCart,
  });

  const { totalCartUnits } = selectCartCounts(data);
  const href = isAuthenticated ? "/cart" : "/login?next=/cart";

  return (
    <HoverCard
      openDelay={100}
      closeDelay={200}
      open={openHoverCard}
      onOpenChange={setOpenHoverCard}
    >
      <HoverCardTrigger asChild>
        <CartButton href={href} totalQuantity={totalCartUnits} />
      </HoverCardTrigger>

      <HoverCardContentAnimated
        bodyClassName="group w-110 max-w-[92vw] overflow-hidden rounded-t-none rounded-b-2xl p-0"
        contentClassName="flex w-full flex-col"
        sideOffset={74}
      >
        {!isAuthenticated ? (
          <CartEmptyState size="sm" surface="transparent" />
        ) : isPending && data === undefined ? (
          <CartHoverCardContentSkeleton />
        ) : isSuccess ? (
          <CartHoverItemList cart={data} />
        ) : (
          <CartErrorState
            size="sm"
            surface="transparent"
            onRetry={() => void refetch()}
          />
        )}
      </HoverCardContentAnimated>
    </HoverCard>
  );
}

export default CartHoverCard;
