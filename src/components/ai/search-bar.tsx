import { useEffect, useState, type FormEvent } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SearchBarProps {
  defaultValue?: string
  onSubmit: (query: string) => void
  isLoading?: boolean
  autoFocus?: boolean
  placeholder?: string
  className?: string
}

/**
 * Compact natural-language search bar used to (re)run a search from the
 * results page. Purely presentational/navigational — actual ranking is
 * handled by whatever mock (and later, real) search function the caller
 * wires up via `onSubmit`.
 */
export function SearchBar({
  defaultValue = "",
  onSubmit,
  isLoading = false,
  autoFocus = false,
  placeholder = "Describe what you're craving...",
  className,
}: SearchBarProps) {
  const [value, setValue] = useState(defaultValue)

  useEffect(() => {
    setValue(defaultValue)
  }, [defaultValue])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = value.trim()
    if (!trimmed || isLoading) return
    onSubmit(trimmed)
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      onSubmit={handleSubmit}
      className={cn(
        "shadow-card border-border/80 bg-card focus-within:shadow-lift flex w-full items-center gap-2 rounded-full border p-1.5 pr-1.5 pl-4 transition-shadow duration-300",
        className
      )}
    >
      <Search
        className="text-muted-foreground size-4.5 shrink-0"
        aria-hidden="true"
      />
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        aria-label="Describe what you're craving"
        className="text-foreground h-10 w-full min-w-0 bg-transparent text-base outline-none"
      />
      <Button
        type="submit"
        size="icon-lg"
        disabled={isLoading || value.trim().length === 0}
        aria-label="Search"
        className="size-9 shrink-0 rounded-full"
      >
        <motion.span
          animate={isLoading ? { opacity: [1, 0.4, 1] } : { opacity: 1 }}
          transition={
            isLoading
              ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
              : undefined
          }
          className="inline-flex"
        >
          <ArrowRight className="size-4" />
        </motion.span>
      </Button>
    </motion.form>
  )
}
