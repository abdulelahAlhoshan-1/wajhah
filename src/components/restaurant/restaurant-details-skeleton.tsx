import { Skeleton } from "@/components/ui/skeleton"
import { RestaurantCardSkeleton } from "@/components/restaurant/restaurant-card-skeleton"

/**
 * Loading placeholder for the restaurant details page, mirroring its
 * hero + floating info card + reasons + similar places layout so the
 * page never jumps once real (mock) data settles in.
 */
export function RestaurantDetailsSkeleton() {
  return (
    <div className="flex flex-col gap-12 pb-20 sm:gap-16">
      <Skeleton className="h-[46vh] min-h-[340px] w-full rounded-none sm:h-[60vh]" />

      <div className="relative z-10 mx-auto -mt-20 w-full max-w-5xl px-4 sm:-mt-28 sm:px-6">
        <div className="border-border/70 bg-card shadow-lift flex flex-col gap-6 rounded-[28px] border p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <Skeleton className="h-4 w-28 rounded-full" />
              <Skeleton className="h-6 w-40 rounded-full" />
            </div>
            <Skeleton className="h-11 w-full rounded-full sm:w-56" />
          </div>

          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-6 w-20 rounded-full" />
            ))}
          </div>

          <Skeleton className="h-24 w-full rounded-2xl" />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 sm:px-6">
        <Skeleton className="h-6 w-64 rounded-md" />
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-14 w-full rounded-2xl" />
          ))}
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6">
        <Skeleton className="h-6 w-48 rounded-md" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <RestaurantCardSkeleton />
          <RestaurantCardSkeleton />
          <RestaurantCardSkeleton />
        </div>
      </div>
    </div>
  )
}
