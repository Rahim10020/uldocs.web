import { describe, expect, it } from "vitest";
import { ApiError } from "@/lib/api/errors";
import { reportErrorMessage } from "@/lib/reports";

describe("reportErrorMessage", () => {
  it.each([
    [
      409,
      "CONFLICT",
      "Tu as déjà signalé ce document. Il est en cours d'examen.",
    ],
    [403, "FORBIDDEN", "Tu ne peux pas signaler ton propre document."],
    [
      429,
      "RATE_LIMITED",
      "Trop de tentatives. Réessaie dans quelques minutes.",
    ],
    [404, "NOT_FOUND", "Ce document n'est plus disponible."],
  ])("traduit %i %s", (status, code, message) => {
    expect(reportErrorMessage(new ApiError("texte API", status, code))).toBe(
      message,
    );
  });

  it("n'affiche jamais le texte brut de l'API", () => {
    expect(reportErrorMessage(new ApiError("Erreur SQL", 500))).toBe(
      "Impossible d'envoyer le signalement pour le moment.",
    );
  });
});
