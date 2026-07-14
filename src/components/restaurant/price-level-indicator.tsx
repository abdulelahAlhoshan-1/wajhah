import type { PriceLevel } from "@/types"
import { cn } from "@/lib/utils"

/** Human-readable label for each price tier, shared with anywhere a restaurant's price needs to be described in copy (e.g. AI reasons). */
export const PRICE_LABELS: Record<PriceLevel, string> = {
  1: "Budget",
  2: "Moderate",
  3: "Upscale",
  4: "Luxury",
}

interface PriceLevelIndicatorProps {
  level: PriceLevel
  className?: string
}

/**
 * Small reusable indicator for a restaurant's relative price tier —
 * four dots (filled up to `level`) plus a short label, e.g. "Upscale".
 */
export function PriceLevelIndicator({
  level,
  className,
}: PriceLevelIndicatorProps) {
  return (
    <div
      className={cn("flex items-center gap-1.5", className)}
      aria-label={`Price level: ${PRICE_LABELS[level]}`}
    >
      <div className="flex items-center gap-0.5">
        {([1, 2, 3, 4] as const).map((tier) => (
          <span
            key={tier}
            aria-hidden="true"
            className={cn(
              "size-1.5 rounded-full transition-colors",
              tier <= level ? "bg-foreground" : "bg-foreground/15"
            )}
          />
        ))}
      </div>
      <span className="text-muted-foreground text-xs font-medium">
        {PRICE_LABELS[level]}
      </span>
    </div>
  )
}
