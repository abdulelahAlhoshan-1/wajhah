import type { AiSearchErrorCode } from "../../src/types/ai-search"

/**
 * Base class for every error the API deliberately raises. Carries an
 * HTTP status and a stable machine-readable `code` so the error
 * middleware can always respond with clean, predictable JSON instead of
 * leaking stack traces or crashing the process.
 */
export class ApiError extends Error {
  readonly status: number
  readonly code: AiSearchErrorCode

  constructor(status: number, code: AiSearchErrorCode, message: string) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.code = code
  }
}

export class ValidationError extends ApiError {
  constructor(message: string, code: AiSearchErrorCode = "INVALID_REQUEST") {
    super(400, code, message)
    this.name = "ValidationError"
  }
}

export class MissingApiKeyError extends ApiError {
  constructor() {
    super(
      503,
      "MISSING_API_KEY",
      "GROQ_API_KEY is not configured on the server."
    )
    this.name = "MissingApiKeyError"
  }
}

export class TimeoutError extends ApiError {
  constructor(message = "The AI request timed out.") {
    super(504, "TIMEOUT", message)
    this.name = "TimeoutError"
  }
}

export class InvalidAiResponseError extends ApiError {
  constructor(message = "The AI returned an unusable response.") {
    super(502, "INVALID_AI_RESPONSE", message)
    this.name = "InvalidAiResponseError"
  }
}

export class NetworkError extends ApiError {
  constructor(message = "Could not reach the AI provider.") {
    super(502, "NETWORK_ERROR", message)
    this.name = "NetworkError"
  }
}
