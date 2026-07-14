import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { SearchX, X } from "lucide-react"
import { toast } from "sonner"
import { SearchBar, SearchLoading } from "@/components/ai"
import { RestaurantCard, RestaurantCardSkeleton } from "@/components/restaurant"
import { SEARCH_LOADING_DURATION_MS } from "@/lib/constants"
import {
  findSimilarPlaces,
  getAllRankedPlaces,
  getRankedPlaceById,
  searchPlacesWithAi,
} from "@/lib/search"
import { cn } from "@/lib/utils"
import type { RankedPlace } from "@/types"

const SKELETON_COUNT = 6

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeQuery = searchParams.get("q") ?? ""
  const similarId = searchParams.get("similar")

  const [isLoading, setIsLoading] = useState(true)
  const [results, setResults] = useState<RankedPlace[]>([])
  const [similarTo, setSimilarTo] = useState<RankedPlace | null>(null)

  useEffect(() => {
    let cancelled = false

    setIsLoading(true)

    // Runs the real (AI, with local fallback) search alongside a minimum
    // delay so the premium "AI is thinking" experience always gets to
    // play out, whether the network responds instantly or takes a beat.
    const minDelay = new Promise((resolve) =>
      window.setTimeout(resolve, SEARCH_LOADING_DURATION_MS)
    )

    Promise.all([searchPlacesWithAi(activeQuery), minDelay]).then(
      ([ranked]) => {
        if (cancelled) return
        setResults(ranked)
        setIsLoading(false)
      }
    )

    return () => {
      cancelled = true
    }
  }, [activeQuery])

  // Apply / clear Similar Places from the URL so it works when arriving
  // from details (or any other page) with only a place id.
  useEffect(() => {
    if (!similarId) {
      setSimilarTo(null)
      return
    }
    const place = getRankedPlaceById(similarId)
    setSimilarTo(place ?? null)
  }, [similarId])

  function handleSearchSubmit(query: string) {
    const next = new URLSearchParams()
    if (query.trim()) next.set("q", query.trim())
    setSearchParams(next)
  }

  function handleSimilarPlaces(place: RankedPlace) {
    setSimilarTo(place)
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.set("similar", place.id)
      return next
    })
    toast(`Showing places similar to ${place.name}`)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function clearSimilarFilter() {
    setSimilarTo(null)
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.delete("similar")
      return next
    })
  }

  const displayedResults = similarTo
    ? findSimilarPlaces(similarTo, getAllRankedPlaces())
    : results

  const heading = activeQuery
    ? `Results for "${activeQuery}"`
    : "Popular picks near you"

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col gap-6">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <SearchBar
            defaultValue={activeQuery}
            onSubmit={handleSearchSubmit}
            isLoading={isLoading}
          />
        </motion.div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            {isLoading ? "Finding your matches..." : heading}
          </h1>

          {!isLoading && (
            <p className="text-muted-foreground text-sm">
              {displayedResults.length}{" "}
              {displayedResults.length === 1 ? "place" : "places"} matched
            </p>
          )}
        </div>

        {similarTo && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-border/70 bg-card flex w-fit items-center gap-2 rounded-full border py-1.5 pr-1.5 pl-4 text-sm"
          >
            Similar to <span className="font-semibold">{similarTo.name}</span>
            <button
              type="button"
              onClick={clearSimilarFilter}
              aria-label="Clear similar places filter"
              className="hover:bg-muted flex size-6 shrink-0 items-center justify-center rounded-full transition-colors"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </div>

      <div className="relative">
        <div
          className={cn(
            "grid grid-cols-1 gap-6 transition-all duration-300 sm:grid-cols-2 lg:grid-cols-3",
            isLoading && "pointer-events-none opacity-70 blur-[2px]"
          )}
        >
          {isLoading
            ? Array.from({ length: SKELETON_COUNT }).map((_, index) => (
                <RestaurantCardSkeleton key={index} />
              ))
            : displayedResults.map((restaurant, index) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  index={index}
                  onSimilarPlaces={handleSimilarPlaces}
                />
              ))}
        </div>

        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="bg-background/70 border-border/60 shadow-lift rounded-[28px] border backdrop-blur-md">
                <SearchLoading />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!isLoading && displayedResults.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-4 py-24 text-center"
          >
            <span className="bg-muted text-muted-foreground flex size-14 items-center justify-center rounded-2xl">
              <SearchX className="size-6" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-semibold tracking-tight">
              {similarTo ? "No similar places found" : "No matches found"}
            </h2>
            <p className="text-muted-foreground max-w-sm">
              {similarTo
                ? "We couldn't find reasonable alternatives for this place in our catalog."
                : "Try describing the mood, budget, or occasion differently — a little detail goes a long way."}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
