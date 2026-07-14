import { Skeleton } from "@/components/ui/skeleton"

/**
 * Loading placeholder shown briefly for each category tile while the
 * section settles in, matching the real card's proportions exactly.
 */
export function CategoryCardSkeleton() {
  return (
    <div className="border-border/70 bg-card flex h-full flex-col justify-between gap-5 rounded-[20px] border p-6">
      <div className="flex items-start justify-between">
        <Skeleton className="size-11 rounded-2xl" />
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-2/3 rounded-md" />
        <Skeleton className="h-3.5 w-5/6 rounded-md" />
      </div>
    </div>
  )
}
