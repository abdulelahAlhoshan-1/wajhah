import { Link } from "react-router-dom"
import { MapPin } from "lucide-react"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { Button } from "@/components/ui/button"
import { ROUTES } from "@/lib/routes"
import { APP_NAME } from "@/lib/constants"

export function Header() {
  return (
    <header className="border-border/70 bg-background sticky top-0 z-50 w-full border-b">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to={ROUTES.home}
          className="flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <span className="bg-foreground text-background flex size-8 items-center justify-center rounded-xl">
            <MapPin className="size-4" aria-hidden="true" />
          </span>
          <span className="text-base">{APP_NAME}</span>
        </Link>

        <nav className="text-foreground/70 hidden items-center gap-8 text-sm font-medium sm:flex">
          <a
            href="#categories"
            className="hover:text-foreground transition-colors"
          >
            Categories
          </a>
          <Link
            to={ROUTES.search}
            className="hover:text-foreground transition-colors"
          >
            Discover
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            asChild
            size="sm"
            className="hidden rounded-full px-4 sm:inline-flex"
          >
            <Link to={ROUTES.search}>Get started</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
