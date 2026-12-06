import {
  type AdminFaculteBulkDeletePayload,
  type AdminFaculteBulkDeleteResult,
  type AdminFaculteCreatePayload,
  type AdminFaculteNode,
  type AdminFaculteTree,
  type AdminFaculteUpdatePayload,
  type AdminFiliereCreatePayload,
  type AdminFiliereNode,
  type AdminFiliereUpdatePayload,
  type AdminNiveauCreatePayload,
  type AdminNiveauNode,
  type AdminNiveauUpdatePayload,
  type AdminSemestreCreatePayload,
  type AdminSemestreNode,
  type AdminSemestreUpdatePayload,
  type AdminUeCreatePayload,
  type AdminUeNode,
  type AdminUeUpdatePayload,
  CATEGORIES_FACULTE,
  type CategorieFaculte,
  type FaculteTree,
  NIVEAUX_SCOLARITE,
  type NiveauScolarite,
  ORDRE_NIVEAU,
  SEMESTRES_PAR_NIVEAU,
} from "shared";
import { ApiError } from "../api/errors";
import {
  getUeContext,
  mockAcademic,
  refreshMockAcademic as refreshAcademicTree,
} from "./academic";
import { MOCK_DOCUMENTS } from "./documents";
import { MOCK_USERS } from "./users";

/**
 * CRUD mock de l'arborescence administrative.
 *
 * L'arbre source reste `mockAcademic` (partagé avec les pages publiques).
 * Ce module ajoute les compteurs, la validation et les règles de suppression,
 * sans créer de cycle entre documents et académique.
 */

const CREATED_AT = () => new Date().toISOString();

function refreshMockAcademic(): void {
  refreshAcademicTree();

  for (const document of MOCK_DOCUMENTS) {
    const context = getUeContext(document.ue.id);
    if (!context) continue;
    document.ue = { id: context.ue.id, nom: context.ue.nom };
    document.niveau = context.niveau.nom;
    document.semestre = context.semestre.nom;
    document.filiere = {
      id: context.filiere.id,
      nom: context.filiere.nom,
    };
    document.faculte = {
      id: context.faculte.id,
      nom: context.faculte.nom,
      categorie: context.faculte.categorie,
      code: context.faculte.code,
    };
  }
}

function validationError(message: string): never {
  throw new ApiError(message, 400, "VALIDATION_ERROR");
}

function notFoundError(message: string): never {
  throw new ApiError(message, 404, "NOT_FOUND");
}

function conflictError(message: string): never {
  throw new ApiError(message, 409, "CONFLICT");
}

function requireText(value: string | null | undefined, label: string): string {
  const trimmed = (value ?? "").trim();

  if (!trimmed) {
    validationError(`Le champ « ${label} » est obligatoire.`);
  }

  return trimmed;
}

function optionalText(value: string | null | undefined): string | null {
  if (value === undefined || value === null) {
    return null;
  }

  const trimmed = value.trim();

  return trimmed ? trimmed : null;
}

function requireCategorie(value: string): CategorieFaculte {
  if (!CATEGORIES_FACULTE.includes(value as CategorieFaculte)) {
    validationError("Catégorie de structure invalide.");
  }

  return value as CategorieFaculte;
}

function requireNiveau(value: string): NiveauScolarite {
  if (!NIVEAUX_SCOLARITE.includes(value as NiveauScolarite)) {
    validationError("Niveau scolaire invalide.");
  }

  return value as NiveauScolarite;
}

function ordreSemestre(nom: string, fallback: number | undefined): number {
  const parsed = Number(nom.replace(/[^\d]/g, ""));

  if (Number.isFinite(parsed) && parsed > 0) {
    return parsed;
  }

  return fallback ?? 1;
}

function requireOrdre(ordre: number | undefined, fallback: number): number {
  if (ordre === undefined) {
    return fallback;
  }

  if (!Number.isInteger(ordre) || ordre < 1) {
    validationError("L'ordre doit être un entier positif.");
  }

  return ordre;
}

function countDocumentsForUe(ueId: number): number {
  return MOCK_DOCUMENTS.filter((document) => document.ue.id === ueId).length;
}

