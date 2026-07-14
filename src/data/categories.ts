import {
  Coffee,
  Sunrise,
  UtensilsCrossed,
  IceCreamCone,
  Users,
  Building2,
  Sandwich,
  Moon,
} from "lucide-react"
import type { Category } from "@/types"

/**
 * Popular dining categories shown on the landing page. Each `searchQuery`
 * is chosen to overlap strongly with that vertical's `category`/`type`/
 * `searchKeywords` in the local dataset (see `src/data/places.ts`), so
 * clicking a card runs a targeted search instead of a generic/empty one.
 */
export const CATEGORIES: Category[] = [
  {
    id: "cafes",
    title: "Cafés & Coffee",
    description: "Slow mornings and third-wave brews",
    icon: Coffee,
    searchQuery: "coffee cafe specialty coffee",
  },
  {
    id: "breakfast",
    title: "Breakfast & Brunch",
    description: "Easy starts, worth waking up for",
    icon: Sunrise,
    searchQuery: "breakfast brunch morning",
  },
  {
    id: "fine-dining",
    title: "Fine Dining",
    description: "Occasions that call for a reservation",
    icon: UtensilsCrossed,
    searchQuery: "fine dining upscale",
  },
  {
    id: "desserts",
    title: "Desserts & Sweets",
    description: "A little something after the meal",
    icon: IceCreamCone,
    searchQuery: "dessert sweets chocolate ice cream",
  },
  {
    id: "family",
    title: "Family Friendly",
    description: "Room for everyone, kids included",
    icon: Users,
    searchQuery: "family friendly",
  },
  {
    id: "rooftop",
    title: "Rooftop & Views",
    description: "Riyadh's skyline, best served warm",
    icon: Building2,
    searchQuery: "rooftop view skyline",
  },
  {
    id: "casual",
    title: "Fast & Casual",
    description: "Quick, good, no fuss required",
    icon: Sandwich,
    searchQuery: "fast casual burgers pizza quick",
  },
  {
    id: "late-night",
    title: "Late Night Eats",
    description: "For when the night runs long",
    icon: Moon,
    searchQuery: "late night",
  },
]
