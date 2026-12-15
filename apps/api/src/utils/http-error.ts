/** Codes d'erreur du contrat (`docs/api-contract.md`, section Erreurs). */
export type ErrorCode =
  | "VALIDATION_ERROR"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "ALREADY_PROCESSED"
  | "PAYLOAD_TOO_LARGE"
  | "RATE_LIMITED"
  | "MAINTENANCE"
  | "INTERNAL_ERROR";

/** Erreur HTTP attendue, traduite telle quelle par le gestionnaire d'erreurs. */
export class HttpError extends Error {
  readonly status: number;
  readonly code: ErrorCode;

  constructor(status: number, code: ErrorCode, message: string) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.code = code;
  }
}

export const validationError = (message: string) =>
  new HttpError(400, "VALIDATION_ERROR", message);

export const unauthorized = (message = "Connexion requise.") =>
  new HttpError(401, "UNAUTHORIZED", message);

export const forbidden = (message = "Accès refusé.") =>
  new HttpError(403, "FORBIDDEN", message);

export const conflict = (message: string) =>
  new HttpError(409, "CONFLICT", message);