function countUsersByFaculte(faculteId: number): number {
  const filiereIds = new Set(
    mockAcademic.facultes
      .find((faculte) => faculte.id === faculteId)
      ?.filieres.map((filiere) => filiere.id) ?? [],
  );
  const niveauIds = new Set(
    mockAcademic.facultes
      .find((faculte) => faculte.id === faculteId)
      ?.filieres.flatMap((filiere) =>
        filiere.niveaux.map((niveau) => niveau.id),
      ) ?? [],
  );

  return MOCK_USERS.filter(
    (user) =>
      user.faculteId === faculteId ||
      (user.filiereId !== null && filiereIds.has(user.filiereId)) ||
      (user.niveauId !== null && niveauIds.has(user.niveauId)),
  ).length;
}

function countUsersByFiliere(filiereId: number): number {
  const niveauIds = new Set(
    findFiliere(filiereId)?.filiere.niveaux.map((niveau) => niveau.id) ?? [],
  );

  return MOCK_USERS.filter(
    (user) =>
      user.filiereId === filiereId ||
      (user.niveauId !== null && niveauIds.has(user.niveauId)),
  ).length;
}

function countUsersByNiveau(niveauId: number): number {
  return MOCK_USERS.filter((user) => user.niveauId === niveauId).length;
}

function sumDocuments(nodes: { nbDocuments: number }[]): number {
  return nodes.reduce((total, node) => total + node.nbDocuments, 0);
}

function toAdminUe(
  ue:
    | AdminUeNode
    | {
        id: number;
        nom: string;
        code: string | null;
        aliases: string | null;
        semestreId: number;
        createdAt: string;
      },
): AdminUeNode {
  return { ...ue, nbDocuments: countDocumentsForUe(ue.id) };
}

function toAdminSemestre(
  semestre: FaculteTree["filieres"][number]["niveaux"][number]["semestres"][number],
): AdminSemestreNode {
  const ues = semestre.ues.map(toAdminUe);

  return {
    ...semestre,
    ues,
    nbDocuments: sumDocuments(ues),
    nbUtilisateurs: 0,
  };
}

function toAdminNiveau(
  niveau: FaculteTree["filieres"][number]["niveaux"][number],
): AdminNiveauNode {
  const semestres = niveau.semestres.map(toAdminSemestre);

  return {
    ...niveau,
    semestres,
    nbDocuments: sumDocuments(semestres),
    nbUtilisateurs: countUsersByNiveau(niveau.id),
  };
}

function toAdminFiliere(
  filiere: FaculteTree["filieres"][number],
): AdminFiliereNode {
  const niveaux = filiere.niveaux.map(toAdminNiveau);

  return {
    ...filiere,
    niveaux,
    nbDocuments: sumDocuments(niveaux),
    nbUtilisateurs: countUsersByFiliere(filiere.id),
  };
}

function toAdminFaculte(faculte: FaculteTree): AdminFaculteNode {
  const filieres = faculte.filieres.map(toAdminFiliere);

  return {
    ...faculte,
    filieres,
    nbDocuments: sumDocuments(filieres),
    nbUtilisateurs: countUsersByFaculte(faculte.id),
  };
}

function collectIds(): number[] {
  const ids: number[] = [];

  for (const faculte of mockAcademic.facultes) {
    ids.push(faculte.id);

    for (const filiere of faculte.filieres) {
      ids.push(filiere.id);

      for (const niveau of filiere.niveaux) {
        ids.push(niveau.id);

        for (const semestre of niveau.semestres) {
          ids.push(semestre.id);

          for (const ue of semestre.ues) {
            ids.push(ue.id);
          }
        }
      }
    }
  }

  return ids;
}

function nextNodeId(): number {
  return Math.max(0, ...collectIds()) + 1;
}

function findFaculte(id: number) {
  return mockAcademic.facultes.find((faculte) => faculte.id === id);
}

function findFiliere(id: number) {
  for (const faculte of mockAcademic.facultes) {
    const filiere = faculte.filieres.find((item) => item.id === id);

    if (filiere) {
      return { faculte, filiere };
    }
  }

  return undefined;
}

