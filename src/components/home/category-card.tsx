import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import type { Category } from "@/types"
import { ROUTES } from "@/lib/routes"

interface CategoryCardProps {
  category: Category
  index: number
}

/**
 * A single browsable category tile. Links to the discovery page with
 * this category's `searchQuery` pre-filled, so results run through the
 * same search flow as the search bar (local retrieval + AI ranking)
 * scoped to that category, instead of the generic/empty results.
 */
export function CategoryCard({ category, index }: CategoryCardProps) {
  const Icon = category.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
    >
      <Link
        to={ROUTES.searchResults(category.searchQuery)}
        className="group shadow-soft hover:shadow-lift focus-visible:ring-ring/50 border-border/70 bg-card hover:border-border relative flex h-full flex-col justify-between gap-5 rounded-[20px] border p-6 transition-all duration-300 ease-out hover:-translate-y-1 focus-visible:ring-3 focus-visible:outline-none"
      >
        <div className="flex items-start justify-between">
          <span className="bg-muted text-foreground group-hover:bg-foreground group-hover:text-background flex size-11 items-center justify-center rounded-2xl transition-colors">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <ArrowUpRight className="text-muted-foreground size-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-base font-semibold tracking-tight">
            {category.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {category.description}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
