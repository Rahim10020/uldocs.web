import { describe, expect, it } from "vitest";
import {
  accountNotification,
  documentNotification,
  reportDecisionNotifications,
  withoutSelf,
} from "../utils/notifications.js";

const DOC = { id: 7, titre: "Annale L1", uploaderId: 42 };
const RAISON = "Contenu hors sujet pour cette UE.";

describe("contenu des notifications", () => {
  it("prévient l'auteur d'un retrait avec la raison et un lien vers le document", () => {
    expect(documentNotification("document_retire", DOC, RAISON)).toEqual({
      utilisateurId: 42,
      type: "document_retire",
      titre: "Ton document « Annale L1 » a été retiré",
      message: RAISON,
      lien: "/documents/7",
    });
  });

  it("n'offre pas de lien vers un document supprimé", () => {
    expect(documentNotification("document_supprime", DOC, null).lien).toBe(
      null,
    );
  });

  it("décrit les changements de rôle et de statut du compte", () => {
    expect(
      accountNotification(
        { type: "role_modifie", role: "moderateur" },
        5,
        RAISON,
      ).titre,
    ).toBe("Tu fais maintenant partie de l'équipe de modération");
    expect(
      accountNotification({ type: "role_modifie", role: "etudiant" }, 5, RAISON)
        .titre,
    ).toBe("Tu ne fais plus partie de l'équipe de modération");
    expect(
      accountNotification({ type: "compte_reactive" }, 5, RAISON),
    ).toMatchObject({ lien: "/profil", message: RAISON });
  });

  it.each([
    ["valider", []],
    ["retirer", ["document_retire"]],
    ["avertir", ["avertissement"]],
    ["suspendre", ["document_retire", "compte_suspendu"]],
    ["bannir", []],
  ] as const)("décision %s → %j", (action, types) => {
    const drafts = reportDecisionNotifications(action, DOC, RAISON);
    expect(drafts.map((draft) => draft.type)).toEqual(types);
    expect(drafts.every((draft) => draft.utilisateurId === 42)).toBe(true);
    expect(drafts.every((draft) => draft.message === RAISON)).toBe(true);
  });

  it("ne notifie jamais l'auteur de l'action", () => {
    const drafts = reportDecisionNotifications("retirer", DOC, RAISON);
    expect(withoutSelf(drafts, 42)).toEqual([]);
    expect(withoutSelf(drafts, 1)).toHaveLength(1);
  });
});
