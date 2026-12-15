import type { NiveauScolarite } from "./data/academic.js";
import type {
  Faculte,
  Filiere,
  Niveau,
  Semestre,
  UE,
  Utilisateur,
} from "./entities.js";
import type {
  ActionDemandeRetrait,
  ActionModeration,
  AdminStatsPeriod,
  AuditAction,
  AuditTargetType,
  CategorieContribution,
  CategorieFaculte,
  FormatDocument,
  Langue,
  MotifSignalement,
  Role,
  StatutDemandeRetrait,
  StatutDocument,
  StatutSignalement,
  StatutUtilisateur,
  SujetProblemeSupport,
  TriDocuments,
  TypeDocument,
  TypeNotification,
  VoteDocument,
} from "./enums.js";

/** Standard API response wrapper */
export type ApiResponse<T> =
  { ok: true; data: T } | { ok: false; error: string };

/** GET /health */
export type HealthResponse = {
  ok: boolean;
};

/** Error response with optional error code */
export type ErrorResponse = {
  ok: false;
  error: string;
  code?: string;
};

/** Paginated list response */
export type PaginatedResponse<T> = {
  ok: true;
  data: T[];
  total: number;
  page: number;
  pageSize: number;
};

/** Paginated result, `ok` déjà retiré par le client API */
export type Paginated<T> = {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
};

/** POST /auth/login */
export type LoginPayload = {
  email: string;
  motDePasse: string;
};

/** POST /auth/register */
export type RegisterPayload = {
  nom: string;
  email: string;
  motDePasse: string;
  faculteId?: number;
  filiereId?: number;
  niveauId?: number;
};

/**
 * PATCH /users/me
 * Permet de compléter ou modifier le nom et les informations académiques du
 * profil. `null` efface explicitement la valeur.
 */
export type UpdateProfilePayload = {
  nom?: string;
  faculteId?: number | null;
  filiereId?: number | null;
  niveauId?: number | null;
};

/**
 * POST /users/me/avatar
 * Réponse de l'envoi d'une photo de profil (`multipart/form-data`).
 */
export type AvatarUploadResponse = {
  avatarUrl: string;
};

/** Notifications email activables depuis les paramètres du compte. */
export type NotificationPreferences = {
  newDocuments: boolean;
  documentInteractions: boolean;
};

/** Préférences de compte (GET /users/me/preferences). */
export type UserPreferences = {
  langue: Langue;
  notifications: NotificationPreferences;
};

/** PATCH /users/me/preferences — merge partiel de `notifications`. */
export type UpdateUserPreferencesPayload = {
  langue?: Langue;
  notifications?: Partial<NotificationPreferences>;
};

/**
 * Profil public d'un utilisateur (GET /users/:id).
 * Ne contient aucune donnée privée : pas d'email, de statut de compte ni de
 * dernière connexion.
 */
export type PublicUserProfile = {
  id: number;
  nom: string;
  avatarUrl: string | null;
  faculteId: number | null;
  filiereId: number | null;
  niveauId: number | null;
  points: number;
  stats: {
    documents: number;
    views: number;
    downloads: number;
  };
  rank: {
    position: number;
    totalContributors: number;
  };
};

/** Corps de POST /documents/:id/report. */
export type ReportDocumentPayload = {
  motif: MotifSignalement;
  commentaire?: string;
};

/** Paramètres de GET /reports. */
export type ReportSearchParams = {
  statut?: StatutSignalement;
  motif?: MotifSignalement;
  page?: number;
  pageSize?: number;
};

/** Paramètres de GET /admin/copyright-reports. */
export type CopyrightReportSearchParams = {
  statut?: StatutDemandeRetrait;
  page?: number;
  pageSize?: number;
};

/** Élément de la file admin des demandes de retrait. */
export type CopyrightReportListItem = {
  id: number;
  nomComplet: string;
  email: string;
  documentUrl: string;
  titreDocument: string;
  preuveNom: string | null;
  statut: StatutDemandeRetrait;
  dateSoumission: string;
};

/** Détail admin d'une demande de retrait. */
export type CopyrightReportDetail = CopyrightReportListItem & {
  message: string;
  certification: true;
  /** URL temporaire de consultation de la preuve, visible uniquement par admin. */
  preuveUrl: string | null;
  traitePar: { id: number; nom: string } | null;
  dateTraitement: string | null;
  decision: ActionDemandeRetrait | null;
  raisonDecision: string | null;
};

