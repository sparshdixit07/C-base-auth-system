import type { ErrorRequestHandler, RequestHandler } from "express";
import { env } from "../config/env.js";

/** Error with an HTTP status that is safe to show to API clients. */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly fieldErrors?: Record<string, string>,
  ) {
    super(message);
  }
}

export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ error: "Route not found." });
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({
      error: err.message,
      ...(err.fieldErrors ? { fieldErrors: err.fieldErrors } : {}),
    });
    return;
  }

  // Malformed JSON body
  if (err?.type === "entity.parse.failed") {
    res.status(400).json({ error: "Request body must be valid JSON." });
    return;
  }

  // Unknown failure: log details server-side, send a generic message to the client.
  console.error("[error]", env.isProduction ? err?.message : err);
  res.status(500).json({ error: "Something went wrong. Please try again." });
};
