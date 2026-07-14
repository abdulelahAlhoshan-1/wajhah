import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface PagePlaceholderProps {
  icon: LucideIcon
  title: string
  description: string
}

/**
 * Temporary placeholder used while a page's real content is being built
 * incrementally. Confirms Tailwind, shadcn/ui, Framer Motion, and Lucide
 * are all wired correctly end-to-end.
 */
export function PagePlaceholder({
  icon: Icon,
  title,
  description,
}: PagePlaceholderProps) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-4 py-24 text-center sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex flex-col items-center gap-4"
      >
        <span className="bg-primary/10 text-primary flex size-14 items-center justify-center rounded-2xl">
          <Icon className="size-7" />
        </span>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h1>
        <p className="text-muted-foreground max-w-md">{description}</p>
      </motion.div>
    </div>
  )
}
