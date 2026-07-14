import type { NextFunction, Request, Response } from "express"
import type { AiSearchErrorResponse } from "../../src/types/ai-search"
import { ApiError } from "../lib/errors"

/**
 * Single place every route error flows through. Guarantees the API
 * always responds with the clean `AiSearchErrorResponse` shape and a
 * sensible status code — and never leaks a stack trace or crashes the
 * process — no matter what kind of error was thrown upstream.
 */
export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (error instanceof ApiError) {
    const body: AiSearchErrorResponse = {
      error: { code: error.code, message: error.message },
    }
    res.status(error.status).json(body)
    return
  }

  console.error("[api] Unhandled error:", error)
  const body: AiSearchErrorResponse = {
    error: {
      code: "INTERNAL_ERROR",
      message: "Something went wrong while processing the request.",
    },
  }
  res.status(500).json(body)
}

/** Catches requests to unknown routes with the same clean error shape. */
export function notFoundHandler(_req: Request, res: Response) {
  const body: AiSearchErrorResponse = {
    error: { code: "INVALID_REQUEST", message: "Route not found." },
  }
  res.status(404).json(body)
}
