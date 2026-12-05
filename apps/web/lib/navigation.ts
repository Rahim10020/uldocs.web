import { routes } from "./routes";

/**
 * Liens du pied de page.
 * `problem` ouvre la modale de signalement au lieu de naviguer.
 */
export const FOOTER_LINKS = [
  { type: "link", href: routes.charter, label: "Charte de contribution" },
  { type: "problem", label: "Signaler un problème" },
  {
    type: "link",
    href: routes.copyrightReport,
    label: "Signaler une atteinte au droit d’auteur",
  },
  { type: "link", href: routes.about, label: "À propos" },
] as const;

/** Liens du menu mobile (le header desktop n'a pas de navigation secondaire). */
export const MOBILE_NAV_LINKS = [
  { type: "link", href: routes.documents, label: "Documents" },
  ...FOOTER_LINKS,
] as const;
