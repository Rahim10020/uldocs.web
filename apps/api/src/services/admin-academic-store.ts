/**
 * Écritures de l'arborescence académique (administration). Les tests de
 * routes remplacent ce module par des fonctions simulées.
 */
import type {
  AdminFaculteTree,
  CategorieFaculte,
  NiveauScolarite,
} from "shared";
import { SEMESTRES_PAR_NIVEAU } from "shared";
import { Prisma } from "../generated/prisma/client.js";
import { getPrisma, runTransaction } from "../lib/prisma.js";
import { buildAdminTree } from "../utils/admin-academic-tree.js";
import { getAcademicTree } from "./academic-service.js";

/** Nom ou code déjà pris (contrainte d'unicité). */
export class DuplicateError extends Error {}

/** Référence restante qui empêche une suppression (clé étrangère). */
export class BlockedError extends Error {}

function translate(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      throw new DuplicateError();
    }
    if (error.code === "P2003") {
      throw new BlockedError();
    }
  }
  throw error;
}

async function guarded<T>(work: () => Promise<T>): Promise<T> {
  try {
    return await work();
  } catch (error) {
    translate(error);
  }
}

const countMap = (rows: { key: number | null; total: number }[]) =>
  new Map(
    rows
      .filter((row) => row.key !== null)
      .map((row) => [row.key as number, row.total]),
  );

/** Arbre complet avec compteurs (documents de tous statuts, supprimés compris). */
export async function loadAdminTree(): Promise<AdminFaculteTree> {
  const prisma = getPrisma();
  const [tree, documents, byFaculte, byFiliere, byNiveau] = await Promise.all([
    getAcademicTree(),
    prisma.document.groupBy({ by: ["ueId"], _count: { _all: true } }),
    prisma.utilisateur.groupBy({ by: ["faculteId"], _count: { _all: true } }),
    prisma.utilisateur.groupBy({ by: ["filiereId"], _count: { _all: true } }),
    prisma.utilisateur.groupBy({ by: ["niveauId"], _count: { _all: true } }),
  ]);

  return buildAdminTree(tree, {
    documentsByUe: countMap(
      documents.map((row) => ({ key: row.ueId, total: row._count._all })),
    ),
    usersByFaculte: countMap(
      byFaculte.map((row) => ({ key: row.faculteId, total: row._count._all })),
    ),
    usersByFiliere: countMap(
      byFiliere.map((row) => ({ key: row.filiereId, total: row._count._all })),
    ),
    usersByNiveau: countMap(
      byNiveau.map((row) => ({ key: row.niveauId, total: row._count._all })),
    ),
  });
}

/* ---------- Lectures ciblées ---------- */

export function findFaculte(id: number) {
  return getPrisma().faculte.findUnique({
    where: { id },
    select: { id: true, nom: true },
  });
}

export function findFiliere(id: number) {
  return getPrisma().filiere.findUnique({
    where: { id },
    select: { id: true, faculteId: true },
  });
}

export function findNiveau(id: number) {
  return getPrisma().niveau.findUnique({
    where: { id },
    select: { id: true, nom: true, filiereId: true },
  });
}

export function findSemestre(id: number) {
  return getPrisma().semestre.findUnique({
    where: { id },
    select: { id: true, nom: true, niveauId: true },
  });
}

export function findUe(id: number) {
  return getPrisma().uE.findUnique({
    where: { id },
    select: { id: true, semestreId: true },
  });
}

/** Une structure porte déjà ce nom ou ce code (sans tenir compte de la casse). */
export async function faculteTaken(
  field: "nom" | "code",
  value: string,
  exceptId?: number,
): Promise<boolean> {
  const found = await getPrisma().faculte.findFirst({
    where: {
      [field]: { equals: value, mode: "insensitive" },
      ...(exceptId ? { NOT: { id: exceptId } } : {}),
    },
    select: { id: true },
  });
  return found !== null;
}

export async function filiereNameTaken(
  faculteId: number,
  nom: string,
  exceptId?: number,
): Promise<boolean> {
  const found = await getPrisma().filiere.findFirst({
    where: {
      faculteId,
      nom: { equals: nom, mode: "insensitive" },
      ...(exceptId ? { NOT: { id: exceptId } } : {}),
    },
    select: { id: true },
  });
  return found !== null;
}

export async function niveauTaken(
  filiereId: number,
  nom: string,
  exceptId?: number,
): Promise<boolean> {
  const found = await getPrisma().niveau.findFirst({
    where: { filiereId, nom, ...(exceptId ? { NOT: { id: exceptId } } : {}) },
    select: { id: true },
  });
  return found !== null;
}

export async function semestreTaken(
  niveauId: number,
  nom: string,
  exceptId?: number,
): Promise<boolean> {
  const found = await getPrisma().semestre.findFirst({
    where: { niveauId, nom, ...(exceptId ? { NOT: { id: exceptId } } : {}) },
    select: { id: true },
  });
  return found !== null;
}

export async function ueNameTaken(
  semestreId: number,
  nom: string,
  exceptId?: number,
): Promise<boolean> {
  const found = await getPrisma().uE.findFirst({
    where: {
      semestreId,
      nom: { equals: nom, mode: "insensitive" },
      ...(exceptId ? { NOT: { id: exceptId } } : {}),
    },
    select: { id: true },
  });
  return found !== null;
}

/* ---------- Ce qui bloque une suppression ---------- */

export async function faculteBlockers(id: number) {
  const prisma = getPrisma();
  const [filieres, utilisateurs, enseignants] = await Promise.all([
    prisma.filiere.count({ where: { faculteId: id } }),
    prisma.utilisateur.count({ where: { faculteId: id } }),
    prisma.enseignant.count({ where: { faculteId: id } }),
  ]);
  return { filieres, utilisateurs, enseignants };
}

