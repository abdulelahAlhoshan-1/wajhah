import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { SectionHeading } from "@/components/common/section-heading"
import { CategoryCard } from "@/components/home/category-card"
import { CategoryCardSkeleton } from "@/components/home/category-card-skeleton"
import { CATEGORIES } from "@/data"

const SKELETON_DURATION_MS = 650

/**
 * Popular categories grid. Briefly renders skeleton tiles on mount to
 * demonstrate a proper loading state before the real content settles in.
 */
export function CategoriesSection() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timeout = window.setTimeout(
      () => setIsLoading(false),
      SKELETON_DURATION_MS
    )
    return () => window.clearTimeout(timeout)
  }, [])

  return (
    <section id="categories" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading
          eyebrow="Explore Categories"
          title="Popular categories"
          description="Not sure what to search for? Start with a category and let a place find you."
        />

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="skeleton"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {CATEGORIES.map((category) => (
                <CategoryCardSkeleton key={category.id} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {CATEGORIES.map((category, index) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  index={index}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
