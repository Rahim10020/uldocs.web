import type { Route } from "next";

/**
 * URL publiques du frontend.
 * Les route groups (`(auth)`, `(main)`) n'apparaissent pas ici.
 */
export const routes = {
  home: "/",
  about: "/a-propos",
  charter: "/charte-de-contribution",
  report: "/signaler-un-probleme",
  copyrightReport: "/signaler-une-atteinte-au-droit-d-auteur" as Route,

  documents: "/documents",
  newDocument: "/documents/nouveau",
  document: (id: string | number) => `/documents/${id}` as Route,
  documentEdit: (id: string | number) => `/documents/${id}/modifier` as Route,
  categories: "/categories",
  categorie: (id: string | number) =>
    `/categories/${id}` as `/categories/${string}`,
  filiere: (id: string | number) => `/filieres/${id}` as `/filieres/${string}`,
  favorites: "/favoris",
  notifications: "/notifications" as Route,

  matiere: (id: string | number) => `/matieres/${id}` as `/matieres/${string}`,

  profile: "/profil",
  profileById: (id: string | number) => `/profil/${id}` as Route,
  profileEdit: "/profil/modifier",
  moderation: "/moderation",
  moderationReport: (id: string | number) =>
    `/moderation/${id}` as `/moderation/${string}`,

  admin: "/admin",
  adminProfile: "/admin/profil" as Route,
  adminSettings: "/admin/parametres" as Route,
  adminModeration: "/admin/moderation",
  adminModerationReport: (id: string | number) =>
    `/admin/moderation/${id}` as `/admin/moderation/${string}`,
  adminCopyrightReports: "/admin/retraits-auteur" as Route,
  adminCopyrightReport: (id: string | number) =>
    `/admin/retraits-auteur/${id}` as Route,
  adminUsers: "/admin/utilisateurs",
  adminUserById: (id: string | number) => `/admin/utilisateurs/${id}` as Route,
  adminDocuments: "/admin/documents",
  adminDocumentEdit: (id: string | number) =>
    `/admin/documents/${id}/modifier` as Route,
  adminTree: "/admin/arborescence",
  adminAudit: "/admin/journal-audit",
  adminSearch: "/admin/recherche",

  login: "/connexion",
  register: "/inscription",
  forgotPassword: "/mot-de-passe-oublie",
  resetPassword: "/reinitialiser-mot-de-passe",
} as const;
