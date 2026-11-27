import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { HttpError } from "./errorHandler.js";

/** Validates req.body against a zod schema and replaces it with the parsed value. */
export function validateBody<T>(schema: ZodType<T>): RequestHandler {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body ?? {});
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return next(new HttpError(400, "Please correct the highlighted fields.", fieldErrors));
    }
    req.body = result.data;
    next();
  };
}
