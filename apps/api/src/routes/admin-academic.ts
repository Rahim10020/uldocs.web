import { type Request, type Response, Router } from "express";
import { CATEGORIES_FACULTE, NIVEAUX_SCOLARITE } from "shared";
import { z } from "zod";
import * as academic from "../services/admin-academic-service.js";
import { HttpError } from "../utils/http-error.js";
import { parseIdParam } from "../utils/pagination.js";
import { parseBody } from "../utils/validation.js";

const nom = z
  .string({ error: "Le nom est obligatoire." })
  .trim()
  .min(1, "Le nom est obligatoire.")
  .max(150, "Le nom est trop long (150 max).");

/** Texte facultatif : vide ou `null` → `null`. */
const optionalText = (max: number, label: string) =>
  z
    .string({ error: `${label} invalide.` })
    .trim()
    .max(max, `${label} trop long (${max} max).`)
    .nullable()
    .optional()
    .transform((value) => (value === "" ? null : value));

const code = z
  .string({ error: "Le code est obligatoire." })
  .trim()
  .min(1, "Le code est obligatoire.")
  .max(20, "Le code est trop long (20 max).");

const ordre = z
  .number({ error: "L'ordre doit être un entier positif." })
  .int("L'ordre doit être un entier positif.")
  .min(1, "L'ordre doit être un entier positif.")
  .max(99, "L'ordre doit être inférieur à 100.");

const categorie = z.enum(CATEGORIES_FACULTE, {
  error: "Catégorie de structure invalide.",
});
const niveauScolaire = z.enum(NIVEAUX_SCOLARITE, {
  error: "Niveau scolaire invalide.",
});

const atLeastOne = <T extends object>(value: T) =>
  Object.keys(value).length > 0;
const NOTHING = "Aucune modification fournie.";

const faculteCreate = z.strictObject({
  nom,
  code,
  categorie,
  description: optionalText(1000, "Description"),
});
const faculteUpdate = z
  .strictObject({
    nom,
    code,
    categorie,
    description: optionalText(1000, "Description"),
  })
  .partial()
  .refine(atLeastOne, NOTHING);

const bulkDelete = z.strictObject({
  ids: z
    .array(
      z
        .number({ error: "Identifiant invalide." })
        .int("Identifiant invalide.")
        .positive("Identifiant invalide."),
      { error: "Sélectionne au moins une structure valide." },
    )
    .min(1, "Sélectionne au moins une structure valide.")
    .max(200, "Sélection trop grande (200 max).")
    .refine(
      (ids) => new Set(ids).size === ids.length,
      "La sélection contient une structure en double.",
    ),
});

const filiereCreate = z.strictObject({
  nom,
  code: optionalText(20, "Code"),
  niveaux: z
    .array(niveauScolaire)
    .refine(
      (niveaux) => new Set(niveaux).size === niveaux.length,
      "Un niveau est présent plusieurs fois.",
    )
    .optional(),
});
const filiereUpdate = z
  .strictObject({ nom, code: optionalText(20, "Code") })
  .partial()
  .refine(atLeastOne, NOTHING);

const niveauCreate = z.strictObject({
  nom: niveauScolaire,
  ordre: ordre.optional(),
  creerSemestres: z.boolean({ error: "Valeur invalide." }).optional(),
});
const niveauUpdate = z
  .strictObject({ nom: z.string().trim().min(1).max(30), ordre })
  .partial()
  .refine(atLeastOne, NOTHING);

const semestreCreate = z.strictObject({
  nom: z.string({ error: "Le nom est obligatoire." }).trim().min(1).max(30),
  ordre: ordre.optional(),
});
const semestreUpdate = z
  .strictObject({ nom: z.string().trim().min(1).max(30), ordre })
  .partial()
  .refine(atLeastOne, NOTHING);

const ueCreate = z.strictObject({
  nom,
  code: optionalText(20, "Code"),
  aliases: optionalText(500, "Alias"),
});
const ueUpdate = z
  .strictObject({
    nom,
    code: optionalText(20, "Code"),
    aliases: optionalText(500, "Alias"),
  })
  .partial()
  .refine(atLeastOne, NOTHING);

/** Supprime les clés `undefined` (champ non fourni = inchangé). */
function defined<T extends Record<string, unknown>>(value: T) {
  return Object.fromEntries(
    Object.entries(value).filter(([, entry]) => entry !== undefined),
  ) as { [K in keyof T]?: Exclude<T[K], undefined> };
}

function idOf(req: Request, label: string): number {
  const id = parseIdParam(req.params.id);
  if (id === null) {
    throw new HttpError(404, "NOT_FOUND", label);
  }
  return id;
}

