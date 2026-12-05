import type { Route } from "next";
import type { DocumentListItem, FaculteTree, Utilisateur } from "shared";
import { resolveAcademicSelection } from "./academic-selection";
import { PROFILE_BADGES, type ProfileBadge } from "./mocks/profile";
import { routes } from "./routes";

export const PROFILE_PAGE_SIZE = 20;

export const PROFILE_TABS = ["documents", "enregistres", "parametres"] as const;
export type ProfileTab = (typeof PROFILE_TABS)[number];

/** Lit l'onglet du profil depuis l'URL, `documents` par défaut. */
export function parseProfileTab(
  value: string | string[] | undefined,
): ProfileTab {
  const tab = Array.isArray(value) ? value[0] : value;

  return PROFILE_TABS.includes(tab as ProfileTab)
    ? (tab as ProfileTab)
    : "documents";
}

/** URL d'un onglet du profil, pour les liens et la redirection. */
export function profileTabHref(
  tab: ProfileTab,
  basePath: Route = routes.profile,
): Route {
  return `${basePath}?tab=${tab}` as Route;
}

/** Filtre localement l'ensemble des résultats déjà récupérés, sans pagination. */
export function filterProfileDocuments(
  documents: readonly DocumentListItem[],
  search: string,
): DocumentListItem[] {
  const normalizedSearch = normalizeProfileSearch(search);

  if (!normalizedSearch) {
    return [...documents];
  }

  return documents.filter((document) =>
    [
      document.titre,
      document.description ?? "",
      document.ue.nom,
      document.filiere.nom,
      document.faculte.nom,
    ]
      .map(normalizeProfileSearch)
      .some((field) => field.includes(normalizedSearch)),
  );
}

function normalizeProfileSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLocaleLowerCase("fr");
}

/** Résumé académique affiché dans l'en-tête du profil. */
export function formatProfileAcademic(
  facultes: FaculteTree[],
  user: Pick<Utilisateur, "faculteId" | "filiereId" | "niveauId">,
): string | null {
  const selection = resolveAcademicSelection(facultes, user);

  if (!selection) {
    return null;
  }

  const faculte = facultes.find(
    (item) => String(item.id) === selection.faculteId,
  );
  const filiere = faculte?.filieres.find(
    (item) => String(item.id) === selection.filiereId,
  );
  const niveau = filiere?.niveaux.find(
    (item) => String(item.id) === selection.niveauId,
  );

  const parts = [niveau?.nom, filiere?.nom, faculte?.code].filter(Boolean);

  return parts.length > 0 ? parts.join(" · ") : (faculte?.nom ?? null);
}

/** Badges affichés sur un profil public, dérivés de ses statistiques. */
export function buildPublicProfileBadges(stats: {
  documents: number;
  downloads: number;
  rankPosition: number;
}): ProfileBadge[] {
  const badges: ProfileBadge[] = [];
  const addBadge = (id: string) => {
    const badge = PROFILE_BADGES.find((item) => item.id === id);

    if (badge) {
      badges.push(badge);
    }
  };

  if (stats.documents > 0) {
    addBadge("premier-upload");
  }

  if (stats.rankPosition <= 3) {
    addBadge("top-du-mois");
  }

  if (stats.downloads >= 100) {
    addBadge("cent-telechargements");
  }

  return badges;
}
