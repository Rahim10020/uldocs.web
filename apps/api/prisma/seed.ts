/**
 * Seed de l'arbre académique (contrat, section 7), depuis
 * `packages/shared/src/data/academic.ts`.
 *
 * Insertion seule et idempotente : une ligne déjà présente (même code de
 * faculté, même nom de filière, niveau, semestre ou UE) est conservée telle
 * quelle. Rien n'est modifié ni supprimé ; le script peut être relancé.
 *
 * Usage : `pnpm --filter api db:seed` (base de `.env`).
 */
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";
import { ACADEMIC_DATA, ORDRE_NIVEAU, SEMESTRES_PAR_NIVEAU } from "shared";
import { getPrisma } from "../src/lib/prisma.js";

setDefaultAutoSelectFamilyAttemptTimeout(5000);

const prisma = getPrisma();
const created = { facultes: 0, filieres: 0, niveaux: 0, semestres: 0, ues: 0 };

for (const structure of ACADEMIC_DATA) {
  await prisma.$transaction(
    async (tx) => {
      let faculte = await tx.faculte.findUnique({
        where: { code: structure.code },
      });

      if (!faculte) {
        faculte = await tx.faculte.create({
          data: {
            nom: structure.nom,
            code: structure.code,
            categorie: structure.categorie,
          },
        });
        created.facultes += 1;
      }

      for (const filiereSeed of structure.filieres) {
        let filiere = await tx.filiere.findUnique({
          where: {
            nom_faculteId: { nom: filiereSeed.nom, faculteId: faculte.id },
          },
        });

        if (!filiere) {
          filiere = await tx.filiere.create({
            data: { nom: filiereSeed.nom, faculteId: faculte.id },
          });
          created.filieres += 1;
        }

        const semestres: { id: number }[] = [];

        for (const niveauNom of filiereSeed.niveaux) {
          let niveau = await tx.niveau.findFirst({
            where: { filiereId: filiere.id, nom: niveauNom },
          });

          if (!niveau) {
            niveau = await tx.niveau.create({
              data: {
                nom: niveauNom,
                ordre: ORDRE_NIVEAU[niveauNom],
                filiereId: filiere.id,
              },
            });
            created.niveaux += 1;
          }

          for (const semestreNom of SEMESTRES_PAR_NIVEAU[niveauNom]) {
            let semestre = await tx.semestre.findFirst({
              where: { niveauId: niveau.id, nom: semestreNom },
            });

            if (!semestre) {
              semestre = await tx.semestre.create({
                data: {
                  nom: semestreNom,
                  ordre: Number(semestreNom.slice(1)),
                  niveauId: niveau.id,
                },
              });
              created.semestres += 1;
            }

            semestres.push(semestre);
          }
        }

        // Rattachement provisoire (contrat, section 7) : répartition uniforme
        // des UE sur les semestres de la filière, comme les mocks frontend.
        const ueCount = filiereSeed.ues.length;

        for (const [index, ueNom] of filiereSeed.ues.entries()) {
          const semestre =
            semestres[Math.floor((index * semestres.length) / ueCount)];

          if (!semestre) {
            continue;
          }

          const existing = await tx.uE.findFirst({
            where: {
              nom: ueNom,
              semestre: { niveau: { filiereId: filiere.id } },
            },
            select: { id: true },
          });

          if (!existing) {
            await tx.uE.create({
              data: { nom: ueNom, semestreId: semestre.id },
            });
            created.ues += 1;
          }
        }
      }
    },
    { maxWait: 30_000, timeout: 120_000 },
  );
}

console.info("Seed académique terminé. Lignes créées :", created);
await prisma.$disconnect();
