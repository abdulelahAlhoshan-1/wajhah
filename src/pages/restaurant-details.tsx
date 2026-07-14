import { useEffect, useMemo, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  CalendarCheck,
  CircleCheckBig,
  MapPin,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/common/section-heading"
import { PagePlaceholder } from "@/components/common/page-placeholder"
import { PlaceIllustration } from "@/components/common/place-illustration"
import {
  PriceLevelIndicator,
  RestaurantCard,
  RestaurantDetailsSkeleton,
} from "@/components/restaurant"
import { DEFAULT_CITY, DETAILS_LOADING_DURATION_MS } from "@/lib/constants"
import {
  findSimilarPlaces,
  getAiSummary,
  getAllRankedPlaces,
  getRankedPlaceById,
  getRecommendationReasons,
  getReservationInfo,
} from "@/lib/search"
import { ROUTES } from "@/lib/routes"
import type { RankedPlace } from "@/types"

const SIMILAR_PLACES_COUNT = 3

/**
 * A single restaurant's full details — hero, AI match/summary, vibe
 * tags, price + reservation info, "why we recommended this" reasons,
 * similar places and a Maps link. Everything here is derived from the
 * same mock dataset/ranking layer the search results page uses; no AI
 * or backend calls happen on this page.
 */
export function RestaurantDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [isLoading, setIsLoading] = useState(true)
  const [restaurant, setRestaurant] = useState<RankedPlace | undefined>()

  useEffect(() => {
    setIsLoading(true)
    window.scrollTo({ top: 0, behavior: "smooth" })

    const timeout = window.setTimeout(() => {
      setRestaurant(id ? getRankedPlaceById(id) : undefined)
      setIsLoading(false)
    }, DETAILS_LOADING_DURATION_MS)

    return () => window.clearTimeout(timeout)
  }, [id])

  const aiSummary = useMemo(
    () => (restaurant ? getAiSummary(restaurant) : ""),
    [restaurant]
  )

  const reasons = useMemo(
    () => (restaurant ? getRecommendationReasons(restaurant) : []),
    [restaurant]
  )

  const reservation = useMemo(
    () => (restaurant ? getReservationInfo(restaurant) : null),
    [restaurant]
  )

  const similarPlaces = useMemo(
    () =>
      restaurant
        ? findSimilarPlaces(restaurant, getAllRankedPlaces()).slice(
            0,
            SIMILAR_PLACES_COUNT
          )
        : [],
    [restaurant]
  )

  if (isLoading) {
    return <RestaurantDetailsSkeleton />
  }

  if (!restaurant || !reservation) {
    return (
      <div className="flex flex-col items-center gap-6 py-10">
        <PagePlaceholder
          icon={UtensilsCrossed}
          title="Restaurant not found"
          description="This place may have been removed, or the link you followed is incorrect."
        />
        <Button asChild className="rounded-full">
          <Link to={ROUTES.search}>Back to discovery</Link>
        </Button>
      </div>
    )
  }

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    restaurant.mapsQuery
  )}`

  return (
    <div className="flex flex-col gap-14 pb-20 sm:gap-20">
      <section className="relative h-[46vh] min-h-[340px] w-full overflow-hidden sm:h-[60vh]">
        <motion.div
          key={restaurant.id}
          initial={{ scale: 1.08, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="absolute inset-0 size-full"
        >
          <PlaceIllustration
            category={restaurant.category}
            cuisine={restaurant.cuisine}
            type={restaurant.type}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />

        <div className="absolute inset-x-0 top-0 p-4 sm:p-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <div className="mx-auto flex max-w-5xl flex-col gap-3">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
              className="flex flex-wrap items-center gap-2"
            >
              <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                {restaurant.category}
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                <Sparkles
                  className="size-3.5 text-amber-300"
                  aria-hidden="true"
                />
                {restaurant.matchScore}% AI Match
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              className="text-4xl font-semibold tracking-tight text-balance text-white sm:text-6xl"
            >
              {restaurant.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
              className="flex flex-wrap items-center gap-1.5 text-sm text-white/85 sm:text-base"
            >
              <MapPin className="size-4" aria-hidden="true" />
              {[restaurant.district, DEFAULT_CITY].filter(Boolean).join(", ")}
              {restaurant.hiddenGem && (
                <>
                  <span aria-hidden="true">•</span>
                  <span className="font-medium">Hidden gem</span>
                </>
              )}
            </motion.p>
          </div>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-20 w-full max-w-5xl px-4 sm:-mt-28 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
          className="border-border/70 bg-card shadow-lift flex flex-col gap-6 rounded-[28px] border p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <PriceLevelIndicator level={restaurant.priceLevel} />
              <span className="border-border/70 bg-muted/60 text-foreground/80 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium">
                <CalendarCheck className="size-3.5" aria-hidden="true" />
                {reservation.label}
              </span>
            </div>

            <Button
              asChild
              size="lg"
              className="w-full gap-2 rounded-full sm:w-auto"
            >
              <a href={mapsUrl} target="_blank" rel="noreferrer">
                <MapPin className="size-4" aria-hidden="true" />
                Open in Google Maps
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {restaurant.vibes.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="rounded-full px-3 py-1 font-normal"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="bg-muted/60 flex gap-3 rounded-2xl p-5">
            <Sparkles
              className="text-foreground/50 mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <p className="text-muted-foreground text-xs font-semibold tracking-[0.1em] uppercase">
                AI Summary
              </p>
              <p className="text-foreground/85 text-sm leading-relaxed sm:text-base">
                {aiSummary}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <section className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-4 sm:px-6">
        <SectionHeading
          align="left"
          eyebrow="AI insight"
          title="Why we recommended this place"
        />
        <div className="flex flex-col gap-3">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
                delay: Math.min(index * 0.06, 0.3),
              }}
              className="border-border/70 bg-card flex items-start gap-3 rounded-2xl border p-4 sm:p-5"
            >
              <span className="bg-foreground/5 text-foreground flex size-8 shrink-0 items-center justify-center rounded-full">
                <CircleCheckBig className="size-4.5" aria-hidden="true" />
              </span>
              <p className="text-foreground/85 pt-0.5 text-sm leading-relaxed sm:text-base">
                {reason}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {similarPlaces.length > 0 && (
        <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6">
          <SectionHeading
            align="left"
            eyebrow="More like this"
            title="Similar Places"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similarPlaces.map((place, index) => (
              <RestaurantCard key={place.id} restaurant={place} index={index} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