/** Décision de l'administrateur sur une demande de retrait. */
export type DecideCopyrightReportPayload = {
  decision: ActionDemandeRetrait;
  raison: string;
};

/** Document résumé joint à un signalement dans la file de modération. */
export type SignalementDocumentSummary = {
  id: number;
  titre: string;
  format: FormatDocument;
  statut: StatutDocument;
};

/** Élément de la file de signalements (GET /reports). */
export type SignalementListItem = {
  id: number;
  document: SignalementDocumentSummary;
  signaleur: { id: number; nom: string };
  motif: MotifSignalement;
  commentaire: string | null;
  statut: StatutSignalement;
  dateSignalement: string;
};

/** Détail complet d'un signalement (GET /reports/:id). */
export type SignalementDetail = Omit<SignalementListItem, "document"> & {
  document: SignalementDocumentSummary & {
    dateUpload: string;
    nbVues: number;
    nbTelechargements: number;
    uploader: { id: number; nom: string };
  };
  traitePar: { id: number; nom: string } | null;
  dateTraitement: string | null;
  action: {
    action: ActionModeration;
    raison: string | null;
    dateAction: string;
  } | null;
  previousReportsCount: number;
};

/** Corps de POST /moderation/actions. */
export type ModerationActionPayload = {
  reportId: number;
  action: Exclude<ActionModeration, "valider">;
  raison: string;
};

/** Corps de PATCH /reports/:id pour rejeter un signalement. */
export type RejectReportPayload = {
  statut: "rejete";
  raison: string;
};

/** File des documents en attente de validation. */
export type PendingDocumentsParams = {
  page?: number;
  pageSize?: number;
};

export type DocumentDecisionPayload =
  | { decision: "publier"; raison?: string }
  | { decision: "refuser"; raison: string };

/**
 * Document dénormalisé pour les cartes (GET /documents).
 * Un seul appel suffit : pas de jointure côté client.
 */
export type DocumentListItem = {
  id: number;
  titre: string;
  description: string | null;
  type: TypeDocument;
  format: FormatDocument;
  nbPages: number | null;
  anneeAcademique: string;
  fichierUrl: string;
  nbVues: number;
  nbTelechargements: number;
  noteMoyenne: number;
  statut: StatutDocument;
  /** `true` si l'utilisateur connecté a mis le document en favori. */
  estFavori: boolean;
  dateUpload: string;
  ue: { id: number; nom: string };
  niveau: string;
  semestre: string;
  filiere: { id: number; nom: string };
  faculte: {
    id: number;
    nom: string;
    categorie: CategorieFaculte;
    code: string;
  };
  uploader: { id: number; nom: string };
};

/** Compteurs et vote de l'utilisateur courant sur un document. */
export type DocumentReaction = {
  votesUtiles: number;
  votesInutiles: number;
  voteUtilisateur: VoteDocument | null;
};

/** Corps de PUT /documents/:id/reaction. */
export type DocumentReactionPayload = {
  valeur: VoteDocument | null;
};

/** Document complet (GET /documents/:id). */
export type DocumentDetail = DocumentListItem & {
  tailleKo: number;
  langue: string;
  dateMiseAJour: string;
  enseignant: { id: number; nom: string } | null;
  tags: { id: number; nom: string }[];
  reaction: DocumentReaction;
  /** Dernier retrait du document ; `null` si `statut` n'est pas `retire`. */
  retrait: { raison: string | null; date: string } | null;
};

/** Corps multipart de POST /documents. */
export type DocumentCreatePayload = {
  titre: string;
  description?: string;
  type: TypeDocument;
  ueId: number;
  enseignantId?: number;
  anneeAcademique: string;
  langue?: string;
  nbPages?: number;
  certification: true;
  fichier: File;
};

/** Corps JSON de PATCH /documents/:id. */
export type DocumentUpdatePayload = {
  titre?: string;
  description?: string | null;
  type?: TypeDocument;
  ueId?: number;
  enseignantId?: number | null;
  anneeAcademique?: string;
  langue?: string;
  nbPages?: number | null;
};

/** Paramètres de GET /documents. */
export type DocumentSearchParams = {
  q?: string;
  faculteId?: number;
  filiereId?: number;
  /** Libellé du niveau, ex. "L1" (les ids diffèrent d'une filière à l'autre). */
  niveau?: string;
  /** Libellé du semestre, ex. "S1". */
  semestre?: string;
  ueId?: number;
  type?: TypeDocument;
  format?: FormatDocument;
  anneeAcademique?: string;
  tri?: TriDocuments;
  page?: number;
  pageSize?: number;
};

