/**
 * Valeurs figées du domaine.
 * Chaque tableau est la source unique des options d'UI (filtres, selects).
 * Les valeurs persistées sont contraintes en base par des CHECK
 * (docs/database.sql); les catégories calculées ne sont pas persistées.
 */

/** Catégorie d'une entité académique (table FACULTE). */
export const CATEGORIES_FACULTE = ["faculte", "ecole", "institut"] as const;
export type CategorieFaculte = (typeof CATEGORIES_FACULTE)[number];

/** Rôles utilisateur (table UTILISATEUR). */
export const ROLES = ["etudiant", "moderateur", "admin"] as const;
export type Role = (typeof ROLES)[number];

/** Statut d'un compte utilisateur. */
export const STATUTS_UTILISATEUR = ["actif", "suspendu", "supprime"] as const;
export type StatutUtilisateur = (typeof STATUTS_UTILISATEUR)[number];

/**
 * Langues proposées dans les préférences de compte.
 * V1 : français uniquement. L'ajout de l'anglais se fera avec l'interface
 * multilingue (V2).
 */
export const LANGUES = ["fr"] as const;
export type Langue = (typeof LANGUES)[number];

/** Statut de contribution dérivé du nombre de documents uploadés. */
export const CATEGORIES_CONTRIBUTION = ["utilisateur", "contributeur"] as const;
export type CategorieContribution = (typeof CATEGORIES_CONTRIBUTION)[number];

/** Statut éditorial d'un document. */
export const STATUTS_DOCUMENT = [
  "en_attente",
  "valide",
  "signale",
  "retire",
] as const;
export type StatutDocument = (typeof STATUTS_DOCUMENT)[number];

/** Nature d'un document. */
export const TYPES_DOCUMENT = [
  "cours",
  "annale",
  "corrige",
  "resume",
  "td",
  "autre",
] as const;
export type TypeDocument = (typeof TYPES_DOCUMENT)[number];

/** Format du fichier stocké. */
export const FORMATS_DOCUMENT = ["pdf", "docx", "pptx", "image"] as const;
export type FormatDocument = (typeof FORMATS_DOCUMENT)[number];

/** Réaction binaire d'un utilisateur sur un document. */
export const VOTES_DOCUMENT = ["utile", "inutile"] as const;
export type VoteDocument = (typeof VOTES_DOCUMENT)[number];

/** Motifs de signalement d'un document. */
export const MOTIFS_SIGNALEMENT = [
  "contenu_illegal",
  "erreur",
  "doublon",
  "mal_classe",
  "qualite",
  "droit_auteur",
  "autre",
] as const;
export type MotifSignalement = (typeof MOTIFS_SIGNALEMENT)[number];

/** Sujets proposés dans le formulaire « Signaler un problème ». */
export const SUJETS_PROBLEME_SUPPORT = [
  "bug",
  "document",
  "compte",
  "autre",
] as const;
export type SujetProblemeSupport = (typeof SUJETS_PROBLEME_SUPPORT)[number];

/** Statut de traitement d'un signalement. */
export const STATUTS_SIGNALEMENT = [
  "ouvert",
  "en_cours",
  "traite",
  "rejete",
] as const;
export type StatutSignalement = (typeof STATUTS_SIGNALEMENT)[number];

/** Statut d'une demande de retrait pour atteinte au droit d'auteur. */
export const STATUTS_DEMANDE_RETRAIT = [
  "en_attente",
  "retiree",
  "refusee",
] as const;
export type StatutDemandeRetrait = (typeof STATUTS_DEMANDE_RETRAIT)[number];

/** Décisions possibles sur une demande de retrait pour droit d'auteur. */
export const ACTIONS_DEMANDE_RETRAIT = ["retirer", "refuser"] as const;
export type ActionDemandeRetrait = (typeof ACTIONS_DEMANDE_RETRAIT)[number];

/** Action prise par un modérateur. */
export const ACTIONS_MODERATION = [
  "valider",
  "retirer",
  "avertir",
  "suspendre",
  "bannir",
] as const;
export type ActionModeration = (typeof ACTIONS_MODERATION)[number];

/** Décision sur un document en attente de validation. */
export const DECISIONS_DOCUMENT = ["publier", "refuser"] as const;
export type DecisionDocument = (typeof DECISIONS_DOCUMENT)[number];

/** Notifications envoyées à l'auteur ou au compte visé par une action. */
export const TYPES_NOTIFICATION = [
  "document_publie",
  "document_refuse",
  "document_retire",
  "document_supprime",
  "avertissement",
  "compte_suspendu",
  "compte_reactive",
  "role_modifie",
  "deux_facteurs_reinitialises",
] as const;
export type TypeNotification = (typeof TYPES_NOTIFICATION)[number];

/** Actions consignées dans le journal d'audit. */
export const ACTIONS_AUDIT = [
  "document_cree",
  "document_modifie",
  "document_retire",
  "document_valide",
  "document_supprime",
  "signalement_traite",
  "utilisateur_averti",
  "utilisateur_suspendu",
  "utilisateur_reactive",
  "utilisateur_banni",
  "role_modifie",
  "deux_facteurs_reinitialises",
] as const;
export type AuditAction = (typeof ACTIONS_AUDIT)[number];

/** Type d'entité visée par une entrée du journal d'audit. */
export const TYPES_CIBLE_AUDIT = [
  "document",
  "utilisateur",
  "signalement",
  "systeme",
] as const;
export type AuditTargetType = (typeof TYPES_CIBLE_AUDIT)[number];

/** Périodes proposées par le graphique d'administration. */
export const PERIODES_STATS_ADMIN = ["7d", "30d", "12m"] as const;
export type AdminStatsPeriod = (typeof PERIODES_STATS_ADMIN)[number];

/** Ordre de tri des résultats de recherche. */
export const TRIS_DOCUMENTS = [
  "pertinence",
  "recent",
  "populaire",
  "mieux_note",
] as const;
export type TriDocuments = (typeof TRIS_DOCUMENTS)[number];
