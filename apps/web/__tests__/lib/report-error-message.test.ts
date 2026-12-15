import { describe, expect, it } from "vitest";
import { ApiError } from "@/lib/api/errors";
import {
  moderationErrorMessage,
  pendingDocumentErrorMessage,
  reportErrorMessage,
} from "@/lib/reports";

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

describe("moderationErrorMessage", () => {
  it.each([
    [
      409,
      "ALREADY_PROCESSED",
      "Ce signalement a déjà été traité. Recharge la page pour voir la décision.",
    ],
    [403, "FORBIDDEN", "Tu ne peux pas appliquer cette sanction à ce compte."],
    [
      409,
      "CONFLICT",
      "Ce compte ne peut plus recevoir cette sanction : il est déjà suspendu ou supprimé.",
    ],
    [404, "NOT_FOUND", "Ce signalement n'existe plus."],
    [400, "VALIDATION_ERROR", "Vérifie l'action choisie et la raison."],
  ])("traduit %i %s", (status, code, message) => {
    expect(
      moderationErrorMessage(new ApiError("texte API", status, code)),
    ).toBe(message);
  });

  it("n'affiche jamais le texte brut de l'API", () => {
    expect(moderationErrorMessage(new ApiError("stack trace", 500))).toBe(
      "La décision n'a pas pu être appliquée.",
    );
  });
});

describe("pendingDocumentErrorMessage", () => {
  it.each([
    [
      409,
      "ALREADY_PROCESSED",
      "Ce document a déjà été traité par un autre membre de l'équipe.",
    ],
    [
      403,
      "FORBIDDEN",
      "Un autre membre de l'équipe doit valider ton propre document.",
    ],
    [404, "NOT_FOUND", "Ce document n'existe plus."],
    [
      400,
      "VALIDATION_ERROR",
      "La raison doit contenir entre 10 et 1000 caractères.",
    ],
  ])("traduit %i %s", (status, code, message) => {
    expect(
      pendingDocumentErrorMessage(new ApiError("texte API", status, code)),
    ).toBe(message);
  });

  it("n'affiche jamais le texte brut de l'API", () => {
    expect(pendingDocumentErrorMessage(new ApiError("stack trace", 500))).toBe(
      "La décision n'a pas pu être enregistrée.",
    );
  });
});