/** Réponse de GET /academic/tree. */
export type FaculteTree = Faculte & {
  filieres: (Filiere & {
    niveaux: (Niveau & {
      semestres: (Semestre & {
        ues: UE[];
      })[];
    })[];
  })[];
};

/**
 * Compteurs de l'arborescence administrative.
 * `nbDocuments` couvre tout le sous-arbre, tous statuts confondus.
 */
export type AdminAcademicCounts = {
  nbDocuments: number;
  nbUtilisateurs: number;
};

export type AdminUeNode = UE & {
  nbDocuments: number;
};

export type AdminSemestreNode = Semestre &
  AdminAcademicCounts & {
    ues: AdminUeNode[];
  };

export type AdminNiveauNode = Niveau &
  AdminAcademicCounts & {
    semestres: AdminSemestreNode[];
  };

export type AdminFiliereNode = Filiere &
  AdminAcademicCounts & {
    niveaux: AdminNiveauNode[];
  };

export type AdminFaculteNode = Faculte &
  AdminAcademicCounts & {
    filieres: AdminFiliereNode[];
  };

/** Réponse de GET /admin/academic/tree. */
export type AdminFaculteTree = AdminFaculteNode[];

export type AdminFaculteCreatePayload = {
  nom: string;
  /** Code unique dans toute l'université (ex. « FDD »). */
  code: string;
  categorie: CategorieFaculte;
  description?: string | null;
};

export type AdminFaculteUpdatePayload = {
  nom?: string;
  code?: string;
  categorie?: CategorieFaculte;
  description?: string | null;
};

/** Identifiants des structures à supprimer dans une opération atomique. */
export type AdminFaculteBulkDeletePayload = {
  ids: number[];
};

/** Structures supprimées après validation complète de la sélection. */
export type AdminFaculteBulkDeleteResult = {
  deletedIds: number[];
};

export type AdminFiliereCreatePayload = {
  nom: string;
  code?: string | null;
  /** Niveaux créés automatiquement, avec leurs semestres standard. */
  niveaux?: NiveauScolarite[];
};

export type AdminFiliereUpdatePayload = {
  nom?: string;
  code?: string | null;
};

export type AdminNiveauCreatePayload = {
  nom: NiveauScolarite;
  /** Dérivé de ORDRE_NIVEAU s'il est omis. */
  ordre?: number;
  /** Crée les deux semestres standard du niveau (défaut : true). */
  creerSemestres?: boolean;
};

export type AdminNiveauUpdatePayload = {
  nom?: string;
  ordre?: number;
};

export type AdminSemestreCreatePayload = {
  nom: string;
  ordre?: number;
};

export type AdminSemestreUpdatePayload = {
  nom?: string;
  ordre?: number;
};

export type AdminUeCreatePayload = {
  nom: string;
  code?: string | null;
  aliases?: string | null;
};

export type AdminUeUpdatePayload = {
  nom?: string;
  code?: string | null;
  aliases?: string | null;
};

/** Point d'une série cumulée du graphique d'administration. */
export type AdminStatsPoint = {
  date: string;
  utilisateurs: number;
  documents: number;
  telechargements: number;
  signalements: number;
};

/** Réponse de GET /admin/stats. */
export type AdminStats = {
  utilisateurs: {
    total: number;
    actifs: number;
    nouveauxCetteSemaine: number;
  };
  documents: {
    total: number;
    nouveauxCetteSemaine: number;
  };
  telechargements: {
    total: number;
    cetteSemaine: number;
  };
  signalements: {
    enAttente: number;
  };
  /** Séries cumulées, du plus ancien au plus récent. */
  evolution: AdminStatsPoint[];
};

/** Entrée du journal d'audit (GET /admin/audit). */
export type AuditEntry = {
  id: number;
  acteur: { id: number; nom: string } | null;
  action: AuditAction;
  cible: {
    type: AuditTargetType;
    id: number | null;
    libelle: string | null;
  };
  details: string | null;
  dateAction: string;
};

/** Période de consultation du journal d'audit. */
export type AuditPeriod = Exclude<AdminStatsPeriod, "12m">;

/** Paramètres de GET /admin/audit. */
export type AuditSearchParams = {
  period?: AuditPeriod;
  action?: AuditAction;
  page?: number;
  pageSize?: number;
};

/** Paramètres de GET /admin/documents. */
export type AdminSearchParams = {
  q?: string;
  faculteId?: number;
  type?: TypeDocument;
  anneeAcademique?: string;
  tri?: TriDocuments;
  page?: number;
  pageSize?: number;
};

