import type { KeyboardEvent, MouseEvent } from "react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { Layers, MapPin, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PlaceIllustration } from "@/components/common/place-illustration"
import { PriceLevelIndicator } from "@/components/restaurant/price-level-indicator"
import { DEFAULT_CITY } from "@/lib/constants"
import { ROUTES } from "@/lib/routes"
import { cn } from "@/lib/utils"
import type { RankedPlace } from "@/types"

interface RestaurantCardProps {
  restaurant: RankedPlace
  index?: number
  onSimilarPlaces?: (restaurant: RankedPlace) => void
  className?: string
}

/**
 * A single AI search result. Image, identity, match score and
 * explanation, vibe tags, price tier, and two actions (Open Maps,
 * Similar Places) — everything the results grid needs,
 * reusable anywhere a ranked restaurant needs to be rendered. The card
 * itself is a click/keyboard-activatable link through to its details
 * page; the two action buttons stop propagation so they keep working
 * independently.
 */
export function RestaurantCard({
  restaurant,
  index = 0,
  onSimilarPlaces,
  className,
}: RestaurantCardProps) {
  const {
    id,
    name,
    category,
    cuisine,
    type,
    matchScore,
    aiExplanation,
    vibes,
    priceLevel,
    district,
    hiddenGem,
    mapsQuery,
  } = restaurant

  const navigate = useNavigate()

  function handleOpenDetails() {
    navigate(ROUTES.restaurant(id))
  }

  function handleCardKeyDown(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      handleOpenDetails()
    }
  }

  function handleOpenMaps(event: MouseEvent) {
    event.stopPropagation()
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`
    window.open(mapsUrl, "_blank", "noopener,noreferrer")
  }

  function handleSimilarPlaces(event: MouseEvent) {
    event.stopPropagation()
    if (onSimilarPlaces) {
      onSimilarPlaces(restaurant)
      return
    }
    // Details (and any other page without an in-page filter) must still
    // land on a working Similar Places view via a valid place id.
    navigate(ROUTES.similarPlaces(id))
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        ease: "easeOut",
        delay: Math.min(index * 0.06, 0.4),
      }}
      role="link"
      tabIndex={0}
      onClick={handleOpenDetails}
      onKeyDown={handleCardKeyDown}
      aria-label={`View details for ${name}`}
      className={cn(
        "group border-border/70 bg-card shadow-soft hover:shadow-lift focus-visible:ring-ring/50 flex h-full cursor-pointer flex-col overflow-hidden rounded-[24px] border transition-all duration-300 ease-out hover:-translate-y-1 focus-visible:ring-3 focus-visible:outline-none",
        className
      )}
    >
      <div className="relative aspect-[4/3] shrink-0 overflow-hidden">
        <PlaceIllustration
          category={category}
          cuisine={cuisine}
          type={type}
          className="transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span className="text-foreground shadow-soft rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold backdrop-blur-md dark:bg-black/60 dark:text-white">
            {category}
          </span>
          <span className="text-foreground shadow-soft flex shrink-0 items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold backdrop-blur-md dark:bg-black/60 dark:text-white">
            <Sparkles className="size-3.5 text-amber-500" aria-hidden="true" />
            {matchScore}% Match
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-semibold tracking-tight">{name}</h3>
            {hiddenGem && (
              <Badge className="shrink-0 rounded-full px-2.5 py-1 font-normal">
                Hidden gem
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-sm">
            {[district, DEFAULT_CITY].filter(Boolean).join(", ")}
          </p>
        </div>

        <div className="bg-muted/60 flex gap-2.5 rounded-2xl p-3.5">
          <Sparkles
            className="text-foreground/50 mt-0.5 size-4 shrink-0"
            aria-hidden="true"
          />
          <p className="text-foreground/80 text-sm leading-relaxed">
            {aiExplanation}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {vibes.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="rounded-full px-2.5 py-1 font-normal"
            >
              {tag}
            </Badge>
          ))}
        </div>

        <div className="border-border/70 mt-auto flex flex-col gap-3 border-t pt-4">
          <PriceLevelIndicator level={priceLevel} />

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-9 flex-1 gap-1.5 rounded-full"
              onClick={handleOpenMaps}
            >
              <MapPin className="size-3.5" aria-hidden="true" />
              Open Maps
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="h-9 flex-1 gap-1.5 rounded-full"
              onClick={handleSimilarPlaces}
            >
              <Layers className="size-3.5" aria-hidden="true" />
              Similar Places
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
