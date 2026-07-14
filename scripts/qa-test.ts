/**
 * End-to-end QA checks for search, similarity, maps, and dataset integrity.
 * Run with: npm run test:qa
 */
import { PLACES } from "../src/data/places"
import { INSPIRE_INTENTS, pickRandomInspireQuery } from "../src/data/inspire-intents"
import { findSimilarPlaces } from "../src/lib/search/similarity"
import { keywordSearchProvider } from "../src/lib/search/keyword-provider"
import { scorePlacesByKeywords } from "../src/lib/search/scoring"
import { selectCandidatePlaces } from "../server/lib/retrieval"
import { buildKnownIdSet } from "../server/lib/place-context"

function searchPlaces(query: string) {
  return keywordSearchProvider.search(query, PLACES)
}

function getAllRankedPlaces() {
  return keywordSearchProvider.search("", PLACES)
}

interface TestResult {
  name: string
  passed: boolean
  detail?: string
}

const results: TestResult[] = []

function test(name: string, fn: () => void) {
  try {
    fn()
    results.push({ name, passed: true })
  } catch (error) {
    results.push({
      name,
      passed: false,
      detail: error instanceof Error ? error.message : String(error),
    })
  }
}

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message)
}

// ---- Dataset integrity ----

test("Dataset has no duplicate ids", () => {
  const ids = PLACES.map((p) => p.id)
  assert(ids.length === new Set(ids).size, `Duplicate ids found (${ids.length} vs ${new Set(ids).size})`)
})

test("Every place has required fields", () => {
  for (const place of PLACES) {
    assert(place.name.trim().length > 0, `${place.id}: missing name`)
    assert(place.mapsQuery.trim().length > 0, `${place.id}: missing mapsQuery`)
    assert(place.type.trim().length > 0, `${place.id}: missing type`)
    assert(place.category.trim().length > 0, `${place.id}: missing category`)
    assert(place.cuisine.trim().length > 0, `${place.id}: missing cuisine`)
    assert(place.searchKeywords.length > 0, `${place.id}: missing searchKeywords`)
  }
})

