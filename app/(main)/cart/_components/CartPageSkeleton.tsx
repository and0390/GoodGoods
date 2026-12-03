import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CartItemListSkeleton } from "./CartItemListSkeleton";

export function CartPageSkeleton() {
  return (
    <div className="mx-auto flex w-full flex-col">
      <Skeleton className="my-4 h-8 w-36" />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <CartItemListSkeleton />

        <div className="hidden flex-col gap-4 lg:flex">
          <Card className="rounded-2xl">
            <CardContent className="p-4">
              <Skeleton className="h-10 w-full rounded-lg" />
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardHeader>
              <Skeleton className="h-6 w-36" />
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex justify-between">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-24" />
              </div>
              <div className="flex justify-between">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-20" />
              </div>
              <div className="flex justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-20" />
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-3">
              <div className="flex w-full justify-between">
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-5 w-28" />
              </div>
              <Skeleton className="h-11 w-full rounded-lg" />
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
