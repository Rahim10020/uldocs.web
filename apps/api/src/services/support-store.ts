/**
 * Accès aux données du support : signalements de problème
 * (`SUPPORT_REPORT`) et demandes de retrait pour atteinte au droit d'auteur
 * (`DEMANDE_RETRAIT`).
 */
import type {
  ActionDemandeRetrait,
  StatutDemandeRetrait,
  SujetProblemeSupport,
} from "shared";
import { getPrisma, runTransaction } from "../lib/prisma.js";
import { documentNotification, withoutSelf } from "../utils/notifications.js";

export async function createProblemReport(data: {
  sujet: SujetProblemeSupport;
  details: string;
  email: string | null;
  documentUrl: string | null;
  utilisateurId: number | null;
}): Promise<void> {
  await getPrisma().supportReport.create({ data });
}

export type NewCopyrightReport = {
  nomComplet: string;
  email: string;
  documentUrl: string;
  titreDocument: string;
  message: string;
  preuveObjectKey: string | null;
  preuveNom: string | null;
  preuveTailleKo: number | null;
};

export async function createCopyrightReport(
  data: NewCopyrightReport,
): Promise<void> {
  await getPrisma().demandeRetrait.create({
    data: { ...data, certification: true },
  });
}

const reportSelect = {
  id: true,
  nomComplet: true,
  email: true,
  documentUrl: true,
  titreDocument: true,
  message: true,
  preuveObjectKey: true,
  preuveNom: true,
  statut: true,
  decision: true,
  raisonDecision: true,
  dateSoumission: true,
  dateTraitement: true,
  traitePar: { select: { id: true, nom: true } },
} as const;

export type CopyrightReportRow = {
  id: number;
  nomComplet: string;
  email: string;
  documentUrl: string;
  titreDocument: string;
  message: string;
  preuveObjectKey: string | null;
  preuveNom: string | null;
  statut: StatutDemandeRetrait;
  decision: ActionDemandeRetrait | null;
  raisonDecision: string | null;
  dateSoumission: Date;
  dateTraitement: Date | null;
  traitePar: { id: number; nom: string } | null;
};

export async function listCopyrightReports(
  statut: StatutDemandeRetrait | undefined,
  page: number,
  pageSize: number,
): Promise<{ items: CopyrightReportRow[]; total: number }> {
  const prisma = getPrisma();
  const where = statut ? { statut } : {};
  const [items, total] = await prisma.$transaction([
    prisma.demandeRetrait.findMany({
      where,
      select: reportSelect,
      orderBy: [{ dateSoumission: "desc" }, { id: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.demandeRetrait.count({ where }),
  ]);

  return { items, total };
}

export function findCopyrightReport(
  id: number,
): Promise<CopyrightReportRow | null> {
  return getPrisma().demandeRetrait.findUnique({
    where: { id },
    select: reportSelect,
  });
}

/** Le document existe-t-il (même supprimé ou retiré) ? */
export async function documentExists(id: number): Promise<boolean> {
  const found = await getPrisma().document.findUnique({
    where: { id },
    select: { id: true },
  });
  return found !== null;
}

export type CopyrightDecision = {
  reportId: number;
  adminId: number;
  decision: ActionDemandeRetrait;
  raison: string;
  /** Document UL Docs à retirer (`decision = "retirer"` et URL interne). */
  documentId: number | null;
  now: Date;
};

/**
 * Enregistre la décision en une transaction, une seule fois : `false` si la
 * demande n'est plus en attente. Un retrait retire aussi le document visé,
 * avec entrée d'audit et notification à son auteur.
 */
export async function decideCopyrightReport(
  decision: CopyrightDecision,
): Promise<boolean> {
  return runTransaction(async (tx) => {
    const { count } = await tx.demandeRetrait.updateMany({
      where: { id: decision.reportId, statut: "en_attente" },
      data: {
        statut: decision.decision === "retirer" ? "retiree" : "refusee",
        decision: decision.decision,
        raisonDecision: decision.raison,
        traiteParId: decision.adminId,
        dateTraitement: decision.now,
      },
    });

    if (count !== 1) {
      return false;
    }

    if (decision.documentId === null) {
      return true;
    }

    const document = await tx.document.findUnique({
      where: { id: decision.documentId },
      select: { id: true, titre: true, uploaderId: true, statut: true },
    });

    if (!document || document.statut === "retire") {
      return true;
    }

    await tx.document.update({
      where: { id: document.id },
      data: { statut: "retire" },
    });
    // Même trace qu'un retrait par signalement : la fiche du document en tire
    // la raison affichée à son auteur.
    await tx.moderationAction.create({
      data: {
        moderateurId: decision.adminId,
        documentId: document.id,
        action: "retirer",
        raison: decision.raison,
        dateAction: decision.now,
      },
    });
    await tx.journalAudit.create({
      data: {
        utilisateurId: decision.adminId,
        action: "document_retire",
        cibleType: "document",
        cibleId: document.id,
        details: `Retrait pour atteinte au droit d'auteur (demande n° ${decision.reportId}). Motif : ${decision.raison}`,
        dateAction: decision.now,
      },
    });

    const notifications = withoutSelf(
      [documentNotification("document_retire", document, decision.raison)],
      decision.adminId,
    );

    if (notifications.length > 0) {
      await tx.notification.createMany({
        data: notifications.map((draft) => ({
          ...draft,
          dateCreation: decision.now,
        })),
      });
    }

    return true;
  });
}
