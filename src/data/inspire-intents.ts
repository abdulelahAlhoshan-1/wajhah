/**
 * Curated search intents for the Inspire Me button. Each maps to a
 * natural-language query the existing AI search pipeline understands.
 */
export const INSPIRE_INTENTS = [
  { label: "Hidden Gem", query: "hidden gem local favorite undiscovered" },
  { label: "Cozy Coffee", query: "cozy quiet coffee cafe" },
  { label: "Pizza Night", query: "pizza italian pizzeria" },
  { label: "Date Night", query: "romantic date night dinner" },
  { label: "Family Dinner", query: "family friendly dinner" },
  { label: "Breakfast", query: "breakfast brunch morning" },
  { label: "Healthy Lunch", query: "healthy nutritious lunch" },
  { label: "Japanese Food", query: "japanese sushi ramen" },
  { label: "Luxury Dining", query: "fine dining luxury upscale" },
  { label: "Dessert", query: "dessert sweets ice cream chocolate" },
  { label: "Surprise Me", query: "surprise me something new" },
] as const

/** Picks a random intent query for Inspire Me. */
export function pickRandomInspireQuery(): string {
  const intent = INSPIRE_INTENTS[Math.floor(Math.random() * INSPIRE_INTENTS.length)]
  return intent.query
}
