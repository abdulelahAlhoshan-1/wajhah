import { Link } from "react-router-dom"
import { Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PagePlaceholder } from "@/components/common/page-placeholder"
import { ROUTES } from "@/lib/routes"

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center gap-6">
      <PagePlaceholder
        icon={Compass}
        title="404 — Page not found"
        description="The page you're looking for doesn't exist or has moved."
      />
      <Button asChild>
        <Link to={ROUTES.home}>Back to home</Link>
      </Button>
    </div>
  )
}
