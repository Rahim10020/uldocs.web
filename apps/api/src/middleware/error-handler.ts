import type { ErrorRequestHandler, RequestHandler } from "express";
import type { ErrorResponse } from "shared";
import { type ErrorCode, HttpError } from "../utils/http-error.js";

function send(
  res: Parameters<ErrorRequestHandler>[2],
  status: number,
  code: ErrorCode,
  error: string,
): void {
  const body: ErrorResponse = { ok: false, error, code };
  res.status(status).json(body);
}

/** Erreurs levées par `express.json()` (corps illisible ou trop gros). */
function bodyParserError(err: unknown): string | undefined {
  if (typeof err === "object" && err !== null && "type" in err) {
    return String((err as { type: unknown }).type);
  }

  return undefined;
}

export const notFoundHandler: RequestHandler = (_req, res) => {
  send(res, 404, "NOT_FOUND", "Ressource introuvable.");
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof HttpError) {
    send(res, err.status, err.code, err.message);
    return;
  }

  const parserError = bodyParserError(err);

  if (parserError === "entity.parse.failed") {
    send(
      res,
      400,
      "VALIDATION_ERROR",
      "Le corps de la requête n'est pas un JSON valide.",
    );
    return;
  }

  if (parserError === "entity.too.large") {
    send(res, 413, "PAYLOAD_TOO_LARGE", "Requête trop volumineuse.");
    return;
  }

  console.error(err);
  send(res, 500, "INTERNAL_ERROR", "Erreur serveur.");
};