const ok = (res: Response, data: unknown, status = 200) =>
  res.status(status).json({ ok: true, data });

/** `/admin/academic` : arborescence administrable (montée sous `/admin`). */
export const adminAcademicRouter = Router();

adminAcademicRouter.get("/tree", async (_req, res) => {
  ok(res, await academic.getTree());
});

adminAcademicRouter.post("/facultes", async (req, res) => {
  const data = parseBody(faculteCreate, req.body ?? {});
  ok(
    res,
    await academic.createFaculte({
      ...data,
      description: data.description ?? null,
    }),
    201,
  );
});

adminAcademicRouter.post("/facultes/bulk-delete", async (req, res) => {
  const { ids } = parseBody(bulkDelete, req.body ?? {});
  ok(res, { deletedIds: await academic.bulkDeleteFacultes(ids) });
});

adminAcademicRouter.patch("/facultes/:id", async (req, res) => {
  const id = idOf(req, "Structure introuvable.");
  const data = defined(parseBody(faculteUpdate, req.body ?? {}));
  ok(res, await academic.updateFaculte(id, data));
});

adminAcademicRouter.delete("/facultes/:id", async (req, res) => {
  await academic.deleteFaculte(idOf(req, "Structure introuvable."));
  res.status(204).end();
});

adminAcademicRouter.post("/facultes/:id/filieres", async (req, res) => {
  const faculteId = idOf(req, "Structure introuvable.");
  const data = parseBody(filiereCreate, req.body ?? {});
  ok(
    res,
    await academic.createFiliere(faculteId, {
      nom: data.nom,
      code: data.code ?? null,
      niveaux: data.niveaux ?? [],
    }),
    201,
  );
});

adminAcademicRouter.patch("/filieres/:id", async (req, res) => {
  const id = idOf(req, "Filière introuvable.");
  ok(
    res,
    await academic.updateFiliere(
      id,
      defined(parseBody(filiereUpdate, req.body ?? {})),
    ),
  );
});

adminAcademicRouter.delete("/filieres/:id", async (req, res) => {
  await academic.deleteFiliere(idOf(req, "Filière introuvable."));
  res.status(204).end();
});

adminAcademicRouter.post("/filieres/:id/niveaux", async (req, res) => {
  const filiereId = idOf(req, "Filière introuvable.");
  const data = parseBody(niveauCreate, req.body ?? {});
  ok(
    res,
    await academic.createNiveau(filiereId, {
      nom: data.nom,
      ordre: data.ordre,
      creerSemestres: data.creerSemestres ?? true,
    }),
    201,
  );
});

adminAcademicRouter.patch("/niveaux/:id", async (req, res) => {
  const id = idOf(req, "Niveau introuvable.");
  ok(
    res,
    await academic.updateNiveau(
      id,
      defined(parseBody(niveauUpdate, req.body ?? {})),
    ),
  );
});

adminAcademicRouter.delete("/niveaux/:id", async (req, res) => {
  await academic.deleteNiveau(idOf(req, "Niveau introuvable."));
  res.status(204).end();
});

adminAcademicRouter.post("/niveaux/:id/semestres", async (req, res) => {
  const niveauId = idOf(req, "Niveau introuvable.");
  ok(
    res,
    await academic.createSemestre(
      niveauId,
      parseBody(semestreCreate, req.body ?? {}),
    ),
    201,
  );
});

adminAcademicRouter.patch("/semestres/:id", async (req, res) => {
  const id = idOf(req, "Semestre introuvable.");
  ok(
    res,
    await academic.updateSemestre(
      id,
      defined(parseBody(semestreUpdate, req.body ?? {})),
    ),
  );
});

adminAcademicRouter.delete("/semestres/:id", async (req, res) => {
  await academic.deleteSemestre(idOf(req, "Semestre introuvable."));
  res.status(204).end();
});

adminAcademicRouter.post("/semestres/:id/ues", async (req, res) => {
  const semestreId = idOf(req, "Semestre introuvable.");
  const data = parseBody(ueCreate, req.body ?? {});
  ok(
    res,
    await academic.createUe(semestreId, {
      nom: data.nom,
      code: data.code ?? null,
      aliases: data.aliases ?? null,
    }),
    201,
  );
});

adminAcademicRouter.patch("/ues/:id", async (req, res) => {
  const id = idOf(req, "UE introuvable.");
  ok(
    res,
    await academic.updateUe(id, defined(parseBody(ueUpdate, req.body ?? {}))),
  );
});

adminAcademicRouter.delete("/ues/:id", async (req, res) => {
  await academic.deleteUe(idOf(req, "UE introuvable."));
  res.status(204).end();
});
