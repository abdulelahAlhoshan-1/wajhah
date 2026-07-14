import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Sparkles } from "lucide-react"
import {
  SEARCH_LOADING_DURATION_MS,
  SEARCH_STATUS_MESSAGES,
} from "@/lib/constants"
import { cn } from "@/lib/utils"

interface SearchLoadingProps {
  className?: string
}

const MESSAGE_INTERVAL_MS =
  SEARCH_LOADING_DURATION_MS / SEARCH_STATUS_MESSAGES.length

/**
 * Premium "AI is thinking" experience shown instead of a plain spinner
 * while a search resolves. Cycles through status messages over
 * `SEARCH_LOADING_DURATION_MS` alongside a pulsing orb and a progress
 * bar bound to the same duration, so it always reads as purposeful
 * rather than an indefinite spin.
 */
export function SearchLoading({ className }: SearchLoadingProps) {
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    setMessageIndex(0)
    const interval = window.setInterval(() => {
      setMessageIndex((index) =>
        Math.min(index + 1, SEARCH_STATUS_MESSAGES.length - 1)
      )
    }, MESSAGE_INTERVAL_MS)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center gap-6 px-6 py-16 text-center",
        className
      )}
    >
      <div className="relative flex size-20 items-center justify-center">
        <motion.span
          className="bg-foreground/10 absolute inset-0 rounded-full"
          animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          className="bg-foreground/10 absolute inset-1.5 rounded-full"
          animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0.1, 0.6] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.25,
          }}
        />
        <motion.span
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="bg-foreground text-background shadow-lift relative flex size-12 items-center justify-center rounded-full"
        >
          <motion.span
            animate={{ rotate: [0, 15, -10, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles className="size-5" aria-hidden="true" />
          </motion.span>
        </motion.span>
      </div>

      <div className="flex h-6 items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={messageIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="text-foreground text-base font-medium tracking-tight"
          >
            {SEARCH_STATUS_MESSAGES[messageIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="bg-muted h-1 w-48 overflow-hidden rounded-full">
        <motion.div
          className="bg-foreground h-full rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{
            duration: SEARCH_LOADING_DURATION_MS / 1000,
            ease: "linear",
          }}
        />
      </div>
    </div>
  )
}
