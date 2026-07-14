import { env } from "../config/env"
import {
  InvalidAiResponseError,
  MissingApiKeyError,
  NetworkError,
  TimeoutError,
} from "../lib/errors"
import { buildKnownIdSet, buildPlaceContext } from "../lib/place-context"
import { buildSearchUserPrompt, SEARCH_SYSTEM_PROMPT } from "../lib/prompt"
import type { Place } from "../../src/types/place"
import type { AiRecommendation } from "../../src/types/ai-search"

interface GroqChatCompletionResponse {
  choices?: Array<{
    message?: {
      content?: string
    }
  }>
}

/** Raw shape we expect back from the model before validation/sanitizing. */
interface RawRecommendation {
  id?: unknown
  score?: unknown
  explanation?: unknown
}

function clampScore(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)))
}

/**
 * Parses and validates the model's JSON output, dropping anything that
 * doesn't look like a well-formed recommendation and — critically —
 * any id that doesn't exist in the local dataset, so a hallucinated
 * place can never reach the frontend even if the model ignores its
 * instructions.
 */
function parseAndValidate(
  rawContent: string,
  knownIds: Set<string>
): AiRecommendation[] {
  let parsed: unknown
  try {
    parsed = JSON.parse(rawContent)
  } catch {
    throw new InvalidAiResponseError("The AI response was not valid JSON.")
  }

  const list = Array.isArray(parsed)
    ? parsed
    : Array.isArray((parsed as { results?: unknown })?.results)
      ? (parsed as { results: unknown[] }).results
      : null

  if (!list) {
    throw new InvalidAiResponseError(
      "The AI response did not contain a results array."
    )
  }

  const recommendations: AiRecommendation[] = []

  for (const item of list as RawRecommendation[]) {
    if (!item || typeof item.id !== "string") continue
    if (!knownIds.has(item.id)) continue // never invent restaurants

    const score =
      typeof item.score === "number" && Number.isFinite(item.score)
        ? clampScore(item.score)
        : 75

    const explanation =
      typeof item.explanation === "string" && item.explanation.trim().length > 0
        ? item.explanation.trim()
        : "Recommended based on your search."

    recommendations.push({ id: item.id, score, explanation })
  }

  if (recommendations.length === 0) {
    throw new InvalidAiResponseError(
      "The AI response did not contain any recognized places."
    )
  }

  return recommendations.sort((a, b) => b.score - a.score)
}

/**
 * Calls Groq's OpenAI-compatible chat completions endpoint with
 * `llama-3.3-70b-versatile`, asking it to rank `places` — an
 * already-narrowed candidate shortlist from local retrieval (see
 * `server/lib/retrieval.ts`), never the full dataset — against the
 * free-text `query`. Only the minimal place fields
 * (`buildPlaceContext`) are sent for each candidate.
 */
export async function getAiRecommendations(
  query: string,
  places: Place[]
): Promise<AiRecommendation[]> {
  if (!env.groqApiKey) {
    throw new MissingApiKeyError()
  }

  const placeContext = buildPlaceContext(places)
  const knownIds = buildKnownIdSet(places)

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), env.groqTimeoutMs)

  let response: Response
  try {
    response = await fetch(env.groqApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.groqApiKey}`,
      },
      body: JSON.stringify({
        model: env.groqModel,
        temperature: 0.2,
        max_tokens: 2000,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SEARCH_SYSTEM_PROMPT },
          { role: "user", content: buildSearchUserPrompt(query, placeContext) },
        ],
      }),
      signal: controller.signal,
    })
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new TimeoutError()
    }
    throw new NetworkError(
      error instanceof Error ? error.message : "Network request failed."
    )
  } finally {
    clearTimeout(timeout)
  }

  if (!response.ok) {
    const body = await response.text().catch(() => "")
    throw new NetworkError(
      `Groq request failed with status ${response.status}: ${body.slice(0, 300)}`
    )
  }

  const payload = (await response.json()) as GroqChatCompletionResponse
  const content = payload.choices?.[0]?.message?.content

  if (!content) {
    throw new InvalidAiResponseError("The AI response had no content.")
  }

  return parseAndValidate(content, knownIds)
}
