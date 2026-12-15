import {
  type AdminFaculteNode,
  type AdminFaculteTree,
  type AdminFiliereNode,
  type AdminNiveauNode,
  type AdminSemestreNode,
  type AdminUeNode,
  type CategorieFaculte,
  type NiveauScolarite,
  ORDRE_NIVEAU,
} from "shared";
import {
  type AcademicNodeKind,
  findAdminNode,
} from "../utils/admin-academic-tree.js";
import { conflict, HttpError, validationError } from "../utils/http-error.js";
import * as store from "./admin-academic-store.js";

const LABELS: Record<AcademicNodeKind, string> = {
  faculte: "Structure introuvable.",
  filiere: "Filière introuvable.",
  niveau: "Niveau introuvable.",
  semestre: "Semestre introuvable.",
  ue: "UE introuvable.",
};

const notFound = (kind: AcademicNodeKind) =>
  new HttpError(404, "NOT_FOUND", LABELS[kind]);

/** Erreurs du store traduites en réponses du contrat. */
async function write<T>(work: () => Promise<T>, duplicate: string): Promise<T> {
  try {
    return await work();
  } catch (error) {
    if (error instanceof store.DuplicateError) {
      throw validationError(duplicate);
    }
    if (error instanceof store.BlockedError) {
      throw conflict(
        "Cet élément est encore utilisé. Supprime d'abord ce qui en dépend.",
      );
    }
    throw error;
  }
}

async function node<K extends AcademicNodeKind>(kind: K, id: number) {
  const found = findAdminNode(await store.loadAdminTree(), kind, id);
  if (!found) {
    throw notFound(kind);
  }
  return found;
}