function findNiveau(id: number) {
  for (const faculte of mockAcademic.facultes) {
    for (const filiere of faculte.filieres) {
      const niveau = filiere.niveaux.find((item) => item.id === id);

      if (niveau) {
        return { faculte, filiere, niveau };
      }
    }
  }

  return undefined;
}

function findSemestre(id: number) {
  for (const faculte of mockAcademic.facultes) {
    for (const filiere of faculte.filieres) {
      for (const niveau of filiere.niveaux) {
        const semestre = niveau.semestres.find((item) => item.id === id);

        if (semestre) {
          return { faculte, filiere, niveau, semestre };
        }
      }
    }
  }

  return undefined;
}

function findUe(id: number) {
  for (const faculte of mockAcademic.facultes) {
    for (const filiere of faculte.filieres) {
      for (const niveau of filiere.niveaux) {
        for (const semestre of niveau.semestres) {
          const ue = semestre.ues.find((item) => item.id === id);

          if (ue) {
            return { faculte, filiere, niveau, semestre, ue };
          }
        }
      }
    }
  }

  return undefined;
}

function assertCodeAvailable(code: string, exceptId?: number): void {
  const normalized = code.toLowerCase();

  const taken = mockAcademic.facultes.some(
    (faculte) =>
      faculte.id !== exceptId && faculte.code.toLowerCase() === normalized,
  );

  if (taken) {
    validationError(`Le code « ${code} » est déjà utilisé.`);
  }
}

function assertFaculteNameAvailable(name: string, exceptId?: number): void {
  const normalized = name.toLocaleLowerCase("fr");
  const taken = mockAcademic.facultes.some(
    (faculte) =>
      faculte.id !== exceptId &&
      faculte.nom.toLocaleLowerCase("fr") === normalized,
  );

  if (taken) {
    validationError(`Le nom « ${name} » est déjà utilisé.`);
  }
}

function assertFaculteDeletable(faculte: FaculteTree): void {
  if (faculte.filieres.length > 0) {
    conflictError(
      `La structure « ${faculte.nom} » contient des filières. Supprime-les d'abord.`,
    );
  }

  if (countUsersByFaculte(faculte.id) > 0) {
    conflictError(
      `Des utilisateurs sont rattachés à la structure « ${faculte.nom} ».`,
    );
  }

  if (MOCK_DOCUMENTS.some((document) => document.faculte.id === faculte.id)) {
    conflictError(
      `Des documents sont rattachés à la structure « ${faculte.nom} ».`,
    );
  }
}

/** GET /admin/academic/tree */
export function getMockAdminAcademicTree(): AdminFaculteTree {
  return mockAcademic.facultes.map(toAdminFaculte);
}

/** POST /admin/academic/facultes */
export function createMockAdminFaculte(
  payload: AdminFaculteCreatePayload,
): AdminFaculteNode {
  const nom = requireText(payload.nom, "nom");
  const code = requireText(payload.code, "code");
  const categorie = requireCategorie(payload.categorie);

  assertCodeAvailable(code);
  assertFaculteNameAvailable(nom);

  const faculte: FaculteTree = {
    id: nextNodeId(),
    nom,
    code,
    categorie,
    description: optionalText(payload.description),
    createdAt: CREATED_AT(),
    filieres: [],
  };

  mockAcademic.facultes.push(faculte);
  refreshMockAcademic();

  return toAdminFaculte(faculte);
}

/** PATCH /admin/academic/facultes/:id */
export function updateMockAdminFaculte(
  id: number,
  payload: AdminFaculteUpdatePayload,
): AdminFaculteNode {
  const faculte = findFaculte(id);

  if (!faculte) {
    notFoundError("Structure introuvable.");
  }

  if (payload.nom !== undefined) {
    faculte.nom = requireText(payload.nom, "nom");
    assertFaculteNameAvailable(faculte.nom, id);
  }

  if (payload.code !== undefined) {
    const code = requireText(payload.code, "code");
    assertCodeAvailable(code, id);
    faculte.code = code;
  }

  if (payload.categorie !== undefined) {
    faculte.categorie = requireCategorie(payload.categorie);
  }

  if (payload.description !== undefined) {
    faculte.description = optionalText(payload.description);
  }

  refreshMockAcademic();

  return toAdminFaculte(faculte);
}