test("Maps URLs are valid", () => {
  for (const place of PLACES) {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapsQuery)}`
    assert(url.includes("google.com/maps"), `${place.id}: invalid maps URL`)
    assert(place.mapsQuery.length > 3, `${place.id}: mapsQuery too short`)
  }
})

// ---- Inspire Me ----

test("Inspire Me has all curated intents", () => {
  const labels = INSPIRE_INTENTS.map((i) => i.label)
  for (const expected of [
    "Hidden Gem",
    "Cozy Coffee",
    "Pizza Night",
    "Date Night",
    "Family Dinner",
    "Breakfast",
    "Healthy Lunch",
    "Japanese Food",
    "Luxury Dining",
    "Dessert",
    "Surprise Me",
  ]) {
    assert(labels.includes(expected), `Missing intent: ${expected}`)
  }
})

test("Inspire Me returns a non-empty query", () => {
  for (let i = 0; i < 20; i++) {
    assert(pickRandomInspireQuery().trim().length > 0, "Empty inspire query")
  }
})

// ---- Search coverage ----

function countCategoryMatches(query: string, predicate: (place: (typeof PLACES)[0]) => boolean): number {
  return searchPlaces(query).filter(predicate).length
}

function countCatalogMatches(predicate: (place: (typeof PLACES)[0]) => boolean): number {
  return PLACES.filter(predicate).length
}

test("Coffee search discovers cafes", () => {
  const cafeCount = countCatalogMatches((p) => p.type === "cafe")
  const found = countCategoryMatches("coffee", (p) => p.type === "cafe")
  assert(found >= Math.min(cafeCount, 3), `Coffee found ${found}/${cafeCount} cafes`)
})

test("Burger search discovers burger restaurants", () => {
  const burgerCount = countCatalogMatches((p) => p.category.toLowerCase().includes("burger"))
  const found = countCategoryMatches("burger", (p) => p.category.toLowerCase().includes("burger"))
  assert(found >= Math.min(burgerCount, 3), `Burger found ${found}/${burgerCount} burger places`)
})

test("Pizza search discovers pizza restaurants", () => {
  const pizzaCount = countCatalogMatches((p) => p.category.toLowerCase().includes("pizza"))
  const found = countCategoryMatches("pizza", (p) => p.category.toLowerCase().includes("pizza"))
  assert(found === pizzaCount, `Pizza found ${found}/${pizzaCount} pizza places`)
})

test("Breakfast search discovers breakfast places", () => {
  const breakfastCount = countCatalogMatches(
    (p) =>
      p.category.toLowerCase().includes("breakfast") ||
      p.category.toLowerCase().includes("brunch") ||
      p.category.toLowerCase().includes("bakery") ||
      p.bestFor.some((b) => /breakfast|brunch/i.test(b))
  )
  const found = countCategoryMatches(
    "breakfast",
    (p) =>
      p.category.toLowerCase().includes("breakfast") ||
      p.category.toLowerCase().includes("brunch") ||
      p.category.toLowerCase().includes("bakery") ||
      p.bestFor.some((b) => /breakfast|brunch/i.test(b))
  )
  assert(found >= Math.min(breakfastCount, 3), `Breakfast found ${found}/${breakfastCount}`)
})

test("Dessert search discovers dessert places", () => {
  const dessertCount = countCatalogMatches(
    (p) => p.type === "dessert" || p.category.toLowerCase().includes("dessert")
  )
  const found = countCategoryMatches(
    "dessert",
    (p) => p.type === "dessert" || p.category.toLowerCase().includes("dessert")
  )
  assert(found >= Math.min(dessertCount, 3), `Dessert found ${found}/${dessertCount}`)
})

test("Japanese search discovers Japanese restaurants", () => {
  const japaneseCount = countCatalogMatches(
    (p) =>
      p.cuisine.toLowerCase().includes("japanese") ||
      p.category.toLowerCase().includes("japanese")
  )
  const found = countCategoryMatches(
    "japanese",
    (p) =>
      p.cuisine.toLowerCase().includes("japanese") ||
      p.category.toLowerCase().includes("japanese")
  )
  assert(found >= Math.min(japaneseCount, 3), `Japanese found ${found}/${japaneseCount}`)
})

test("Healthy search discovers healthy restaurants", () => {
  const healthyCount = countCatalogMatches((p) => p.cuisine.toLowerCase().includes("healthy"))
  const found = countCategoryMatches("healthy", (p) => p.cuisine.toLowerCase().includes("healthy"))
  assert(found === healthyCount, `Healthy found ${found}/${healthyCount}`)
})

test("Hidden Gem search discovers hidden gems", () => {
  const gemCount = countCatalogMatches((p) => p.hiddenGem)
  const found = countCategoryMatches("hidden gem", (p) => p.hiddenGem)
  assert(found >= Math.min(gemCount, 3), `Hidden gem found ${found}/${gemCount}`)
})

test("Fine dining search discovers fine dining restaurants", () => {
  const fineCount = countCatalogMatches((p) => p.category.toLowerCase().includes("fine dining"))
  const found = countCategoryMatches("fine dining", (p) =>
    p.category.toLowerCase().includes("fine dining")
  )
  assert(found >= Math.min(fineCount, 3), `Fine dining found ${found}/${fineCount}`)
})

test("Retrieval sends category matches to Groq shortlist", () => {
  const coffeeCandidates = selectCandidatePlaces("coffee cafe", PLACES, 25)
  const cafeInShortlist = coffeeCandidates.filter((p) => p.type === "cafe").length
  const totalCafes = PLACES.filter((p) => p.type === "cafe").length
  assert(
    cafeInShortlist >= Math.min(totalCafes, 8),
    `Retrieval only included ${cafeInShortlist}/${totalCafes} cafes`
  )
})

test("Local fallback returns results for all test queries", () => {
  for (const query of [
    "coffee",
    "burger",
    "pizza",
    "breakfast",
    "dessert",
    "japanese",
    "healthy",
    "hidden gem",
    "fine dining",
  ]) {
    const ranked = searchPlaces(query)
    assert(ranked.length > 0, `Local search returned nothing for "${query}"`)
  }
})

// ---- Similar Places ----

test("Similar Places never includes the source place", () => {
  for (const place of PLACES.slice(0, 10)) {
    const ranked = getAllRankedPlaces().find((p) => p.id === place.id)!
    const similar = findSimilarPlaces(ranked, getAllRankedPlaces())
    assert(!similar.some((s) => s.id === place.id), `${place.id}: included itself`)
  }
})

test("Similar Places returns at least 3 for well-populated categories", () => {
  const primeCut = PLACES.find((p) => p.id === "prime-cut")!
  const ranked = getAllRankedPlaces().find((p) => p.id === primeCut.id)!
  const similar = findSimilarPlaces(ranked, getAllRankedPlaces())
  assert(similar.length >= 3, `Prime Cut similar count: ${similar.length}`)
})

test("Similar Places uses multi-factor matching (not exact only)", () => {
  const myazu = PLACES.find((p) => p.id === "myazu")!
  const ranked = getAllRankedPlaces().find((p) => p.id === myazu.id)!
  const similar = findSimilarPlaces(ranked, getAllRankedPlaces())
  assert(similar.length >= 3, "Myazu should have Japanese fine dining alternatives")
  assert(
    similar.some((s) => s.id !== myazu.id && s.cuisine.toLowerCase().includes("japanese")),
    "Similar should include other Japanese places"
  )
})

// ---- AI safety ----

test("Known id set only contains dataset ids", () => {
  const known = buildKnownIdSet(PLACES)
  assert(known.size === PLACES.length, "Known id set size mismatch")
  for (const id of known) {
    assert(PLACES.some((p) => p.id === id), `Unknown id in set: ${id}`)
  }
})

test("Scoring ranks category matches above unrelated places", () => {
  const scored = scorePlacesByKeywords("burger", PLACES)
  const topBurger = scored.find((s) => s.place.category.toLowerCase().includes("burger"))
  const topNonBurger = scored.find(
    (s) => !s.place.category.toLowerCase().includes("burger") && s.place.type === "dessert"
  )
  assert(topBurger && topNonBurger, "Missing test places")
  assert(
    topBurger.matchScore > topNonBurger.matchScore,
    `Burger (${topBurger.matchScore}) should outrank dessert (${topNonBurger.matchScore})`
  )
})

// ---- Report ----

const passed = results.filter((r) => r.passed).length
const failed = results.filter((r) => !r.passed)

console.log("\n=== Wajhah QA Test Report ===\n")
for (const result of results) {
  const icon = result.passed ? "✓" : "✗"
  console.log(`${icon} ${result.name}${result.detail ? ` — ${result.detail}` : ""}`)
}
console.log(`\n${passed}/${results.length} passed`)

if (failed.length > 0) {
  process.exit(1)
}