/** Semestre « S3 » → 3 ; ordre fourni sinon. */
function semestreOrdre(nom: string, ordre: number | undefined): number {
  if (ordre !== undefined) {
    return ordre;
  }
  const parsed = Number(nom.replace(/\D/g, ""));
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

export function getTree(): Promise<AdminFaculteTree> {
  return store.loadAdminTree();
}

/* ---------- Structures (facultés, écoles, instituts) ---------- */

async function assertFaculteUnique(
  values: { nom?: string; code?: string },
  exceptId?: number,
): Promise<void> {
  if (values.nom && (await store.faculteTaken("nom", values.nom, exceptId))) {
    throw validationError(`Le nom « ${values.nom} » est déjà utilisé.`);
  }
  if (
    values.code &&
    (await store.faculteTaken("code", values.code, exceptId))
  ) {
    throw validationError(`Le code « ${values.code} » est déjà utilisé.`);
  }
}

export async function createFaculte(data: {
  nom: string;
  code: string;
  categorie: CategorieFaculte;
  description: string | null;
}): Promise<AdminFaculteNode> {
  await assertFaculteUnique(data);
  const id = await write(
    () => store.createFaculte(data),
    "Ce nom ou ce code est déjà utilisé.",
  );
  return node("faculte", id);
}

export async function updateFaculte(
  id: number,
  data: Partial<{
    nom: string;
    code: string;
    categorie: CategorieFaculte;
    description: string | null;
  }>,
): Promise<AdminFaculteNode> {
  if (!(await store.findFaculte(id))) {
    throw notFound("faculte");
  }
  await assertFaculteUnique(data, id);
  await write(
    () => store.updateFaculte(id, data),
    "Ce nom ou ce code est déjà utilisé.",
  );
  return node("faculte", id);
}

async function assertFaculteDeletable(id: number): Promise<void> {
  const faculte = await store.findFaculte(id);
  if (!faculte) {
    throw notFound("faculte");
  }
  const blockers = await store.faculteBlockers(id);
  if (blockers.filieres > 0) {
    throw conflict(
      `La structure « ${faculte.nom} » contient des filières. Supprime-les d'abord.`,
    );
  }
  if (blockers.utilisateurs > 0) {
    throw conflict(
      `Des utilisateurs sont rattachés à la structure « ${faculte.nom} ».`,
    );
  }
  if (blockers.enseignants > 0) {
    throw conflict(
      `Des enseignants sont rattachés à la structure « ${faculte.nom} ».`,
    );
  }
}

export async function deleteFaculte(id: number): Promise<void> {
  await assertFaculteDeletable(id);
  await write(() => store.deleteFacultes([id]), "");
}

/** Tout est vérifié avant la moindre suppression : tout ou rien. */
export async function bulkDeleteFacultes(ids: number[]): Promise<number[]> {
  for (const id of ids) {
    await assertFaculteDeletable(id);
  }
  await write(() => store.deleteFacultes(ids), "");
  return ids;
}

/* ---------- Filières ---------- */

export async function createFiliere(
  faculteId: number,
  data: { nom: string; code: string | null; niveaux: NiveauScolarite[] },
): Promise<AdminFiliereNode> {
  if (!(await store.findFaculte(faculteId))) {
    throw notFound("faculte");
  }
  if (await store.filiereNameTaken(faculteId, data.nom)) {
    throw validationError(
      `La filière « ${data.nom} » existe déjà dans cette structure.`,
    );
  }
  const niveaux = [...data.niveaux]
    .sort((a, b) => ORDRE_NIVEAU[a] - ORDRE_NIVEAU[b])
    .map((nom) => ({ nom, ordre: ORDRE_NIVEAU[nom] }));
  const id = await write(
    () =>
      store.createFiliere({
        faculteId,
        nom: data.nom,
        code: data.code,
        niveaux,
      }),
    `La filière « ${data.nom} » existe déjà dans cette structure.`,
  );
  return node("filiere", id);
}

export async function updateFiliere(
  id: number,
  data: Partial<{ nom: string; code: string | null }>,
): Promise<AdminFiliereNode> {
  const filiere = await store.findFiliere(id);
  if (!filiere) {
    throw notFound("filiere");
  }
  if (
    data.nom &&
    (await store.filiereNameTaken(filiere.faculteId, data.nom, id))
  ) {
    throw validationError(
      `La filière « ${data.nom} » existe déjà dans cette structure.`,
    );
  }
  await write(
    () => store.updateFiliere(id, data),
    "Cette filière existe déjà dans cette structure.",
  );
  return node("filiere", id);
}

export async function deleteFiliere(id: number): Promise<void> {
  if (!(await store.findFiliere(id))) {
    throw notFound("filiere");
  }
  const blockers = await store.filiereBlockers(id);
  if (blockers.niveaux > 0) {
    throw conflict("Cette filière contient des niveaux. Supprime-les d'abord.");
  }
  if (blockers.utilisateurs > 0) {
    throw conflict("Des utilisateurs sont rattachés à cette filière.");
  }
  await write(() => store.deleteNode("filiere", id), "");
}

/* ---------- Niveaux ---------- */

export async function createNiveau(
  filiereId: number,
  data: { nom: NiveauScolarite; ordre?: number; creerSemestres: boolean },
): Promise<AdminNiveauNode> {
  if (!(await store.findFiliere(filiereId))) {
    throw notFound("filiere");
  }
  if (await store.niveauTaken(filiereId, data.nom)) {
    throw validationError(
      `Le niveau « ${data.nom} » existe déjà dans cette filière.`,
    );
  }
  const id = await write(
    () =>
      store.createNiveau({
        filiereId,
        nom: data.nom,
        ordre: data.ordre ?? ORDRE_NIVEAU[data.nom],
        creerSemestres: data.creerSemestres,
      }),
    `Le niveau « ${data.nom} » existe déjà dans cette filière.`,
  );
  return node("niveau", id);
}

export async function updateNiveau(
  id: number,
  data: Partial<{ nom: string; ordre: number }>,
): Promise<AdminNiveauNode> {
  const niveau = await store.findNiveau(id);
  if (!niveau) {
    throw notFound("niveau");
  }
  if (data.nom && (await store.niveauTaken(niveau.filiereId, data.nom, id))) {
    throw validationError(
      `Le niveau « ${data.nom} » existe déjà dans cette filière.`,
    );
  }
  await write(() => store.updateNiveau(id, data), "Ce niveau existe déjà.");
  return node("niveau", id);
}

export async function deleteNiveau(id: number): Promise<void> {
  if (!(await store.findNiveau(id))) {
    throw notFound("niveau");
  }
  const blockers = await store.niveauBlockers(id);
  if (blockers.semestres > 0) {
    throw conflict("Ce niveau contient des semestres. Supprime-les d'abord.");
  }
  if (blockers.utilisateurs > 0) {
    throw conflict("Des utilisateurs sont rattachés à ce niveau.");
  }
  await write(() => store.deleteNode("niveau", id), "");
}

/* ---------- Semestres ---------- */

export async function createSemestre(
  niveauId: number,
  data: { nom: string; ordre?: number },
): Promise<AdminSemestreNode> {
  if (!(await store.findNiveau(niveauId))) {
    throw notFound("niveau");
  }
  if (await store.semestreTaken(niveauId, data.nom)) {
    throw validationError(
      `Le semestre « ${data.nom} » existe déjà dans ce niveau.`,
    );
  }
  const id = await write(
    () =>
      store.createSemestre({
        niveauId,
        nom: data.nom,
        ordre: semestreOrdre(data.nom, data.ordre),
      }),
    `Le semestre « ${data.nom} » existe déjà dans ce niveau.`,
  );
  return node("semestre", id);
}

export async function updateSemestre(
  id: number,
  data: Partial<{ nom: string; ordre: number }>,
): Promise<AdminSemestreNode> {
  const semestre = await store.findSemestre(id);
  if (!semestre) {
    throw notFound("semestre");
  }
  if (
    data.nom &&
    (await store.semestreTaken(semestre.niveauId, data.nom, id))
  ) {
    throw validationError(
      `Le semestre « ${data.nom} » existe déjà dans ce niveau.`,
    );
  }
  await write(() => store.updateSemestre(id, data), "Ce semestre existe déjà.");
  return node("semestre", id);
}

export async function deleteSemestre(id: number): Promise<void> {
  if (!(await store.findSemestre(id))) {
    throw notFound("semestre");
  }
  if ((await store.semestreBlockers(id)).ues > 0) {
    throw conflict("Ce semestre contient des UE. Supprime-les d'abord.");
  }
  await write(() => store.deleteNode("semestre", id), "");
}

/* ---------- UE ---------- */

export async function createUe(
  semestreId: number,
  data: { nom: string; code: string | null; aliases: string | null },
): Promise<AdminUeNode> {
  if (!(await store.findSemestre(semestreId))) {
    throw notFound("semestre");
  }
  if (await store.ueNameTaken(semestreId, data.nom)) {
    throw validationError(`L'UE « ${data.nom} » existe déjà dans ce semestre.`);
  }
  const id = await write(
    () => store.createUe({ semestreId, ...data }),
    `L'UE « ${data.nom} » existe déjà dans ce semestre.`,
  );
  return node("ue", id);
}

export async function updateUe(
  id: number,
  data: Partial<{ nom: string; code: string | null; aliases: string | null }>,
): Promise<AdminUeNode> {
  const ue = await store.findUe(id);
  if (!ue) {
    throw notFound("ue");
  }
  if (data.nom && (await store.ueNameTaken(ue.semestreId, data.nom, id))) {
    throw validationError(`L'UE « ${data.nom} » existe déjà dans ce semestre.`);
  }
  await write(() => store.updateUe(id, data), "Cette UE existe déjà.");
  return node("ue", id);
}

export async function deleteUe(id: number): Promise<void> {
  if (!(await store.findUe(id))) {
    throw notFound("ue");
  }
  if ((await store.ueBlockers(id)).documents > 0) {
    throw conflict("Des documents sont rattachés à cette UE.");
  }
  await write(() => store.deleteNode("ue", id), "");
}
