import type { NextFunction, Request, Response } from "express"
import { PLACES } from "../../src/data/places"
import type { AiSearchResponse } from "../../src/types/ai-search"
import { env } from "../config/env"
import { ValidationError } from "../lib/errors"
import { selectCandidatePlaces } from "../lib/retrieval"
import { getAiRecommendations } from "../services/groq.service"

/** Validates the incoming search request body, throwing a clean 400 on failure. */
function readQuery(body: unknown): string {
  const query = (body as { query?: unknown } | null)?.query

  if (typeof query !== "string") {
    throw new ValidationError("`query` is required and must be a string.")
  }

  const trimmed = query.trim()
  if (trimmed.length === 0) {
    throw new ValidationError("`query` must not be empty.", "EMPTY_QUERY")
  }

  return trimmed
}

/**
 * `POST /api/search` — the only route the frontend calls for AI search.
 *
 * Retrieval happens locally first: `selectCandidatePlaces` cheaply
 * ranks the full dataset with the same deterministic keyword scorer
 * the frontend's local search uses, and only the top
 * `env.candidatePoolSize` places are ever sent to Groq. Llama's job is
 * strictly reasoning/ranking/explaining over that shortlist — it never
 * sees the full catalog.
 *
 * Any failure is passed to `next` so the shared error middleware can
 * turn it into a clean JSON error response (the frontend falls back to
 * local search whenever this route fails).
 */
export async function handleSearch(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const query = readQuery(req.body)
    const candidates = selectCandidatePlaces(
      query,
      PLACES,
      env.candidatePoolSize
    )
    const results = await getAiRecommendations(query, candidates)

    const responseBody: AiSearchResponse = {
      provider: "groq",
      query,
      results,
    }

    res.status(200).json(responseBody)
  } catch (error) {
    next(error)
  }
}