/** DELETE /admin/academic/facultes/:id */
export function deleteMockAdminFaculte(id: number): void {
  const faculte = findFaculte(id);

  if (!faculte) {
    notFoundError("Structure introuvable.");
  }

  assertFaculteDeletable(faculte);

  mockAcademic.facultes.splice(mockAcademic.facultes.indexOf(faculte), 1);
  refreshMockAcademic();
}

/** POST /admin/academic/facultes/bulk-delete — valide tout avant toute suppression. */
export function bulkDeleteMockAdminFacultes(
  payload: AdminFaculteBulkDeletePayload,
): AdminFaculteBulkDeleteResult {
  if (
    !Array.isArray(payload.ids) ||
    payload.ids.length === 0 ||
    payload.ids.some((id) => !Number.isInteger(id) || id <= 0)
  ) {
    validationError("Sélectionne au moins une structure valide.");
  }

  const uniqueIds = [...new Set(payload.ids)];
  if (uniqueIds.length !== payload.ids.length) {
    validationError("La sélection contient une structure en double.");
  }

  const structures = uniqueIds.map((id) => {
    const faculte = findFaculte(id);
    if (!faculte) {
      notFoundError(`La structure ${id} n’existe pas.`);
    }
    return faculte;
  });

  // Phase de prévalidation : aucune mutation n'a lieu avant la validation de tous.
  for (const faculte of structures) {
    assertFaculteDeletable(faculte);
  }

  const selectedIds = new Set(uniqueIds);
  const remaining = mockAcademic.facultes.filter(
    (faculte) => !selectedIds.has(faculte.id),
  );
  mockAcademic.facultes.splice(0, mockAcademic.facultes.length, ...remaining);
  refreshMockAcademic();

  return { deletedIds: uniqueIds };
}

/** POST /admin/academic/facultes/:id/filieres */
export function createMockAdminFiliere(
  faculteId: number,
  payload: AdminFiliereCreatePayload,
): AdminFiliereNode {
  const faculte = findFaculte(faculteId);

  if (!faculte) {
    notFoundError("Structure introuvable.");
  }

  const nom = requireText(payload.nom, "nom");
  const niveauxPayload = payload.niveaux ?? [];
  const niveauxChoisis = niveauxPayload.map(requireNiveau);
  const uniques = new Set(niveauxChoisis);

  if (uniques.size !== niveauxChoisis.length) {
    validationError("Un niveau est présent plusieurs fois.");
  }

  const filiereId = nextNodeId();
  let cursor = filiereId + 1;

  const niveaux = niveauxChoisis
    .slice()
    .sort((a, b) => ORDRE_NIVEAU[a] - ORDRE_NIVEAU[b])
    .map((nomNiveau) => {
      const niveauId = cursor++;
      const semestres = SEMESTRES_PAR_NIVEAU[nomNiveau].map((nomSemestre) => ({
        id: cursor++,
        nom: nomSemestre,
        ordre: ordreSemestre(nomSemestre, undefined),
        niveauId,
        ues: [],
      }));

      return {
        id: niveauId,
        nom: nomNiveau,
        ordre: ORDRE_NIVEAU[nomNiveau],
        filiereId,
        semestres,
      };
    });

  const filiere = {
    id: filiereId,
    nom,
    code: optionalText(payload.code),
    faculteId,
    createdAt: CREATED_AT(),
    niveaux,
  };

  faculte.filieres.push(filiere);
  refreshMockAcademic();

  return toAdminFiliere(filiere);
}

