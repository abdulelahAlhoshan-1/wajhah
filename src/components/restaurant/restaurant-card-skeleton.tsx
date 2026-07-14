import { Skeleton } from "@/components/ui/skeleton"

/**
 * Loading placeholder for a single result card, matching
 * `RestaurantCard`'s proportions so the grid doesn't jump when real
 * results settle in.
 */
export function RestaurantCardSkeleton() {
  return (
    <div className="border-border/70 bg-card flex h-full flex-col overflow-hidden rounded-[24px] border">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-5 w-2/3 rounded-md" />
          <Skeleton className="h-3.5 w-1/2 rounded-md" />
        </div>

        <Skeleton className="h-16 w-full rounded-2xl" />

        <div className="flex flex-wrap gap-1.5">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="h-5 w-14 rounded-full" />
        </div>

        <div className="border-border/70 mt-auto flex flex-col gap-3 border-t pt-4">
          <Skeleton className="h-3.5 w-24 rounded-md" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-9 flex-1 rounded-full" />
            <Skeleton className="h-9 flex-1 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  )
}
