import { getSessionCached } from "@/app/(shared)/_lib/getSessionCached";
import { cartKeys } from "@/features/cart";
import { getCart } from "@/features/cart/server";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { CartPageShell } from "./_components/CartPageShell";
import { CartPageSkeleton } from "./_components/CartPageSkeleton";

async function CartHydratedSection({ userId }: { userId: string }) {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: cartKeys.cart,
    queryFn: () => getCart(userId),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CartPageShell />
    </HydrationBoundary>
  );
}

export default async function CartPage() {
  const session = await getSessionCached();

  if (!session) {
    redirect("/login?next=/cart");
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="container mx-auto flex flex-1 px-4 pb-8 sm:px-6">
        <Suspense fallback={<CartPageSkeleton />}>
          <CartHydratedSection userId={session.user.id} />
        </Suspense>
      </div>
    </div>
  );
}