export async function filiereBlockers(id: number) {
  const prisma = getPrisma();
  const [niveaux, utilisateurs] = await Promise.all([
    prisma.niveau.count({ where: { filiereId: id } }),
    prisma.utilisateur.count({ where: { filiereId: id } }),
  ]);
  return { niveaux, utilisateurs };
}

export async function niveauBlockers(id: number) {
  const prisma = getPrisma();
  const [semestres, utilisateurs] = await Promise.all([
    prisma.semestre.count({ where: { niveauId: id } }),
    prisma.utilisateur.count({ where: { niveauId: id } }),
  ]);
  return { semestres, utilisateurs };
}

export async function semestreBlockers(id: number) {
  return { ues: await getPrisma().uE.count({ where: { semestreId: id } }) };
}

export async function ueBlockers(id: number) {
  // Les documents supprimés gardent leur UE : ils bloquent aussi.
  return {
    documents: await getPrisma().document.count({ where: { ueId: id } }),
  };
}

/* ---------- Écritures ---------- */

export function createFaculte(data: {
  nom: string;
  code: string;
  categorie: CategorieFaculte;
  description: string | null;
}): Promise<number> {
  return guarded(async () => {
    const created = await getPrisma().faculte.create({
      data,
      select: { id: true },
    });
    return created.id;
  });
}

export function updateFaculte(
  id: number,
  data: Partial<{
    nom: string;
    code: string;
    categorie: CategorieFaculte;
    description: string | null;
  }>,
): Promise<void> {
  return guarded(async () => {
    await getPrisma().faculte.update({ where: { id }, data });
  });
}

/** Supprime toutes les structures données, ou aucune. */
export function deleteFacultes(ids: number[]): Promise<void> {
  return guarded(async () => {
    await runTransaction(async (tx) => {
      const { count } = await tx.faculte.deleteMany({
        where: { id: { in: ids } },
      });
      if (count !== ids.length) {
        throw new BlockedError();
      }
    });
  });
}

/** Niveaux créés avec leurs deux semestres standard. */
function niveauData(
  nom: NiveauScolarite,
  ordre: number,
  withSemestres: boolean,
) {
  return {
    nom,
    ordre,
    ...(withSemestres
      ? {
          semestres: {
            create: SEMESTRES_PAR_NIVEAU[nom].map((semestre) => ({
              nom: semestre,
              ordre: Number(semestre.replace(/\D/g, "")),
            })),
          },
        }
      : {}),
  };
}

export function createFiliere(data: {
  faculteId: number;
  nom: string;
  code: string | null;
  niveaux: { nom: NiveauScolarite; ordre: number }[];
}): Promise<number> {
  return guarded(async () => {
    const created = await getPrisma().filiere.create({
      data: {
        faculteId: data.faculteId,
        nom: data.nom,
        code: data.code,
        niveaux: {
          create: data.niveaux.map((niveau) =>
            niveauData(niveau.nom, niveau.ordre, true),
          ),
        },
      },
      select: { id: true },
    });
    return created.id;
  });
}

export function updateFiliere(
  id: number,
  data: Partial<{ nom: string; code: string | null }>,
): Promise<void> {
  return guarded(async () => {
    await getPrisma().filiere.update({ where: { id }, data });
  });
}

export function createNiveau(data: {
  filiereId: number;
  nom: NiveauScolarite;
  ordre: number;
  creerSemestres: boolean;
}): Promise<number> {
  return guarded(async () => {
    const created = await getPrisma().niveau.create({
      data: {
        filiereId: data.filiereId,
        ...niveauData(data.nom, data.ordre, data.creerSemestres),
      },
      select: { id: true },
    });
    return created.id;
  });
}

export function updateNiveau(
  id: number,
  data: Partial<{ nom: string; ordre: number }>,
): Promise<void> {
  return guarded(async () => {
    await getPrisma().niveau.update({ where: { id }, data });
  });
}

export function createSemestre(data: {
  niveauId: number;
  nom: string;
  ordre: number;
}): Promise<number> {
  return guarded(async () => {
    const created = await getPrisma().semestre.create({
      data,
      select: { id: true },
    });
    return created.id;
  });
}

export function updateSemestre(
  id: number,
  data: Partial<{ nom: string; ordre: number }>,
): Promise<void> {
  return guarded(async () => {
    await getPrisma().semestre.update({ where: { id }, data });
  });
}

export function createUe(data: {
  semestreId: number;
  nom: string;
  code: string | null;
  aliases: string | null;
}): Promise<number> {
  return guarded(async () => {
    const created = await getPrisma().uE.create({
      data,
      select: { id: true },
    });
    return created.id;
  });
}

export function updateUe(
  id: number,
  data: Partial<{ nom: string; code: string | null; aliases: string | null }>,
): Promise<void> {
  return guarded(async () => {
    await getPrisma().uE.update({ where: { id }, data });
  });
}

export function deleteNode(
  kind: "filiere" | "niveau" | "semestre" | "ue",
  id: number,
): Promise<void> {
  return guarded(async () => {
    const prisma = getPrisma();
    switch (kind) {
      case "filiere":
        await prisma.filiere.delete({ where: { id } });
        return;
      case "niveau":
        await prisma.niveau.delete({ where: { id } });
        return;
      case "semestre":
        await prisma.semestre.delete({ where: { id } });
        return;
      case "ue":
        await prisma.uE.delete({ where: { id } });
        return;
    }
  });
}
