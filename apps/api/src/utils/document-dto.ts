import type {
  CategorieFaculte,
  DocumentDetail,
  DocumentListItem,
  DocumentReaction,
  FormatDocument,
  StatutDocument,
  TypeDocument,
} from "shared";
import { apiPublicUrl } from "../config/env.js";

/**
 * Lignes Prisma attendues par les DTO (`include` de `documents-store.ts`).
 * Les types restent structurels pour être construits facilement en test.
 */
export type DocumentListRow = {
  id: number;
  titre: string;
  description: string | null;
  type: TypeDocument;
  format: FormatDocument;
  nbPages: number | null;
  anneeAcademique: string;
  fichierUrl: string;
  nbVues: number;
  nbTelechargements: number;
  noteMoyenne: { toNumber(): number } | number;
  statut: StatutDocument;
  dateUpload: Date;
  ue: {
    id: number;
    nom: string;
    semestre: {
      nom: string;
      niveau: {
        nom: string;
        filiere: {
          id: number;
          nom: string;
          faculte: {
            id: number;
            nom: string;
            categorie: CategorieFaculte;
            code: string;
          };
        };
      };
    };
  };
  uploader: { id: number; nom: string };
};

export type DocumentDetailRow = DocumentListRow & {
  tailleKo: number;
  langue: string;
  dateMiseAJour: Date;
  enseignant: { id: number; nom: string } | null;
  tags: { tag: { id: number; nom: string } }[];
};

/** Clé de stockage → URL publique d'aperçu, servie par `GET /files/...`. */
export function documentFileUrl(key: string): string {
  return `${apiPublicUrl}/files/${key}`;
}

/** URL de téléchargement (`Content-Disposition: attachment`). */
export function documentDownloadUrl(key: string): string {
  return `${apiPublicUrl}/files/download/${key}`;
}

function toNumber(value: DocumentListRow["noteMoyenne"]): number {
  return typeof value === "number" ? value : value.toNumber();
}

export function toDocumentListItem(
  row: DocumentListRow,
  estFavori: boolean,
): DocumentListItem {
  const { semestre } = row.ue;
  const { niveau } = semestre;
  const { filiere } = niveau;

  return {
    id: row.id,
    titre: row.titre,
    description: row.description,
    type: row.type,
    format: row.format,
    nbPages: row.nbPages,
    anneeAcademique: row.anneeAcademique,
    fichierUrl: documentFileUrl(row.fichierUrl),
    nbVues: row.nbVues,
    nbTelechargements: row.nbTelechargements,
    noteMoyenne: toNumber(row.noteMoyenne),
    statut: row.statut,
    estFavori,
    dateUpload: row.dateUpload.toISOString(),
    ue: { id: row.ue.id, nom: row.ue.nom },
    niveau: niveau.nom,
    semestre: semestre.nom,
    filiere: { id: filiere.id, nom: filiere.nom },
    faculte: {
      id: filiere.faculte.id,
      nom: filiere.faculte.nom,
      categorie: filiere.faculte.categorie,
      code: filiere.faculte.code,
    },
    uploader: { id: row.uploader.id, nom: row.uploader.nom },
  };
}

export type DocumentRemoval = { raison: string | null; dateAction: Date };

export function toDocumentDetail(
  row: DocumentDetailRow,
  estFavori: boolean,
  reaction: DocumentReaction,
  removal: DocumentRemoval | null = null,
): DocumentDetail {
  return {
    ...toDocumentListItem(row, estFavori),
    tailleKo: row.tailleKo,
    langue: row.langue,
    dateMiseAJour: row.dateMiseAJour.toISOString(),
    enseignant: row.enseignant
      ? { id: row.enseignant.id, nom: row.enseignant.nom }
      : null,
    tags: row.tags.map(({ tag }) => ({ id: tag.id, nom: tag.nom })),
    reaction,
    retrait:
      row.statut === "retire"
        ? {
            raison: removal?.raison ?? null,
            date: (removal?.dateAction ?? row.dateMiseAJour).toISOString(),
          }
        : null,
  };
}
