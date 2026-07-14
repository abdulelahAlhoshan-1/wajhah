import { motion } from "framer-motion"
import { MapPin } from "lucide-react"
import { SearchBox } from "@/components/home/search-box"
import { DEFAULT_CITY } from "@/lib/constants"

/**
 * The landing page's opening statement — headline, supporting copy, and
 * the primary search entry point. Kept typographic and uncluttered.
 */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pt-24 pb-20 sm:px-6 sm:pt-32 sm:pb-28">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-9 text-center">
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="border-border bg-card text-foreground/70 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium"
        >
          <MapPin className="size-3.5" aria-hidden="true" />
          Now discovering {DEFAULT_CITY}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
          className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl"
        >
          Find your perfect place in Riyadh.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.12 }}
          className="text-muted-foreground max-w-xl text-lg leading-relaxed text-balance"
        >
          Describe your perfect outing in your own words. Wajhah understands
          both English and Arabic to help you discover restaurants and cafés
          that truly match your mood.
        </motion.p>

        <div className="mt-2 w-full">
          <SearchBox />
        </div>
      </div>
    </section>
  )
}
