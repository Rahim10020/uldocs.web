import type { FaculteTree } from "shared";
import { getPrisma } from "../lib/prisma.js";

const byOrdre = { ordre: "asc" } as const;

/** `GET /academic/tree` : arbre complet, ordonné pour l'affichage. */
export async function getAcademicTree(): Promise<FaculteTree[]> {
  const facultes = await getPrisma().faculte.findMany({
    orderBy: { id: "asc" },
    include: {
      filieres: {
        orderBy: { id: "asc" },
        include: {
          niveaux: {
            orderBy: byOrdre,
            include: {
              semestres: {
                orderBy: byOrdre,
                include: { ues: { orderBy: { id: "asc" } } },
              },
            },
          },
        },
      },
    },
  });

  return facultes.map((faculte) => ({
    id: faculte.id,
    nom: faculte.nom,
    code: faculte.code,
    categorie: faculte.categorie,
    description: faculte.description,
    createdAt: faculte.createdAt.toISOString(),
    filieres: faculte.filieres.map((filiere) => ({
      id: filiere.id,
      nom: filiere.nom,
      code: filiere.code,
      faculteId: filiere.faculteId,
      createdAt: filiere.createdAt.toISOString(),
      niveaux: filiere.niveaux.map((niveau) => ({
        id: niveau.id,
        nom: niveau.nom,
        ordre: niveau.ordre,
        filiereId: niveau.filiereId,
        semestres: niveau.semestres.map((semestre) => ({
          id: semestre.id,
          nom: semestre.nom,
          ordre: semestre.ordre,
          niveauId: semestre.niveauId,
          ues: semestre.ues.map((ue) => ({
            id: ue.id,
            nom: ue.nom,
            code: ue.code,
            aliases: ue.aliases,
            semestreId: ue.semestreId,
            createdAt: ue.createdAt.toISOString(),
          })),
        })),
      })),
    })),
  }));
}
