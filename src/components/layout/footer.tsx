import { MapPin } from "lucide-react"
import { APP_NAME, APP_NAME_AR } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="border-border/70 border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 text-sm sm:flex-row sm:px-6">
        <div className="flex items-center gap-2 font-medium">
          <span className="bg-foreground text-background flex size-6 items-center justify-center rounded-lg">
            <MapPin className="size-3.5" aria-hidden="true" />
          </span>
          <span>
            &copy; {new Date().getFullYear()} {APP_NAME} &mdash; {APP_NAME_AR}
          </span>
        </div>
        <p className="text-muted-foreground">
          Discover Riyadh, one recommendation at a time.
        </p>
      </div>
    </footer>
  )
}
