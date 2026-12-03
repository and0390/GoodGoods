import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export function CartHoverCardContentSkeleton() {
  return (
    <div className="flex flex-col">
      <div className="flex w-full items-center justify-between p-4">
        <Skeleton className="h-6 w-28" />
        <Skeleton className="h-5 w-16" />
      </div>
      <Separator />
      <div className="flex w-full flex-col gap-3.5 p-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div className="flex w-full items-start gap-3" key={index}>
            <Skeleton className="size-[60px] shrink-0 rounded-sm" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3.5 w-16" />
            </div>
            <Skeleton className="h-4 w-20 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default CartHoverCardContentSkeleton;
