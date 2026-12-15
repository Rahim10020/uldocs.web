import { describe, expect, it } from "vitest";
import { ApiError } from "@/lib/api/errors";
import {
  copyrightDecisionErrorMessage,
  copyrightReportErrorMessage,
} from "@/lib/copyright";
import { problemReportErrorMessage } from "@/lib/support";

const error = (
  status: number,
  code: ConstructorParameters<typeof ApiError>[2],
) => new ApiError("texte brut de l'API", status, code);

describe("messages d'erreur du support (par code, jamais le texte brut)", () => {
  it("signalement de problème", () => {
    expect(problemReportErrorMessage(error(429, "RATE_LIMITED"))).toMatch(
      /trop de tentatives/i,
    );
    expect(problemReportErrorMessage(error(400, "VALIDATION_ERROR"))).toMatch(
      /Vérifie le formulaire/,
    );
    expect(problemReportErrorMessage(new Error("réseau"))).toBe(
      "Impossible d’envoyer le signalement pour le moment.",
    );
  });

  it("demande de retrait", () => {
    expect(copyrightReportErrorMessage(error(413, "PAYLOAD_TOO_LARGE"))).toBe(
      "La preuve ne peut pas dépasser 10 Mo.",
    );
    expect(copyrightReportErrorMessage(error(400, "VALIDATION_ERROR"))).toMatch(
      /PDF, JPG ou PNG/,
    );
    expect(
      copyrightReportErrorMessage(error(500, "INTERNAL_ERROR")),
    ).not.toContain("texte brut");
  });

  it("décision admin", () => {
    expect(
      copyrightDecisionErrorMessage(error(409, "ALREADY_PROCESSED")),
    ).toMatch(/déjà été traitée/);
    expect(copyrightDecisionErrorMessage(error(404, "NOT_FOUND"))).toMatch(
      /n’existe pas sur UL Docs/,
    );
  });
});
