import { beforeEach, describe, expect, it } from "vitest";
import { MOCK_DOCUMENTS, resetMockDocuments } from "@/lib/mocks/documents";
import {
  countMockUnread,
  listMockNotifications,
  markAllMockNotificationsRead,
  markMockNotificationRead,
  resetMockNotifications,
} from "@/lib/mocks/notifications";
import { decideMockPendingDocument } from "@/lib/mocks/pending-documents";

describe("notifications mockées", () => {
  beforeEach(() => {
    resetMockNotifications();
    resetMockDocuments();
  });

  it("liste les notifications du compte, de la plus récente à la plus ancienne", () => {
    const page = listMockNotifications(1);

    expect(page.total).toBe(2);
    expect(page.data[0]?.type).toBe("document_retire");
    expect(page.data[0]).not.toHaveProperty("utilisateurId");
    expect(listMockNotifications(999).total).toBe(0);
  });

  it("marque une notification ou toutes comme lues", () => {
    expect(countMockUnread(1)).toBe(1);
    expect(markMockNotificationRead(1, 999)).toBe(false);
    expect(markMockNotificationRead(1, 1)).toBe(true);
    expect(countMockUnread(1)).toBe(0);

    resetMockNotifications();
    markAllMockNotificationsRead(1);
    expect(countMockUnread(1)).toBe(0);
  });

  it("prévient l'auteur quand son document est refusé, avec la raison", () => {
    const pending = MOCK_DOCUMENTS.find((doc) => doc.statut === "en_attente");
    if (!pending) throw new Error("Aucun document en attente.");

    decideMockPendingDocument({
      documentId: pending.id,
      moderator: { id: 424_242, role: "moderateur" },
      decision: "refuser",
      raison: "  Fichier illisible, merci de le renvoyer.  ",
    });

    const [latest] = listMockNotifications(pending.uploader.id).data;
    expect(latest).toMatchObject({
      type: "document_refuse",
      message: "Fichier illisible, merci de le renvoyer.",
      lien: `/documents/${pending.id}`,
      lue: false,
    });
  });
});
