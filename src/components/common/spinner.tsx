import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface SpinnerProps {
  className?: string
}

/**
 * Minimal reusable loading indicator. Used anywhere the UI needs to
 * signal a brief in-progress state (button loading, section loading, ...).
 */
export function Spinner({ className }: SpinnerProps) {
  return (
    <Loader2
      className={cn("size-4 animate-spin", className)}
      aria-hidden="true"
    />
  )
}