/** PATCH /admin/academic/filieres/:id */
export function updateMockAdminFiliere(
  id: number,
  payload: AdminFiliereUpdatePayload,
): AdminFiliereNode {
  const found = findFiliere(id);

  if (!found) {
    notFoundError("Filière introuvable.");
  }

  if (payload.nom !== undefined) {
    found.filiere.nom = requireText(payload.nom, "nom");
  }

  if (payload.code !== undefined) {
    found.filiere.code = optionalText(payload.code);
  }

  refreshMockAcademic();

  return toAdminFiliere(found.filiere);
}

/** DELETE /admin/academic/filieres/:id */
export function deleteMockAdminFiliere(id: number): void {
  const found = findFiliere(id);

  if (!found) {
    notFoundError("Filière introuvable.");
  }

  if (found.filiere.niveaux.length > 0) {
    conflictError("Cette filière contient des niveaux. Supprime-les d'abord.");
  }

  if (countUsersByFiliere(id) > 0) {
    conflictError("Des utilisateurs sont rattachés à cette filière.");
  }

  if (MOCK_DOCUMENTS.some((document) => document.filiere.id === id)) {
    conflictError("Des documents sont rattachés à cette filière.");
  }

  found.faculte.filieres.splice(
    found.faculte.filieres.indexOf(found.filiere),
    1,
  );
  refreshMockAcademic();
}

/** POST /admin/academic/filieres/:id/niveaux */
export function createMockAdminNiveau(
  filiereId: number,
  payload: AdminNiveauCreatePayload,
): AdminNiveauNode {
  const found = findFiliere(filiereId);

  if (!found) {
    notFoundError("Filière introuvable.");
  }

  const nom = requireNiveau(payload.nom);

  if (found.filiere.niveaux.some((niveau) => niveau.nom === nom)) {
    validationError(`Le niveau « ${nom} » existe déjà dans cette filière.`);
  }

  const niveauId = nextNodeId();
  let cursor = niveauId + 1;
  const creerSemestres = payload.creerSemestres ?? true;
  const semestres = creerSemestres
    ? SEMESTRES_PAR_NIVEAU[nom].map((nomSemestre) => ({
        id: cursor++,
        nom: nomSemestre,
        ordre: ordreSemestre(nomSemestre, undefined),
        niveauId,
        ues: [],
      }))
    : [];

  const niveau = {
    id: niveauId,
    nom,
    ordre: requireOrdre(payload.ordre, ORDRE_NIVEAU[nom]),
    filiereId,
    semestres,
  };

  found.filiere.niveaux.push(niveau);
  refreshMockAcademic();

  return toAdminNiveau(niveau);
}

/** PATCH /admin/academic/niveaux/:id */
export function updateMockAdminNiveau(
  id: number,
  payload: AdminNiveauUpdatePayload,
): AdminNiveauNode {
  const found = findNiveau(id);

  if (!found) {
    notFoundError("Niveau introuvable.");
  }

  if (payload.nom !== undefined) {
    const nom = requireText(payload.nom, "nom");

    if (
      found.filiere.niveaux.some(
        (niveau) => niveau.id !== id && niveau.nom === nom,
      )
    ) {
      validationError(`Le niveau « ${nom} » existe déjà dans cette filière.`);
    }

    found.niveau.nom = nom;
  }

  if (payload.ordre !== undefined) {
    found.niveau.ordre = requireOrdre(payload.ordre, found.niveau.ordre);
  }

  refreshMockAcademic();

  return toAdminNiveau(found.niveau);
}

/** DELETE /admin/academic/niveaux/:id */
export function deleteMockAdminNiveau(id: number): void {
  const found = findNiveau(id);

  if (!found) {
    notFoundError("Niveau introuvable.");
  }

  if (found.niveau.semestres.length > 0) {
    conflictError("Ce niveau contient des semestres. Supprime-les d'abord.");
  }

  if (countUsersByNiveau(id) > 0) {
    conflictError("Des utilisateurs sont rattachés à ce niveau.");
  }

  found.filiere.niveaux.splice(found.filiere.niveaux.indexOf(found.niveau), 1);
  refreshMockAcademic();
}

