/** Codes d'erreur du contrat d'API (`docs/api-contract.md`, section Erreurs). */
export type ApiErrorCode =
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

/** Erreur renvoyée par l'API (réelle ou mockée). */
export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

/** Vrai si `error` est une erreur d'API portant ce code. */
export function hasApiErrorCode(error: unknown, code: ApiErrorCode): boolean {
  return error instanceof ApiError && error.code === code;
}

/** Message affiché quand l'API limite les tentatives (`429 RATE_LIMITED`). */
export const RATE_LIMITED_MESSAGE =
  "Trop de tentatives. Réessaie dans quelques minutes.";
