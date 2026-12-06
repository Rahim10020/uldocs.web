import {
  ACADEMIC_DATA,
  type Faculte,
  type FaculteTree,
  type Filiere,
  type Niveau,
  type NiveauScolarite,
  ORDRE_NIVEAU,
  SEMESTRES_PAR_NIVEAU,
  type Semestre,
  type UE,
} from "shared";

/**
 * Arbre académique mocké, construit à partir de docs/academic-data.md.
 * Les ids sont déterministes : la même donnée produit toujours le même id.
 *
 * L'arbre est mutable : les endpoints `/admin/academic/*` le modifient et
 * appellent `refreshMockAcademic()` pour reconstruire les index d'UE.
 */

const CREATED_AT = "2025-09-01T08:00:00.000Z";

type MockSemestre = Semestre & { ues: UE[] };
type MockNiveau = Niveau & { semestres: MockSemestre[] };
type MockFiliere = Filiere & { niveaux: MockNiveau[] };

export type UeContext = {
  ue: UE;
  semestre: Semestre & { ues: UE[] };
  niveau: Niveau;
  filiere: Filiere;
  faculte: Faculte;
};

type AcademicIndex = {
  contexts: Map<number, UeContext>;
  byName: Map<string, UeContext>;
};

type AcademicState = AcademicIndex & {
  facultes: FaculteTree[];
};

function createSemestres(
  niveauId: number,
  niveau: NiveauScolarite,
  nextId: () => number,
): MockSemestre[] {
  return SEMESTRES_PAR_NIVEAU[niveau].map((nom) => {
    const id = nextId();

    return {
      id,
      nom,
      ordre: Number(nom.slice(1)),
      niveauId,
      ues: [],
    };
  });
}

function indexFacultes(facultes: FaculteTree[]): AcademicIndex {
  const contexts = new Map<number, UeContext>();
  const byName = new Map<string, UeContext>();

  for (const faculte of facultes) {
    for (const filiere of faculte.filieres) {
      for (const niveau of filiere.niveaux) {
        for (const semestre of niveau.semestres) {
          for (const ue of semestre.ues) {
            const context: UeContext = {
              ue,
              semestre,
              niveau,
              filiere,
              faculte,
            };

            contexts.set(ue.id, context);
            byName.set(ue.nom, context);
          }
        }
      }
    }
  }

  return { contexts, byName };
}

function buildAcademicData(): AcademicState {
  let faculteSeq = 0;
  let filiereSeq = 0;
  let niveauSeq = 0;
  let semestreSeq = 0;
  let ueSeq = 0;

  const facultes: FaculteTree[] = [];

  for (const structure of ACADEMIC_DATA) {
    const faculteId = ++faculteSeq;

    const filieres: MockFiliere[] = structure.filieres.map((filiereSeed) => {
      const filiereId = ++filiereSeq;

      const niveaux: MockNiveau[] = filiereSeed.niveaux.map((nom) => {
        const niveauId = ++niveauSeq;

        return {
          id: niveauId,
          nom,
          ordre: ORDRE_NIVEAU[nom],
          filiereId,
          semestres: createSemestres(niveauId, nom, () => ++semestreSeq),
        };
      });

      // Rattachement provisoire des UE : répartition uniforme sur les
      // semestres de la filière. À remplacer dès que le rattachement
      // officiel est fourni.
      const semestres = niveaux.flatMap((niveau) => niveau.semestres);
      const ueCount = filiereSeed.ues.length;

      for (const [index, ueNom] of filiereSeed.ues.entries()) {
        const semestreIndex = Math.floor((index * semestres.length) / ueCount);
        const semestre = semestres[semestreIndex];

        if (!semestre) {
          continue;
        }

        semestre.ues.push({
          id: ++ueSeq,
          nom: ueNom,
          code: null,
          aliases: null,
          semestreId: semestre.id,
          createdAt: CREATED_AT,
        });
      }

      return {
        id: filiereId,
        nom: filiereSeed.nom,
        code: null,
        faculteId,
        createdAt: CREATED_AT,
        niveaux,
      };
    });

    facultes.push({
      id: faculteId,
      nom: structure.nom,
      code: structure.code,
      categorie: structure.categorie,
      description: null,
      createdAt: CREATED_AT,
      filieres,
    });
  }

  return { facultes, ...indexFacultes(facultes) };
}

let state = buildAcademicData();

export const mockAcademic = {
  get facultes(): FaculteTree[] {
    return state.facultes;
  },
  get ues(): UE[] {
    return [...state.contexts.values()].map((context) => context.ue);
  },
};

/** Retrouve l'UE et toute sa hiérarchie à partir de son id. */
export function getUeContext(ueId: number): UeContext | undefined {
  return state.contexts.get(ueId);
}

/** Retrouve l'UE et toute sa hiérarchie à partir de son nom. */
export function getUeContextByName(nom: string): UeContext | undefined {
  return state.byName.get(nom);
}

/** Reconstruit les index après une mutation de l'arbre. */
export function refreshMockAcademic(): void {
  state = { facultes: state.facultes, ...indexFacultes(state.facultes) };
}

/** Réinitialise l'arbre académique (tests et session de démonstration). */
export function resetMockAcademic(): void {
  state = buildAcademicData();
}