/** POST /admin/academic/niveaux/:id/semestres */
export function createMockAdminSemestre(
  niveauId: number,
  payload: AdminSemestreCreatePayload,
): AdminSemestreNode {
  const found = findNiveau(niveauId);

  if (!found) {
    notFoundError("Niveau introuvable.");
  }

  const nom = requireText(payload.nom, "nom");

  if (found.niveau.semestres.some((semestre) => semestre.nom === nom)) {
    validationError(`Le semestre « ${nom} » existe déjà dans ce niveau.`);
  }

  const semestre = {
    id: nextNodeId(),
    nom,
    ordre: requireOrdre(payload.ordre, ordreSemestre(nom, undefined)),
    niveauId,
    ues: [],
  };

  found.niveau.semestres.push(semestre);
  refreshMockAcademic();

  return toAdminSemestre(semestre);
}

/** PATCH /admin/academic/semestres/:id */
export function updateMockAdminSemestre(
  id: number,
  payload: AdminSemestreUpdatePayload,
): AdminSemestreNode {
  const found = findSemestre(id);

  if (!found) {
    notFoundError("Semestre introuvable.");
  }

  if (payload.nom !== undefined) {
    const nom = requireText(payload.nom, "nom");

    if (
      found.niveau.semestres.some(
        (semestre) => semestre.id !== id && semestre.nom === nom,
      )
    ) {
      validationError(`Le semestre « ${nom} » existe déjà dans ce niveau.`);
    }

    found.semestre.nom = nom;
  }

  if (payload.ordre !== undefined) {
    found.semestre.ordre = requireOrdre(payload.ordre, found.semestre.ordre);
  }

  refreshMockAcademic();

  return toAdminSemestre(found.semestre);
}

/** DELETE /admin/academic/semestres/:id */
export function deleteMockAdminSemestre(id: number): void {
  const found = findSemestre(id);

  if (!found) {
    notFoundError("Semestre introuvable.");
  }

  if (found.semestre.ues.length > 0) {
    conflictError("Ce semestre contient des UE. Supprime-les d'abord.");
  }

  if (
    MOCK_DOCUMENTS.some(
      (document) =>
        document.ue.id >= 0 &&
        found.semestre.ues.some((ue) => ue.id === document.ue.id),
    )
  ) {
    conflictError("Des documents sont rattachés à une UE de ce semestre.");
  }

  found.niveau.semestres.splice(
    found.niveau.semestres.indexOf(found.semestre),
    1,
  );
  refreshMockAcademic();
}

/** POST /admin/academic/semestres/:id/ues */
export function createMockAdminUe(
  semestreId: number,
  payload: AdminUeCreatePayload,
): AdminUeNode {
  const found = findSemestre(semestreId);

  if (!found) {
    notFoundError("Semestre introuvable.");
  }

  const nom = requireText(payload.nom, "nom");

  const ue = {
    id: nextNodeId(),
    nom,
    code: optionalText(payload.code),
    aliases: optionalText(payload.aliases),
    semestreId,
    createdAt: CREATED_AT(),
  };

  found.semestre.ues.push(ue);
  refreshMockAcademic();

  return toAdminUe(ue);
}

/** PATCH /admin/academic/ues/:id */
export function updateMockAdminUe(
  id: number,
  payload: AdminUeUpdatePayload,
): AdminUeNode {
  const found = findUe(id);

  if (!found) {
    notFoundError("UE introuvable.");
  }

  if (payload.nom !== undefined) {
    const nom = requireText(payload.nom, "nom");

    found.ue.nom = nom;
  }

  if (payload.code !== undefined) {
    found.ue.code = optionalText(payload.code);
  }

  if (payload.aliases !== undefined) {
    found.ue.aliases = optionalText(payload.aliases);
  }

  refreshMockAcademic();

  return toAdminUe(found.ue);
}

/** DELETE /admin/academic/ues/:id */
export function deleteMockAdminUe(id: number): void {
  const found = findUe(id);

  if (!found) {
    notFoundError("UE introuvable.");
  }

  if (countDocumentsForUe(id) > 0) {
    conflictError("Des documents sont rattachés à cette UE.");
  }

  found.semestre.ues.splice(found.semestre.ues.indexOf(found.ue), 1);
  refreshMockAcademic();
}
