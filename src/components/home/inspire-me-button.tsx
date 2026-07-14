import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { pickRandomInspireQuery } from "@/data/inspire-intents"
import { ROUTES } from "@/lib/routes"

/** Triggers a real AI search with a randomly chosen curated intent. */
export function InspireMeButton() {
  const navigate = useNavigate()

  function handleClick() {
    const query = pickRandomInspireQuery()
    navigate(ROUTES.searchResults(query))
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      onClick={handleClick}
      className="h-11 rounded-full px-5"
    >
      Inspire Me
    </Button>
  )
}
