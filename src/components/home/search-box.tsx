import { useEffect, useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/common/spinner"
import { InspireMeButton } from "@/components/home/inspire-me-button"
import { SEARCH_EXAMPLE_PROMPTS, SEARCH_PLACEHOLDER_EXAMPLES } from "@/data"
import { ROUTES } from "@/lib/routes"
import { cn } from "@/lib/utils"

const PLACEHOLDER_ROTATION_MS = 3200

/**
 * The large natural-language search box at the heart of the landing page.
 * Submitting navigates to the discovery page with the entered query.
 */
export function SearchBox() {
  const [query, setQuery] = useState("")
  const [isFocused, setIsFocused] = useState(false)
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (query || isFocused) return
    const interval = window.setInterval(() => {
      setPlaceholderIndex(
        (index) => (index + 1) % SEARCH_PLACEHOLDER_EXAMPLES.length
      )
    }, PLACEHOLDER_ROTATION_MS)
    return () => window.clearInterval(interval)
  }, [query, isFocused])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSubmitting) return
    setIsSubmitting(true)
    window.setTimeout(() => {
      navigate(ROUTES.searchResults(query))
    }, 450)
  }

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        onSubmit={handleSubmit}
        className={cn(
          "shadow-card border-border/80 bg-card w-full max-w-2xl rounded-[26px] border p-2 transition-shadow duration-300 sm:p-2.5",
          isFocused && "shadow-lift border-border"
        )}
      >
        <div className="flex items-center gap-2 rounded-[20px] py-1 pr-1.5 pl-3.5 sm:pl-5">
          <Search
            className="text-muted-foreground size-5 shrink-0"
            aria-hidden="true"
          />

          <div className="relative min-w-0 flex-1">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              aria-label="Describe what you're craving"
              className="text-foreground h-12 w-full min-w-0 bg-transparent text-base outline-none sm:text-lg"
            />
            {query.length === 0 && (
              <div className="pointer-events-none absolute inset-0 flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={placeholderIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="text-muted-foreground truncate text-base sm:text-lg"
                  >
                    {SEARCH_PLACEHOLDER_EXAMPLES[placeholderIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            )}
          </div>

          <Button
            type="submit"
            size="icon-lg"
            disabled={isSubmitting}
            aria-label="Search"
            className="size-11 shrink-0 rounded-full"
          >
            {isSubmitting ? (
              <Spinner className="text-primary-foreground" />
            ) : (
              <ArrowRight className="size-4" />
            )}
          </Button>
        </div>
      </motion.form>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.28 }}
        className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4"
      >
        {SEARCH_EXAMPLE_PROMPTS.map((example, index) => (
          <span key={example} className="flex items-center gap-3">
            <span className="text-muted-foreground/70 text-xs">
              {example}
            </span>
            {index < SEARCH_EXAMPLE_PROMPTS.length - 1 && (
              <span
                className="text-muted-foreground/40 text-xs"
                aria-hidden="true"
              >
                &middot;
              </span>
            )}
          </span>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.36 }}
      >
        <InspireMeButton />
      </motion.div>
    </div>
  )
}
