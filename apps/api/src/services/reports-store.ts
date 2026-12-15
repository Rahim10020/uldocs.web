/**
 * Accès aux données des signalements et des décisions de modération. Les
 * tests de routes remplacent ce module par des fonctions simulées.
 */
import type {
  ActionModeration,
  AuditAction,
  MotifSignalement,
  Role,
  SignalementDetail,
  SignalementListItem,
  StatutSignalement,
  StatutUtilisateur,
} from "shared";
import type { Prisma } from "../generated/prisma/client.js";
import { getPrisma, runTransaction } from "../lib/prisma.js";
import {
  reportDecisionNotifications,
  withoutSelf,
} from "../utils/notifications.js";

const documentSummary = {
  select: { id: true, titre: true, format: true, statut: true },
} as const;

const person = { select: { id: true, nom: true } } as const;

export type ReportFilters = {
  statut?: StatutSignalement;
  motif?: MotifSignalement;
};

export async function listReports(
  filters: ReportFilters,
  page: number,
  pageSize: number,
): Promise<{ items: SignalementListItem[]; total: number }> {
  const prisma = getPrisma();
  const where: Prisma.SignalementWhereInput = {
    ...(filters.statut ? { statut: filters.statut } : {}),
    ...(filters.motif ? { motif: filters.motif } : {}),
  };
  const [total, rows] = await Promise.all([
    prisma.signalement.count({ where }),
    prisma.signalement.findMany({
      where,
      orderBy: [{ dateSignalement: "desc" }, { id: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: { document: documentSummary, signaleur: person },
    }),
  ]);

  return {
    total,
    items: rows.map((row) => ({
      id: row.id,
      document: row.document,
      signaleur: row.signaleur,
      motif: row.motif,
      commentaire: row.commentaire,
      statut: row.statut,
      dateSignalement: row.dateSignalement.toISOString(),
    })),
  };
}

/** Détail, avec l'auteur du document (rôle et statut) pour les contrôles. */
export type ReportWithUploader = {
  detail: SignalementDetail;
  uploader: { id: number; role: Role; statut: StatutUtilisateur };
};

export async function findReport(
  id: number,
): Promise<ReportWithUploader | null> {
  const prisma = getPrisma();
  const row = await prisma.signalement.findUnique({
    where: { id },
    include: {
      document: {
        select: {
          id: true,
          titre: true,
          format: true,
          statut: true,
          dateUpload: true,
          nbVues: true,
          nbTelechargements: true,
          uploader: {
            select: { id: true, nom: true, role: true, statut: true },
          },
        },
      },
      signaleur: person,
      traitePar: person,
      action: { select: { action: true, raison: true, dateAction: true } },
    },
  });

  if (!row) {
    return null;
  }

  const previousReportsCount = await prisma.signalement.count({
    where: { documentId: row.documentId, id: { not: row.id } },
  });
  const { document } = row;

  return {
    uploader: {
      id: document.uploader.id,
      role: document.uploader.role,
      statut: document.uploader.statut,
    },
    detail: {
      id: row.id,
      document: {
        id: document.id,
        titre: document.titre,
        format: document.format,
        statut: document.statut,
        dateUpload: document.dateUpload.toISOString(),
        nbVues: document.nbVues,
        nbTelechargements: document.nbTelechargements,
        uploader: { id: document.uploader.id, nom: document.uploader.nom },
      },
      signaleur: row.signaleur,
      motif: row.motif,
      commentaire: row.commentaire,
      statut: row.statut,
      dateSignalement: row.dateSignalement.toISOString(),
      traitePar: row.traitePar,
      dateTraitement: row.dateTraitement?.toISOString() ?? null,
      action: row.action
        ? {
            action: row.action.action,
            raison: row.action.raison,
            dateAction: row.action.dateAction.toISOString(),
          }
        : null,
      previousReportsCount,
    },
  };
}

export type Decision = {
  reportId: number;
  moderatorId: number;
  /** `valider` : rejet du signalement, le document reste en ligne. */
  action: ActionModeration;
  raison: string;
  now: Date;
};

const PENDING: StatutSignalement[] = ["ouvert", "en_cours"];

/**
 * Applique une décision en une transaction : signalement, document, compte
 * de l'auteur, sessions, trace `MODERATION_ACTION` et journal d'audit.
 * Renvoie `false` si le signalement a déjà été traité entre-temps.
 */
export async function applyDecision(decision: Decision): Promise<boolean> {
  const { reportId, moderatorId, action, raison, now } = decision;

  return runTransaction(async (tx) => {
    const report = await tx.signalement.findUniqueOrThrow({
      where: { id: reportId },
      select: {
        documentId: true,
        document: {
          select: { id: true, titre: true, statut: true, uploaderId: true },
        },
      },
    });

    // Mise à jour conditionnelle : deux décisions simultanées sur le même
    // signalement ne peuvent pas aboutir toutes les deux.
    const { count } = await tx.signalement.updateMany({
      where: { id: reportId, statut: { in: PENDING } },
      data: {
        statut: action === "valider" ? "rejete" : "traite",
        traiteParId: moderatorId,
        dateTraitement: now,
      },
    });

    if (count !== 1) {
      return false;
    }

    const { documentId } = report;
    const uploaderId = report.document.uploaderId;
    const removesDocument =
      action === "retirer" || action === "suspendre" || action === "bannir";

    if (removesDocument) {
      await tx.document.update({
        where: { id: documentId },
        data: { statut: "retire" },
      });
    } else if (action === "valider" && report.document.statut === "signale") {
      await tx.document.update({
        where: { id: documentId },
        data: { statut: "valide" },
      });
    }

    if (action === "suspendre" || action === "bannir") {
      await tx.utilisateur.update({
        where: { id: uploaderId },
        data: { statut: action === "suspendre" ? "suspendu" : "supprime" },
      });
      // Suspension et bannissement ferment immédiatement les sessions.
      await tx.session.deleteMany({ where: { utilisateurId: uploaderId } });
    }

    const targetsUser =
      action === "avertir" || action === "suspendre" || action === "bannir";

    await tx.moderationAction.create({
      data: {
        moderateurId: moderatorId,
        signalementId: reportId,
        documentId,
        utilisateurCibleId: targetsUser ? uploaderId : null,
        action,
        raison,
        dateAction: now,
      },
    });

    const audits: {
      action: AuditAction;
      cibleType: "signalement" | "document" | "utilisateur";
      cibleId: number;
    }[] = [
      {
        action: "signalement_traite",
        cibleType: "signalement",
        cibleId: reportId,
      },
    ];

    if (removesDocument) {
      audits.push({
        action: "document_retire",
        cibleType: "document",
        cibleId: documentId,
      });
    }

    const userAudit: Partial<Record<ActionModeration, AuditAction>> = {
      avertir: "utilisateur_averti",
      suspendre: "utilisateur_suspendu",
      bannir: "utilisateur_banni",
    };
    const userAction = userAudit[action];

    if (userAction) {
      audits.push({
        action: userAction,
        cibleType: "utilisateur",
        cibleId: uploaderId,
      });
    }

    await tx.journalAudit.createMany({
      data: audits.map((entry) => ({
        ...entry,
        utilisateurId: moderatorId,
        details: raison,
        dateAction: now,
      })),
    });

    const notifications = withoutSelf(
      reportDecisionNotifications(action, report.document, raison),
      moderatorId,
    );

    if (notifications.length > 0) {
      await tx.notification.createMany({
        data: notifications.map((draft) => ({ ...draft, dateCreation: now })),
      });
    }

    return true;
  });
}