/** Élément de liste admin enrichi avec le nombre total d'uploads. */
export type AdminUserListItem = Utilisateur & {
  nbDocumentsUploades: number;
};

/** Détail privé d'un compte réservé à l'administration. */
export type AdminUserDetail = {
  utilisateur: AdminUserListItem;
  statistiques: {
    documents: number;
    telechargements: number;
    signalementsRecus: number;
  };
  historiqueModeration: AuditEntry[];
  documentsRecents: DocumentListItem[];
  /** 2FA active sur le compte (seuls les administrateurs peuvent l'activer). */
  deuxFacteursActive: boolean;
};

/** Réinitialisation de la 2FA d'un autre administrateur. */
export type AdminTwoFactorResetPayload = { raison: string };

/** Paramètres de GET /admin/users. */
export type AdminUserSearchParams = {
  q?: string;
  role?: Role;
  contribution?: CategorieContribution;
  statut?: StatutUtilisateur;
  page?: number;
  pageSize?: number;
};

/** Modification admin : exactement un changement par requête. */
export type AdminUserUpdatePayload =
  | { role: "moderateur" | "etudiant"; statut?: never; raison: string }
  | { statut: StatutUtilisateur; role?: never; raison: string };

/** Configuration générale de la plateforme (GET/PATCH /admin/settings). */
export type AdminSettings = {
  contactName: string;
  contactEmail: string;
  maxUploadSizeMb: number;
  allowedFormats: FormatDocument[];
  registrationsEnabled: boolean;
  maintenanceMode: boolean;
  manualDocumentValidation: boolean;
  adminNotifications: {
    newReports: boolean;
    newDocuments: boolean;
    userRegistrations: boolean;
  };
};

export type AdminSettingsUpdatePayload = Partial<AdminSettings>;

/** Signalement libre envoyé depuis le formulaire « Signaler un problème ». */
export type ProblemReportPayload = {
  sujet: SujetProblemeSupport;
  details: string;
  /** Email de contact facultatif pour un visiteur non connecté. */
  email?: string;
  /** Lien du document concerné, requis quand `sujet = "document"`. */
  documentUrl?: string;
};

/** Demande de retrait pour atteinte au droit d'auteur. */
export type CopyrightReportPayload = {
  nomComplet: string;
  email: string;
  /** URL HTTP(S) de la page du document concerné. */
  documentUrl: string;
  titreDocument: string;
  message: string;
  /** Certification obligatoire de l'auteur ou de son représentant. */
  certification: true;
};

/** 2FA réservée aux comptes administrateurs. */
export type AdminTwoFactorStatus = {
  enabled: boolean;
  /** Codes de secours encore utilisables (0 si la 2FA est inactive). */
  recoveryCodesRemaining: number;
};

export type AdminTwoFactorSetup = {
  setupId: string;
  manualKey: string;
  /** URL HTTP(S) ou data URL de l'image QR temporaire. */
  qrCodeImageUrl: string;
};

export type AdminTwoFactorVerifyPayload = {
  setupId: string;
  code: string;
};

export type AdminTwoFactorVerifyResponse = {
  enabled: true;
  /** Exactement cinq codes en clair, renvoyés une seule fois. */
  recoveryCodes: string[];
};

/** Réponse de `POST /auth/login` quand un second facteur est attendu. */
export type TwoFactorChallengeRequired = { twoFactorRequired: true };

export type LoginResponse = Utilisateur | TwoFactorChallengeRequired;

export type TwoFactorChallengePayload = {
  /** Code TOTP à six chiffres, ou code de secours (`XXXX-XXXX-XXXX`). */
  code: string;
};

export type AdminTwoFactorDisablePayload = {
  motDePasse: string;
  /** Code TOTP à six chiffres, ou code de secours. */
  code: string;
};

export type ChangePasswordPayload = {
  currentPassword: string;
  newPassword: string;
};

/** Notification d'une action de l'équipe qui concerne le compte. */
export type Notification = {
  id: number;
  type: TypeNotification;
  titre: string;
  /** Raison donnée par l'équipe, telle quelle ; `null` s'il n'y en a pas. */
  message: string | null;
  /** Chemin du frontend à ouvrir (ex. `/documents/12`), ou `null`. */
  lien: string | null;
  lue: boolean;
  dateCreation: string;
};

export type NotificationSearchParams = {
  page?: number;
  pageSize?: number;
};

export type UnreadNotificationsCount = { count: number };
