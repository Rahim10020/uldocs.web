# Contrat d'API — UL Docs

Version : **1 (MVP)**
Source de vérité : `docs/database.sql` et `docs/academic-data.md`.

Règle : toute évolution du contrat se fait **ici d'abord**, puis dans
`packages/shared`. Le backend et le frontend ne doivent jamais diverger.

---

## 1. Conventions

| Sujet            | Règle                                                                 |
| ---------------- | --------------------------------------------------------------------- |
| Transport        | REST, JSON, UTF-8                                                     |
| Base d'URL       | `NEXT_PUBLIC_API_URL` (ex. `http://localhost:4000`)                   |
| Casse            | `snake_case` en base, `camelCase` dans l'API et en TypeScript         |
| Identifiants     | **entiers** (`number` en TS). Jamais de code académique dans une URL. |
| Dates            | ISO 8601 UTC (`2024-10-21T14:32:00.000Z`)                             |
| Valeurs absentes | `null` explicite, jamais `undefined` dans une réponse                 |
| Langue           | Français pour les libellés, anglais pour le code                      |

### Enveloppes

```ts
// Succès
type ApiResponse<T> = { ok: true; data: T };

// Erreur
type ApiErrorResponse = { ok: false; error: string; code?: string };

// Liste paginée
type PaginatedResponse<T> = {
  ok: true;
  data: T[];
  total: number;
  page: number;
  pageSize: number;
};
```

Le client `lib/api/client.ts` retire déjà l'enveloppe : les fonctions
renvoient directement `data` ou `Paginated<T>`.

### Authentification et fichiers P0

- L'authentification utilise une **session serveur**, identifiée par un cookie
  opaque `uldDocs_session` transmis avec `HttpOnly`, `Secure` en production et
  `SameSite=Lax`.
- Le serveur stocke uniquement l'identifiant hashé de la session dans PostgreSQL
  et conserve l'utilisateur, sa date d'expiration, la date de création et les
  métadonnées techniques minimales nécessaires à la révocation.
- Les cookies doivent être joints aux appels `fetch` par la configuration CORS
  autorisée avec `credentials: include`. Les JWT ne sont pas utilisés comme
  mécanisme principal de session.
- La connexion, la déconnexion, la suspension, la bannissement ou la suppression
  du compte invalident immédiatement les sessions concernées. La rotation du cookie
  est obligatoire après inscription, connexion et élévation de privilèges.
- Les documents, avatars et fichiers publics sont stockés hors PostgreSQL dans
  Cloudflare R2, avec les métadonnées et clés d'objet en base. L'upload est reçu
  par Express/`multer` ou via une URL pré-signée si nécessaire.
- Les preuves de retrait sont privées : aucune URL publique permanente n'est
  exposée. Le serveur génère une URL temporaire pour un administrateur autorisé.
- Les valeurs publiques doivent être servies via URL sécurisée/CDN, tandis que les
  preuves, fichiers supprimés et fichiers temporaires restent privés.

---

## 2. Mapping SQL → API

| Table               | Type TS            | Remarque                                       |
| ------------------- | ------------------ | ---------------------------------------------- |
| `FACULTE`           | `Faculte`          | `categorie` ∈ `faculte` / `ecole` / `institut` |
| `FILIERE`           | `Filiere`          | `code` peut être `null`                        |
| `NIVEAU`            | `Niveau`           | `ordre` : L1=1 … M2=5, Doctorat=6              |
| `SEMESTRE`          | `Semestre`         | `ordre` : S1=1 … S10=10                        |
| `UE`                | `UE`               | ex-`MATIERE`                                   |
| `ENSEIGNANT`        | `Enseignant`       |                                                |
| `UTILISATEUR`       | `Utilisateur`      | jamais de `mot_de_passe_hash` en sortie        |
| `DOCUMENT`          | `Document`         | `ue_id` → `ueId`                               |
| `TAG`               | `Tag`              |                                                |
| `SIGNALEMENT`       | `Signalement`      |                                                |
| `MODERATION_ACTION` | `ModerationAction` |                                                |

Colonnes non exposées : `mot_de_passe_hash`, `ip`, `date_suppression`,
`supprime_par`.

---

## 3. Enums (valeurs figées)

Les valeurs persistées sont contraintes en base par des `CHECK`; les
catégories calculées ne sont pas stockées. Les constantes TypeScript de
`packages/shared/src/enums.ts` sont la source unique de ces valeurs.

```ts
export type CategorieFaculte = "faculte" | "ecole" | "institut";
export type Role = "etudiant" | "moderateur" | "admin";
export type StatutUtilisateur = "actif" | "suspendu" | "supprime";
export const CATEGORIES_CONTRIBUTION = ["utilisateur", "contributeur"] as const;
export type CategorieContribution = (typeof CATEGORIES_CONTRIBUTION)[number];
export type StatutDocument = "en_attente" | "valide" | "signale" | "retire";

export type TypeDocument =
  "cours" | "annale" | "corrige" | "resume" | "td" | "autre";

export type FormatDocument = "pdf" | "docx" | "pptx" | "image";

export type MotifSignalement =
  | "contenu_illegal"
  | "erreur"
  | "doublon"
  | "mal_classe"
  | "qualite"
  | "droit_auteur"
  | "autre";

export type StatutSignalement = "ouvert" | "en_cours" | "traite" | "rejete";

export type ActionModeration =
  "valider" | "retirer" | "avertir" | "suspendre" | "bannir";

/** Décision sur un document en attente de validation. */
export type DecisionDocument = "publier" | "refuser";

export type TriDocuments = "pertinence" | "recent" | "populaire" | "mieux_note";
```

---

## 4. DTO publiques

### Configuration de la plateforme

```ts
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
```

Le document de configuration est global à la plateforme. `maxUploadSizeMb`
est un entier strictement positif; `allowedFormats` est un sous-ensemble non
vide des formats partagés. La mise à jour fusionne les champs fournis et
renvoie la configuration complète. L'état 2FA est propre à chaque compte
administrateur et n'appartient pas à cette configuration globale.

### Authentification à deux facteurs (comptes administrateurs uniquement)

La double authentification (2FA, codes TOTP à six chiffres compatibles avec
Google Authenticator, Authy, etc.) est **réservée aux comptes
administrateurs**. Les étudiants et les modérateurs ne la voient pas et ne
peuvent pas l'activer.

```ts
export type AdminTwoFactorStatus = {
  enabled: boolean;
  /** Codes de secours encore utilisables (0 si la 2FA est inactive). */
  recoveryCodesRemaining: number;
};
export type AdminTwoFactorSetup = {
  setupId: string;
  manualKey: string;
  qrCodeImageUrl: string;
};
export type AdminTwoFactorVerifyPayload = {
  setupId: string;
  code: string; // six chiffres
};
export type AdminTwoFactorVerifyResponse = {
  enabled: true;
  recoveryCodes: string[]; // exactement cinq, renvoyés une seule fois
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
```

**Activation** (session administrateur obligatoire, `403` sinon) :

- `POST /auth/2fa/setup` crée une configuration provisoire, conservée côté
  serveur et liée au compte, qui expire au bout de dix minutes. Un nouvel
  appel remplace la précédente. `409 CONFLICT` si la 2FA est déjà active.
- `qrCodeImageUrl` est une data URL d'image PNG. La clé manuelle (base32,
  groupée par quatre caractères) et le QR correspondent au même secret.
- `POST /auth/2fa/verify` active la 2FA uniquement après validation du TOTP et
  retourne les cinq codes de secours en clair une seule fois ; le serveur ne
  conserve que leurs empreintes. `409 CONFLICT` si la configuration
  provisoire est absente, expirée ou ne correspond pas à `setupId` ;
  `400 VALIDATION_ERROR` si le code est faux.
- `DELETE /auth/2fa/setup` annule la configuration provisoire (`204`, même
  s'il n'y en a pas). Il ne désactive pas une 2FA déjà active.
- Le secret est chiffré en base (AES-256-GCM, clé
  `TWO_FACTOR_ENCRYPTION_KEY` de l'API).

**Connexion d'un compte dont la 2FA est active** :

1. `POST /auth/login` vérifie l'email et le mot de passe comme d'habitude
   (mêmes erreurs). Si la 2FA est active, aucune session n'est ouverte :
   la réponse est `200 { twoFactorRequired: true }` et un cookie de
   vérification HTTP-only `uldDocs_2fa` (5 minutes) est posé.
2. `POST /auth/2fa/challenge` reçoit le code et, s'il est bon, ouvre la
   session (cookie de session, `Utilisateur` en réponse), efface le cookie
   de vérification et ferme la session précédente du navigateur, comme
   `POST /auth/login`.

Règles du second facteur :

- Code TOTP sur 30 secondes, avec une tolérance d'une période avant et après.
  Un code déjà accepté pour le compte ne peut pas être réutilisé.
- Un code de secours est accepté sans tenir compte de la casse, des espaces
  ni des tirets ; chacun ne sert qu'une fois.
- Code faux : `400 VALIDATION_ERROR`. Le cinquième code faux annule la
  vérification et répond `401 UNAUTHORIZED`.
- Vérification absente, expirée ou annulée : `401 UNAUTHORIZED`. Dans tous les
  cas de `401`, il faut se reconnecter avec le mot de passe.
- Compte devenu inactif entre-temps : `403 FORBIDDEN`.

**Désactivation** : `POST /auth/2fa/disable` (session administrateur) exige
le mot de passe et un code valide (TOTP ou secours). `400 VALIDATION_ERROR`
si l'un des deux est faux, `409 CONFLICT` si la 2FA n'est pas active. La
configuration est supprimée ; les codes de secours deviennent inutilisables.
Pour obtenir de nouveaux codes de secours, on désactive puis on réactive.

### Support

```ts
export const SUJETS_PROBLEME_SUPPORT = [
  "bug",
  "document",
  "compte",
  "autre",
] as const;
export type SujetProblemeSupport = (typeof SUJETS_PROBLEME_SUPPORT)[number];

export type ProblemReportPayload = {
  sujet: SujetProblemeSupport;
  details: string;
  email?: string;
  documentUrl?: string;
};
```

`POST /support/problem-reports` est public : une session n'est pas requise.
`details` contient entre 20 et 2000 caractères après suppression des espaces
superflus. `email` est facultatif, mais s'il est fourni il doit être valide
(254 caractères au plus). `documentUrl` (500 caractères au plus) est requis
quand `sujet = "document"` et ignoré pour les autres sujets. L'endpoint est
rate-limité et ne révèle jamais si l'email correspond à un compte existant.
Le signalement est enregistré dans `SUPPORT_REPORT`, rattaché au compte si une
session est ouverte, puis transmis par email (Brevo) à l'adresse de contact de
la configuration (`AdminSettings.contactEmail`). La réponse de cet email va à
l'`email` fourni, sinon à celui du compte connecté. Un échec d'envoi est
journalisé et ne fait pas échouer la requête. Réponse : `204`.

### Demande de retrait pour atteinte au droit d'auteur

```ts
export type CopyrightReportPayload = {
  nomComplet: string;
  email: string;
  documentUrl: string;
  titreDocument: string;
  message: string;
  certification: true;
};

export const STATUTS_DEMANDE_RETRAIT = [
  "en_attente",
  "retiree",
  "refusee",
] as const;
export type StatutDemandeRetrait = (typeof STATUTS_DEMANDE_RETRAIT)[number];

export const ACTIONS_DEMANDE_RETRAIT = ["retirer", "refuser"] as const;
export type ActionDemandeRetrait = (typeof ACTIONS_DEMANDE_RETRAIT)[number];

export type CopyrightReportSearchParams = {
  statut?: StatutDemandeRetrait;
  page?: number;
  pageSize?: number;
};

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

export type CopyrightReportDetail = CopyrightReportListItem & {
  message: string;
  certification: true;
  /** URL temporaire, accessible uniquement à un administrateur. */
  preuveUrl: string | null;
  traitePar: { id: number; nom: string } | null;
  dateTraitement: string | null;
  decision: ActionDemandeRetrait | null;
  raisonDecision: string | null;
};

export type DecideCopyrightReportPayload = {
  decision: ActionDemandeRetrait;
  raison: string;
};
```

`POST /support/copyright-reports` est public et reçoit un
`multipart/form-data`. Les champs texte sont ceux de `CopyrightReportPayload`;
le fichier facultatif `preuve` accepte PDF, JPG ou PNG (10 Mo maximum).
`nomComplet` contient entre 2 et 100 caractères, `titreDocument` entre 2 et 200,
et `message` entre 20 et 2000. `documentUrl` doit être une URL HTTP(S).
`certification` doit valoir `true`. L'endpoint est rate-limité.

- `email` : format valide, 254 caractères au plus ; `documentUrl` : 500
  caractères au plus.
- `certification` est envoyé en texte : seule la valeur `"true"` est acceptée.
- La preuve est reconnue d'après son contenu (signature PDF, JPEG ou PNG),
  jamais d'après son nom ; un autre contenu donne `400 VALIDATION_ERROR`, un
  fichier de plus de 10 Mo `413 PAYLOAD_TOO_LARGE`. Elle est stockée en privé
  (clé `preuves/…`) ; seul son nom d'origine (`preuveNom`) est conservé en
  clair.
- Réponse : `204`. Le demandeur n'a pas besoin de compte.

### 4.1 `DocumentListItem`

Version dénormalisée destinée aux cartes : un seul appel suffit, pas de
jointures côté client.

```ts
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
  niveau: string; // libellé, ex. "L1"
  semestre: string; // libellé, ex. "S1"
  filiere: { id: number; nom: string };
  faculte: {
    id: number;
    nom: string;
    categorie: CategorieFaculte;
    code: string;
  };
  uploader: { id: number; nom: string };
};
```

### 4.2 `DocumentDetail`

```ts
export type VoteDocument = "utile" | "inutile";

export type DocumentReaction = {
  votesUtiles: number;
  votesInutiles: number;
  /** Vote de l'utilisateur connecté, ou `null` s'il n'a pas voté. */
  voteUtilisateur: VoteDocument | null;
};

export type DocumentDetail = DocumentListItem & {
  tailleKo: number;
  langue: string;
  dateMiseAJour: string;
  enseignant: { id: number; nom: string } | null;
  tags: { id: number; nom: string }[];
  reaction: DocumentReaction;
  /**
   * Dernier retrait du document (signalement, refus en validation ou demande
   * de retrait pour droit d'auteur). `null` si `statut` n'est pas `retire`.
   */
  retrait: { raison: string | null; date: string } | null;
};
```

### 4.3 `DocumentSearchParams`

```ts
export type DocumentSearchParams = {
  q?: string;
  faculteId?: number;
  filiereId?: number;
  niveau?: string; // libellé : "L1", "M1"…
  semestre?: string; // libellé : "S1", "S7"…
  ueId?: number;
  type?: TypeDocument;
  format?: FormatDocument;
  anneeAcademique?: string; // "2024-2025"
  tri?: TriDocuments;
  page?: number; // défaut 1
  pageSize?: number; // défaut 20, max 50
};
```

**Règles de recherche :**

- `q` cherche dans `titre`, `description`, `UE.nom` et `UE.aliases`.
- `niveau` et `semestre` sont des **libellés**, pas des ids (décision MVP :
  un niveau n'a pas le même id d'une filière à l'autre).
- Les filtres se combinent en `AND`.
- Sans `tri`, `pertinence` si `q` est fourni, sinon `recent`.
- `total` reflète le nombre de résultats **avant** pagination.

### 4.4 Arbre académique

```ts
export type FaculteTree = Faculte & {
  filieres: (Filiere & {
    niveaux: (Niveau & {
      semestres: (Semestre & {
        ues: UE[];
      })[];
    })[];
  })[];
};
```

### 4.5 Modération

```ts
export type ReportSearchParams = {
  statut?: StatutSignalement;
  motif?: MotifSignalement;
  page?: number;
  pageSize?: number;
};

export type SignalementDocumentSummary = {
  id: number;
  titre: string;
  format: FormatDocument;
  statut: StatutDocument;
};

export type SignalementListItem = {
  id: number;
  document: SignalementDocumentSummary;
  signaleur: { id: number; nom: string };
  motif: MotifSignalement;
  commentaire: string | null;
  statut: StatutSignalement;
  dateSignalement: string;
};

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
  /** Nombre d'autres signalements sur le même document. */
  previousReportsCount: number;
};

export type ModerationActionPayload = {
  reportId: number;
  action: Exclude<ActionModeration, "valider">;
  raison: string;
};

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
```

### 4.6 Profil public

```ts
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
```

Le profil public ne contient **aucune donnée privée** : ni `email`, ni
`statut`, ni `derniereConnexion`, ni mot de passe.

### 4.7 Administration

```ts
export type AdminStatsPeriod = "7d" | "30d" | "12m";

export type AdminStatsPoint = {
  /** Date ISO du point, du plus ancien au plus récent. */
  date: string;
  utilisateurs: number;
  documents: number;
  telechargements: number;
  signalements: number;
};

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
  evolution: AdminStatsPoint[];
};

export type AuditAction =
  | "document_cree"
  | "document_modifie"
  | "document_retire"
  | "document_valide"
  | "document_supprime"
  | "signalement_traite"
  | "utilisateur_averti"
  | "utilisateur_suspendu"
  | "utilisateur_reactive"
  | "utilisateur_banni"
  | "role_modifie"
  | "deux_facteurs_reinitialises";

export type AuditTargetType =
  "document" | "utilisateur" | "signalement" | "systeme";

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

export type AuditPeriod = Exclude<AdminStatsPeriod, "12m">;

export type AuditSearchParams = {
  period?: AuditPeriod;
  action?: AuditAction;
  page?: number;
  pageSize?: number;
};

export type AdminSearchParams = {
  q?: string;
  page?: number;
  pageSize?: number;
};

export type AdminUserListItem = Utilisateur & {
  /** Nombre total de documents uploadés par ce compte, tous statuts confondus. */
  nbDocumentsUploades: number;
};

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

export type AdminUserSearchParams = {
  q?: string;
  role?: Role;
  contribution?: CategorieContribution;
  statut?: StatutUtilisateur;
  page?: number;
  pageSize?: number;
};

export type AdminUserUpdatePayload =
  | { role: "moderateur"; statut?: never; raison: string }
  | { statut: StatutUtilisateur; role?: never; raison: string };
```

Les points de `evolution` sont **cumulés** : le dernier point de la période
correspond au total affiché dans les cartes. Le graphique n'affiche qu'une
métrique à la fois et se base sur ces séries.

### 4.8 Arborescence administrative

```ts
export type AdminAcademicCounts = {
  /** Documents du sous-arbre, tous statuts confondus. */
  nbDocuments: number;
  /** Utilisateurs rattachés au sous-arbre. */
  nbUtilisateurs: number;
};

export type AdminUeNode = UE & { nbDocuments: number };

export type AdminSemestreNode = Semestre &
  AdminAcademicCounts & { ues: AdminUeNode[] };

export type AdminNiveauNode = Niveau &
  AdminAcademicCounts & { semestres: AdminSemestreNode[] };

export type AdminFiliereNode = Filiere &
  AdminAcademicCounts & { niveaux: AdminNiveauNode[] };

export type AdminFaculteNode = Faculte &
  AdminAcademicCounts & { filieres: AdminFiliereNode[] };

export type AdminFaculteTree = AdminFaculteNode[];

export type AdminFaculteCreatePayload = {
  nom: string;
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
```

- `AdminFaculteNode` regroupe facultés, écoles et instituts : la table
  `FACULTE` porte la catégorie.
- Les compteurs sont calculés sur **tout le sous-arbre**. `nbDocuments`
  inclut tous les statuts ; `nbUtilisateurs` est `0` pour un semestre ou une
  UE, qui ne portent pas d'utilisateurs.
- `nom` et `code` de structure sont uniques dans toute l'université. `code`
  de filière n'est pas unique (ex. « GC » existe deux fois) et peut être vide.
- Créer une filière avec `niveaux` crée chaque niveau et ses **deux**
  semestres standard (`SEMESTRES_PAR_NIVEAU`). Sans `niveaux`, la filière est
  créée vide.
- Créer un niveau crée ses deux semestres standard par défaut
  (`creerSemestres: false` pour les éviter).
- `nom` et `ordre` d'un niveau ou d'un semestre restent modifiables ; le
  parent d'un nœud n'est **jamais** modifiable par ces endpoints.

### 4.9 Notifications

```ts
export type TypeNotification =
  | "document_publie"
  | "document_refuse"
  | "document_retire"
  | "document_supprime"
  | "avertissement"
  | "compte_suspendu"
  | "compte_reactive"
  | "role_modifie"
  | "deux_facteurs_reinitialises";

export type Notification = {
  id: number;
  type: TypeNotification;
  /** Phrase courte, ex. « Ton document « Annale L1 » a été retiré ». */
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
```

L'auteur d'un document, ou le compte visé, est notifié de **chaque action de
l'équipe qui le concerne**. Ces notifications sont toujours envoyées : les
préférences de notification ne s'y appliquent pas. Personne n'est notifié
d'une action qu'il a faite lui-même.

| Événement                                          | `type`                        | `message`        |
| -------------------------------------------------- | ----------------------------- | ---------------- |
| Document publié depuis la file de validation       | `document_publie`             | raison ou `null` |
| Document refusé depuis la file de validation       | `document_refuse`             | raison           |
| Document retiré (signalement : retirer, suspendre) | `document_retire`             | raison           |
| Document supprimé par un administrateur            | `document_supprime`           | `null`           |
| Avertissement (signalement : avertir)              | `avertissement`               | raison           |
| Compte suspendu (signalement ou administration)    | `compte_suspendu`             | raison           |
| Compte réactivé                                    | `compte_reactive`             | raison           |
| Rôle modifié (promotion ou rétrogradation)         | `role_modifie`                | raison           |
| 2FA réinitialisée par un autre administrateur      | `deux_facteurs_reinitialises` | raison           |

- `lien` pointe vers le document concerné (visible par son auteur, même
  retiré) ou vers `/profil` pour les événements de compte ; `null` pour un
  document supprimé. Pour `deux_facteurs_reinitialises`, il pointe vers
  `/admin/parametres`, où la 2FA se réactive.
- Un bannissement ne crée pas de notification : le compte ne peut plus se
  connecter.
- La notification est créée dans la même transaction que l'action.

---

## 5. Endpoints V1

### Authentification

| Méthode  | Chemin                  | Entrée                         | Sortie                         |
| -------- | ----------------------- | ------------------------------ | ------------------------------ |
| `POST`   | `/auth/register`        | `RegisterPayload`              | `Utilisateur`                  |
| `POST`   | `/auth/login`           | `LoginPayload`                 | `LoginResponse`                |
| `POST`   | `/auth/logout`          | —                              | `204`                          |
| `POST`   | `/auth/forgot-password` | `{ email }`                    | `204`                          |
| `POST`   | `/auth/reset-password`  | `{ token, motDePasse }`        | `204`                          |
| `POST`   | `/auth/change-password` | `ChangePasswordPayload`        | `204`                          |
| `GET`    | `/auth/2fa/status`      | —                              | `AdminTwoFactorStatus`         |
| `POST`   | `/auth/2fa/setup`       | —                              | `AdminTwoFactorSetup`          |
| `POST`   | `/auth/2fa/verify`      | `AdminTwoFactorVerifyPayload`  | `AdminTwoFactorVerifyResponse` |
| `DELETE` | `/auth/2fa/setup`       | —                              | `204`                          |
| `POST`   | `/auth/2fa/challenge`   | `TwoFactorChallengePayload`    | `Utilisateur`                  |
| `POST`   | `/auth/2fa/disable`     | `AdminTwoFactorDisablePayload` | `204`                          |

La session courante se lit avec `GET /users/me` (`Utilisateur`, `401` sans
session valide).

#### Règles d'authentification (P0)

Validation (`400 VALIDATION_ERROR` sinon) :

- `email` : espaces retirés, converti en minuscules, format email valide,
  254 caractères maximum.
- `nom` : au moins 2 caractères après suppression des espaces superflus,
  100 caractères maximum.
- Mot de passe (`motDePasse`, `newPassword`) : 8 à 72 caractères, et 72 octets
  UTF-8 maximum (limite de bcrypt).
- `faculteId`, `filiereId`, `niveauId` à l'inscription : facultatifs ;
  `filiereId` doit appartenir à `faculteId` et `niveauId` à `filiereId`.

Session :

- Le cookie `uldDocs_session` contient un jeton aléatoire de 256 bits. Seule
  son empreinte SHA-256 est stockée (`SESSION.identifiant_hash`).
- Durée de vie absolue : 7 jours par défaut (`SESSION_MAX_AGE_SECONDS`).
  Une session expirée est supprimée à sa lecture et renvoie `401`.
- Une session n'est valide que si le compte est `actif`.
- Les requêtes qui modifient l'état (`POST`, `PUT`, `PATCH`, `DELETE`) dont
  l'en-tête `Origin` ne correspond pas à l'origine autorisée du frontend
  renvoient `403 FORBIDDEN`.

Comportement des endpoints :

- `POST /auth/register` : `201` avec l'`Utilisateur` créé (`role = etudiant`,
  `statut = actif`) et ouvre une session. Email déjà utilisé : `409 CONFLICT`.
- `POST /auth/login` : `200` avec l'`Utilisateur`, ouvre une nouvelle session,
  supprime la session présentée dans la requête s'il y en a une et met à jour
  `derniereConnexion`. Email inconnu, mot de passe faux ou compte `supprime` :
  `401 UNAUTHORIZED` avec le même message, pour ne pas révéler l'existence du
  compte. Compte `suspendu` (mot de passe correct) : `403 FORBIDDEN`.
- `POST /auth/logout` : supprime la session et efface le cookie. Toujours
  `204`, même sans session.
- `POST /auth/change-password` : exige une session (`401` sinon). Mot de passe
  actuel incorrect, ou nouveau mot de passe identique à l'actuel :
  `400 VALIDATION_ERROR`. En cas de succès, toutes les autres sessions du
  compte sont supprimées et la session courante est remplacée par une nouvelle
  (rotation du cookie).
- `POST /auth/forgot-password` : toujours `204`, que l'email existe ou non.
  Pour un compte `actif`, les jetons de réinitialisation encore valides sont
  annulés et un nouveau jeton (256 bits, valable 1 heure, usage unique,
  stocké sous forme d'empreinte dans `PASSWORD_RESET_TOKEN`) est envoyé par
  email sous la forme `<origine du frontend>/reinitialiser-mot-de-passe?token=<jeton>`.
- `POST /auth/reset-password` : jeton inconnu, expiré ou déjà utilisé :
  `400 VALIDATION_ERROR`. En cas de succès, le mot de passe est remplacé, le
  jeton est marqué utilisé et **toutes** les sessions du compte sont
  supprimées. Aucune session n'est ouverte : l'utilisateur se reconnecte.

Limitation de débit (`429 RATE_LIMITED`, en-tête `Retry-After`). Beaucoup
d'étudiants partagent la même adresse IP publique (réseau du campus) : les
tentatives sur un compte sont comptées par couple IP + email, et les plafonds
par IP seule restent larges.

| Endpoint                     | Limite                                             |
| ---------------------------- | -------------------------------------------------- |
| `/auth/login`                | 10 / 15 min par IP + email, et 100 / 15 min par IP |
| `/auth/register`             | 30 / heure par IP                                  |
| `/auth/forgot-password`      | 5 / heure par IP + email, et 30 / heure par IP     |
| `/auth/reset-password`       | 20 / 15 min par IP                                 |
| `/auth/2fa/challenge`        | 30 / 15 min par IP                                 |
| `/support/problem-reports`   | 10 / heure par IP                                  |
| `/support/copyright-reports` | 10 / heure par IP                                  |
| `/auth/2fa/disable`          | 10 / 15 min par IP                                 |

Les compteurs sont en mémoire (une seule instance d'API en V1).

`UpdateProfilePayload` permet de compléter ou de modifier le profil via
`PATCH /users/me` :

```ts
export type UpdateProfilePayload = {
  nom?: string;
  faculteId?: number | null;
  filiereId?: number | null;
  niveauId?: number | null;
};

export type ChangePasswordPayload = {
  currentPassword: string;
  newPassword: string;
};
```

- `nom` est facultatif, mais s'il est fourni il doit contenir au moins
  2 caractères après suppression des espaces superflus. L'email n'est pas
  modifiable depuis cet endpoint.
- `null` efface explicitement la valeur.
- `filiereId` doit appartenir à `faculteId`, et `niveauId` à `filiereId`. La
  cohérence est vérifiée sur le profil obtenu, valeurs déjà enregistrées
  comprises (`400 VALIDATION_ERROR` sinon).
- L'endpoint exige une session (`401` sinon).

### Support

| Méthode | Chemin                       | Entrée                 | Sortie |
| ------- | ---------------------------- | ---------------------- | ------ |
| `POST`  | `/support/problem-reports`   | `ProblemReportPayload` | `204`  |
| `POST`  | `/support/copyright-reports` | `multipart/form-data`  | `204`  |

### Académique

| Méthode | Chemin                   | Sortie          |
| ------- | ------------------------ | --------------- |
| `GET`   | `/academic/tree`         | `FaculteTree[]` |
| `GET`   | `/facultes`              | `Faculte[]`     |
| `GET`   | `/facultes/:id/filieres` | `Filiere[]`     |
| `GET`   | `/filieres/:id/niveaux`  | `Niveau[]`      |
| `GET`   | `/niveaux/:id/semestres` | `Semestre[]`    |
| `GET`   | `/semestres/:id/ues`     | `UE[]`          |

`/academic/tree` est la source unique pour la cascade d'upload et les
filtres : une requête, mise en cache côté client (TanStack Query, `staleTime`
long).

### Documents

| Méthode  | Chemin                    | Entrée                             | Sortie                        |
| -------- | ------------------------- | ---------------------------------- | ----------------------------- |
| `GET`    | `/documents`              | `DocumentSearchParams`             | `Paginated<DocumentListItem>` |
| `GET`    | `/documents/:id`          | —                                  | `DocumentDetail`              |
| `GET`    | `/documents/mine`         | `page`, `pageSize`                 | `Paginated<DocumentListItem>` |
| `GET`    | `/documents/favorites`    | `page`, `pageSize`                 | `Paginated<DocumentListItem>` |
| `POST`   | `/documents`              | `multipart/form-data`              | `DocumentDetail`              |
| `PATCH`  | `/documents/:id`          | `DocumentUpdatePayload`            | `DocumentDetail`              |
| `DELETE` | `/documents/:id`          | —                                  | `204`                         |
| `POST`   | `/documents/:id/download` | —                                  | `{ url: string }`             |
| `POST`   | `/documents/:id/favorite` | —                                  | `204`                         |
| `DELETE` | `/documents/:id/favorite` | —                                  | `204`                         |
| `PUT`    | `/documents/:id/reaction` | `{ valeur: VoteDocument \| null }` | `DocumentReaction`            |
| `POST`   | `/documents/:id/report`   | `{ motif, commentaire? }`          | `Signalement`                 |

- Les listes publiques ne renvoient que `statut = "valide"`.
- L'auteur voit aussi ses documents `en_attente` dans `/documents/mine`.
- `PATCH /documents/:id` et `DELETE /documents/:id` sont réservés à l'auteur
  du document ou à un administrateur (`403` sinon).
- Un document supprimé (voir ci-dessous) est traité comme inexistant par tous
  les endpoints `/documents` : `404` sur `GET`, `PATCH`, `DELETE`, `download`,
  `favorite`, `reaction` et `report`, et absence des listes publiques, de
  `/documents/mine`, de `/documents/favorites` et de `/admin/documents`.
- `GET /documents/favorites` exige une session (401 sinon) et ne renvoie que
  les documents validés, triés du plus récent au plus ancien.
- `POST /documents/:id/download` exige une session (401 sinon) et enregistre
  une ligne `TELECHARGEMENT`. L'aperçu reste public.
- `estFavori` vaut `false` pour un visiteur non connecté.
- `PUT /documents/:id/reaction` exige une session (401 sinon). La valeur
  `null` retire le vote. Un utilisateur ne peut avoir qu'une réaction par
  document ; changer de valeur déplace son vote.
- `POST` / `DELETE /documents/:id/favorite` exigent une session (401 sinon) et
  sont idempotents.
- `POST /documents/:id/report` exige une session (401 sinon). `motif` doit
  appartenir à `MotifSignalement`, sauf `droit_auteur` qui utilise le formulaire
  public `/support/copyright-reports`; `commentaire` est optionnel (1000
  caractères max). Le signalement est créé avec le statut `ouvert`.

```ts
export type ReportDocumentPayload = {
  motif: MotifSignalement;
  commentaire?: string;
};
```

#### Règles d'implémentation des documents

Visibilité et compteurs :

- Un document `valide` est public. Un document `en_attente`, `signale` ou
  `retire` n'est visible (détail, téléchargement, favori, réaction,
  signalement) que par son auteur, les modérateurs et les administrateurs ;
  les autres reçoivent `404`, jamais `403`, pour ne pas révéler son existence.
- Pour un document `retire`, `GET /documents/:id` renseigne `retrait` avec
  la raison et la date de la dernière action de modération qui l'a retiré
  (`retirer`, `suspendre` ou `bannir`) ; `raison` vaut `null` si aucune trace
  n'existe. Le frontend affiche alors un bandeau « Document retiré » à la place
  de l'aperçu et du téléchargement.
- `GET /documents/:id` compte une vue pour chaque consultation d'un document
  `valide` par une autre personne que son auteur (`nb_vues`).
- `POST /documents/:id/download` ajoute une ligne `TELECHARGEMENT`
  (utilisateur, empreinte HMAC de l'adresse IP dans `ip`) et incrémente
  `nb_telechargements`, en une transaction. Limite : 200 par heure et par
  compte.

Recherche (`GET /documents`) :

- La correspondance de `q` est littérale et insensible à la casse et aux
  accents (`unaccent` + `ILIKE`, `%` et `_` échappés) : « economie » trouve
  « Économie », « oeuvre » trouve « œuvre ». Pertinence : titre (3) + UE ou alias (2) +
  description (1) ; à score égal, du plus récent au plus ancien.
- `populaire` trie par téléchargements, `mieux_note` par note moyenne ; à
  égalité, l'identifiant le plus récent d'abord.
- Un filtre vide est ignoré ; une valeur invalide (type, format, tri,
  identifiant, année hors format `AAAA-AAAA+1`) renvoie `400`. `pageSize`
  au-delà de 50 est ramené à 50.
- `/documents/mine` et `/documents/favorites` trient du plus récent au plus
  ancien (`date_upload`). `/documents/mine` liste tous les statuts.

Upload (`POST /documents`, réponse `201` avec `DocumentDetail`) :

- Champs multipart : ceux de `DocumentCreatePayload` en texte, fichier dans
  `fichier`. `langue` vaut `fr` par défaut ; `nbPages` vaut `1` pour une
  image, sinon `null` s'il n'est pas fourni.
- Le format est déterminé par le **contenu** du fichier (signature PDF, JPEG,
  PNG ; archive DOCX ou PPTX), jamais par son nom ni son type déclaré. Un
  contenu non reconnu ou un format absent de `allowedFormats` renvoie `400`.
- Au-delà de `maxUploadSizeMb` : `413 PAYLOAD_TOO_LARGE`. Une UE ou un
  enseignant inconnu renvoie `400` et rien n'est stocké.
- Limite : 30 envois par heure et par compte (`429`).
- Création, modification et suppression ajoutent respectivement
  `document_cree`, `document_modifie` et `document_supprime` au journal
  d'audit.

Fichiers :

- Objet privé `documents/<aléatoire>.<pdf|docx|pptx|jpg|png>` ; la colonne
  `fichier_url` contient cette clé. `fichierUrl` est l'URL absolue
  `<API_PUBLIC_URL>/files/documents/<fichier>` (aperçu, `inline`) ; la
  réponse de `download` donne `<API_PUBLIC_URL>/files/download/documents/<fichier>`
  (`attachment`, nom de fichier tiré du titre).
- Ces URL, publiques et impossibles à deviner, ne servent le fichier que si le
  document existe, n'est pas supprimé et n'est pas `retire` (`404` sinon).
  DOCX et PPTX sont toujours proposés en téléchargement.

Signalement (`POST /documents/:id/report`, réponse `201`) :

- Signaler son propre document : `403`. Un second signalement du même
  document par la même personne, tant que le premier est `ouvert` ou
  `en_cours` : `409 CONFLICT`. Limite : 20 par heure et par compte.

#### Suppression, retrait et purge d'un document

Un document n'est **jamais effacé physiquement** de la base en V1. Trois
opérations distinctes existent :

| Opération   | Déclencheur                         | Acteur                   | Effet                                                               |
| ----------- | ----------------------------------- | ------------------------ | ------------------------------------------------------------------- |
| Suppression | `DELETE /documents/:id`             | Auteur ou administrateur | `date_suppression` et `supprime_par` renseignés ; `statut` inchangé |
| Retrait     | `/moderation/…`, demande de retrait | Modérateur ou admin      | `statut → retire` (règles de la section Modération)                 |
| Purge       | Hors V1                             | Administrateur           | Fichier effacé du stockage, métadonnées conservées, entrée d'audit  |

Règles de la suppression (`DELETE /documents/:id`) :

- Elle est autorisée quel que soit le `statut`, y compris `signale` ou
  `retire`. Le `statut` éditorial est conservé pour la modération.
- Le fichier cesse d'être accessible publiquement : l'objet est rendu privé ou
  déplacé vers un emplacement privé, et plus aucune URL de téléchargement
  n'est émise.
- Les signalements, actions de modération, téléchargements et demandes de
  retrait liés sont conservés. Les signalements encore ouverts restent
  visibles et traitables depuis `/reports`.
- Les favoris, réactions et tags liés sont conservés en base mais ne sont plus
  exposés.
- Une entrée `document_supprime` (cible `document`) est ajoutée au journal
  d'audit, avec l'acteur.
- La réponse est `204`. Une seconde suppression renvoie `404`.
- La restauration d'un document supprimé et la purge définitive des fichiers
  ne font pas partie de la V1 ; le modèle de données les permet sans
  migration destructive.

Intégrité en base : les tables qui servent de trace (`SIGNALEMENT`,
`MODERATION_ACTION`, `TELECHARGEMENT`) référencent `DOCUMENT` sans
suppression en cascade, afin qu'un effacement accidentel soit refusé par la
base. Seules les données d'interaction (`FAVORI`, `REACTION`, `DOCUMENT_TAG`,
`VERSION_DOCUMENT`) suivent le document en cascade.

- Upload : formats issus des valeurs partagées, champ
  `certification = true` obligatoire. La limite de taille et les formats
  effectifs sont ceux retournés par `GET /settings`. Le document est créé en
  `en_attente` si `manualDocumentValidation` est actif, sinon en `valide`.
- Un appel crée **un seul document** : le frontend enchaîne les appels pour un
  import multi-fichiers (10 fichiers maximum par import).

```ts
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
```

### Profil

| Méthode  | Chemin                  | Entrée                         | Sortie                        |
| -------- | ----------------------- | ------------------------------ | ----------------------------- |
| `GET`    | `/users/me`             | —                              | `Utilisateur`                 |
| `DELETE` | `/users/me`             | —                              | `204`                         |
| `PATCH`  | `/users/me`             | `UpdateProfilePayload`         | `Utilisateur`                 |
| `POST`   | `/users/me/avatar`      | `multipart/form-data`          | `AvatarUploadResponse`        |
| `GET`    | `/users/me/preferences` | —                              | `UserPreferences`             |
| `PATCH`  | `/users/me/preferences` | `UpdateUserPreferencesPayload` | `UserPreferences`             |
| `GET`    | `/users/me/documents`   | `page`, `pageSize`             | `Paginated<DocumentListItem>` |
| `GET`    | `/users/:id`            | —                              | `PublicUserProfile`           |
| `GET`    | `/users/:id/documents`  | `page`, `pageSize`             | `Paginated<DocumentListItem>` |

- `GET /users/:id` et `GET /users/:id/documents` sont publics : aucune session
  n'est requise.
- Ces endpoints renvoient `404` si l'utilisateur n'existe pas ou si son compte
  est supprimé (anonymisé).
- `GET /users/me/documents` est un alias de `GET /documents/mine`.
- `stats` porte sur les documents `valide` non supprimés de l'utilisateur.
  `rank.position` : rang par points décroissants (à égalité, l'inscription la
  plus ancienne d'abord) parmi les comptes non supprimés, dont le nombre
  donne `rank.totalContributors`.
- `GET /users/:id/documents` ne renvoie que les documents `statut = "valide"`,
  triés du plus récent au plus ancien, comme les autres listes publiques.
- La suppression de son propre compte invalide la session. Un administrateur
  ne peut pas supprimer le dernier compte administrateur actif (`409 CONFLICT`).

#### Suppression de son compte (`DELETE /users/me`)

La ligne `UTILISATEUR` n'est pas effacée : les traces (signalements, audit,
modération, téléchargements) la référencent. La suppression est logique et
anonymise le compte, en une transaction :

- `statut → supprime`, `nom → "Compte supprimé"`,
  `email → supprime-<id>@uldocs.invalid` (l'adresse d'origine redevient libre
  pour une nouvelle inscription), mot de passe remplacé par une valeur
  aléatoire, `avatar_url`, faculté, filière et niveau vidés.
- Toutes les sessions, les jetons de réinitialisation et la configuration 2FA
  du compte sont supprimés ; le cookie est effacé.
- Ses documents non encore supprimés le sont selon les règles de
  `DELETE /documents/:id` (`date_suppression`, `supprime_par` = le compte,
  entrée d'audit `document_supprime` par document).
- Commentaires, notes et réactions restent en base ; l'auteur apparaît sous le
  nom `Compte supprimé`.
- La photo de profil est effacée du stockage.
- Réponse `204`. Un administrateur actif seul de son rôle reçoit
  `409 CONFLICT` et rien n'est modifié.

#### Photo de profil

`POST /users/me/avatar` reçoit un fichier unique dans le champ
`multipart/form-data` `avatar` et renvoie l'URL stockée :

```ts
export type AvatarUploadResponse = {
  avatarUrl: string;
};
```

- Formats acceptés : `image/jpeg` (JPG) et `image/png` (PNG), `400
VALIDATION_ERROR` sinon.
- Taille maximale : 2 Mo, `400 VALIDATION_ERROR` au-delà.
- L'utilisateur doit être connecté (`401` sinon).
- Le format est vérifié sur le contenu du fichier, pas sur son nom ni son type
  déclaré. Un fichier absent, illisible ou envoyé dans un autre champ renvoie
  `400 VALIDATION_ERROR`.
- L'image est recadrée au carré (256 × 256), réencodée en WebP et débarrassée
  de ses métadonnées (EXIF, position GPS). La photo précédente est effacée.
- Limite : 20 envois par heure et par compte (`429 RATE_LIMITED`).
- L'avatar ne peut pas être défini via `PATCH /users/me` : cet endpoint ne
  modifie que le nom et les informations académiques.

Stockage : l'objet est privé (R2, ou dossier local `STORAGE_DIR` hors
production). `avatar_url` contient sa clé (`avatars/<aléatoire>.webp`) et
l'API expose l'URL absolue `<API_PUBLIC_URL>/avatars/<aléatoire>.webp`.
`GET /avatars/:fichier` est public, sert l'image avec un cache long
(`immutable` : chaque envoi crée une nouvelle clé) et renvoie `404` pour une
clé inconnue.

#### Préférences de compte

```ts
export const LANGUES = ["fr"] as const;
export type Langue = (typeof LANGUES)[number];

export type NotificationPreferences = {
  newDocuments: boolean;
  documentInteractions: boolean;
};

export type UserPreferences = {
  langue: Langue;
  notifications: NotificationPreferences;
};

export type UpdateUserPreferencesPayload = {
  langue?: Langue;
  notifications?: Partial<NotificationPreferences>;
};
```

- Ces endpoints exigent une session (`401` sinon).
- Valeurs par défaut : `langue = "fr"`, `notifications.newDocuments = true`,
  `notifications.documentInteractions = true`.
- `PATCH` fusionne les champs fournis : les notifications absentes conservent
  leur valeur actuelle.
- Une langue hors de `LANGUES` ou une notification non booléenne renvoie
  `400 VALIDATION_ERROR`.
- V1 : seule la langue française est proposée. L'anglais sera ajouté avec
  l'interface multilingue.
- `GET` sans préférences enregistrées renvoie les valeurs par défaut sans rien
  écrire ; le premier `PATCH` crée la ligne `PREFERENCE_UTILISATEUR`.
- Correspondance SQL : `notifications.newDocuments` ↔
  `notifications_nouvelles_documents`, `notifications.documentInteractions` ↔
  `notifications_reponses`. `notifications_email` n'est pas exposée en V1.

### Notifications

| Méthode | Chemin                        | Entrée                     | Sortie                     |
| ------- | ----------------------------- | -------------------------- | -------------------------- |
| `GET`   | `/notifications`              | `NotificationSearchParams` | `Paginated<Notification>`  |
| `GET`   | `/notifications/unread-count` | —                          | `UnreadNotificationsCount` |
| `POST`  | `/notifications/:id/read`     | —                          | `204`                      |
| `POST`  | `/notifications/read-all`     | —                          | `204`                      |

- Session requise (`401` sinon). Chacun ne voit et ne modifie que ses propres
  notifications : l'id d'une notification d'un autre compte renvoie `404`.
- `GET /notifications` trie de la plus récente à la plus ancienne ;
  `pageSize` vaut 20 par défaut, 50 au maximum.
- Marquer comme lue est idempotent.

### Modération et administration (phase finale V1)

| Méthode  | Chemin                                  | Entrée                          | Sortie                               |
| -------- | --------------------------------------- | ------------------------------- | ------------------------------------ |
| `GET`    | `/reports`                              | `ReportSearchParams`            | `Paginated<SignalementListItem>`     |
| `GET`    | `/reports/:id`                          | —                               | `SignalementDetail`                  |
| `PATCH`  | `/reports/:id`                          | `RejectReportPayload`           | `SignalementDetail`                  |
| `POST`   | `/moderation/actions`                   | `ModerationActionPayload`       | `SignalementDetail`                  |
| `GET`    | `/moderation/documents`                 | `PendingDocumentsParams`        | `Paginated<DocumentListItem>`        |
| `POST`   | `/moderation/documents/:id/decision`    | `DocumentDecisionPayload`       | `DocumentDetail`                     |
| `GET`    | `/admin/copyright-reports`              | `CopyrightReportSearchParams`   | `Paginated<CopyrightReportListItem>` |
| `GET`    | `/admin/copyright-reports/:id`          | —                               | `CopyrightReportDetail`              |
| `PATCH`  | `/admin/copyright-reports/:id`          | `DecideCopyrightReportPayload`  | `CopyrightReportDetail`              |
| `GET`    | `/admin/stats`                          | `AdminStatsPeriod`              | `AdminStats`                         |
| `PATCH`  | `/admin/settings`                       | `AdminSettingsUpdatePayload`    | `AdminSettings`                      |
| `GET`    | `/settings`                             | —                               | `AdminSettings`                      |
| `GET`    | `/admin/audit`                          | `AuditSearchParams`             | `Paginated<AuditEntry>`              |
| `GET`    | `/admin/users`                          | `AdminUserSearchParams`         | `Paginated<AdminUserListItem>`       |
| `GET`    | `/admin/users/:id`                      | —                               | `AdminUserDetail`                    |
| `PATCH`  | `/admin/users/:id`                      | `AdminUserUpdatePayload`        | `AdminUserListItem`                  |
| `POST`   | `/admin/users/:id/2fa/reset`            | `AdminTwoFactorResetPayload`    | `204`                                |
| `GET`    | `/admin/documents`                      | `AdminSearchParams`             | `Paginated<DocumentListItem>`        |
| `GET`    | `/admin/academic/tree`                  | —                               | `AdminFaculteTree`                   |
| `POST`   | `/admin/academic/facultes`              | `AdminFaculteCreatePayload`     | `AdminFaculteNode`                   |
| `PATCH`  | `/admin/academic/facultes/:id`          | `AdminFaculteUpdatePayload`     | `AdminFaculteNode`                   |
| `DELETE` | `/admin/academic/facultes/:id`          | —                               | `204`                                |
| `POST`   | `/admin/academic/facultes/bulk-delete`  | `AdminFaculteBulkDeletePayload` | `AdminFaculteBulkDeleteResult`       |
| `POST`   | `/admin/academic/facultes/:id/filieres` | `AdminFiliereCreatePayload`     | `AdminFiliereNode`                   |
| `PATCH`  | `/admin/academic/filieres/:id`          | `AdminFiliereUpdatePayload`     | `AdminFiliereNode`                   |
| `DELETE` | `/admin/academic/filieres/:id`          | —                               | `204`                                |
| `POST`   | `/admin/academic/filieres/:id/niveaux`  | `AdminNiveauCreatePayload`      | `AdminNiveauNode`                    |
| `PATCH`  | `/admin/academic/niveaux/:id`           | `AdminNiveauUpdatePayload`      | `AdminNiveauNode`                    |
| `DELETE` | `/admin/academic/niveaux/:id`           | —                               | `204`                                |
| `POST`   | `/admin/academic/niveaux/:id/semestres` | `AdminSemestreCreatePayload`    | `AdminSemestreNode`                  |
| `PATCH`  | `/admin/academic/semestres/:id`         | `AdminSemestreUpdatePayload`    | `AdminSemestreNode`                  |
| `DELETE` | `/admin/academic/semestres/:id`         | —                               | `204`                                |
| `POST`   | `/admin/academic/semestres/:id/ues`     | `AdminUeCreatePayload`          | `AdminUeNode`                        |
| `PATCH`  | `/admin/academic/ues/:id`               | `AdminUeUpdatePayload`          | `AdminUeNode`                        |
| `DELETE` | `/admin/academic/ues/:id`               | —                               | `204`                                |

- Les endpoints de modération exigent une session avec le rôle `moderateur`
  ou `admin` (`401` sans session, `403` sinon).
- Les endpoints `/admin/*` exigent le rôle `admin` (`401` sans session, `403`
  sinon).
- Les demandes de retrait pour atteinte au droit d'auteur sont distinctes des
  signalements classiques. Seul un administrateur peut lister, consulter ou
  traiter ces demandes (`401` sans session, `403` pour tout rôle autre que
  `admin`). Les endpoints de signalement classiques ne renvoient pas les
  demandes de retrait.
- `GET /admin/copyright-reports` filtre par `statut`, trie de la plus récente à
  la plus ancienne et accepte `page` / `pageSize` (10 par défaut, maximum 50).
- `PATCH /admin/copyright-reports/:id` traite uniquement une demande
  `en_attente`. `decision = "retirer"` retire le document UL Docs visé et passe
  la demande à `retiree`; `decision = "refuser"` la passe à `refusee`. Dans les
  deux cas, `raison` est obligatoire (10 à 1000 caractères), le décideur et la
  date sont enregistrés, et une demande déjà traitée renvoie `409
ALREADY_PROCESSED`.
- Lorsqu'une demande vise un document UL Docs, son URL est résolue vers le
  document correspondant. Le retrait accepté rend le document indisponible.
  Les preuves téléversées sont conservées ; seul le détail admin expose
  `preuveUrl`, une URL temporaire inaccessible aux modérateurs.
- Une URL vise un document UL Docs quand son hôte est celui du frontend
  (`WEB_ORIGIN`) et son chemin `/documents/:id`. Avec `decision = "retirer"`,
  si ce document n'existe pas, la requête répond `404 NOT_FOUND` et la demande
  reste `en_attente` (l'admin peut la refuser). Une URL externe est acceptée :
  la demande passe à `retiree` sans toucher aux documents.
- Le retrait d'un document par une demande, dans la même transaction que la
  décision : `statut → retire`, trace `MODERATION_ACTION` (`retirer`, raison
  de la décision, administrateur décideur), entrée d'audit `document_retire` (`details` :
  « Retrait pour atteinte au droit d'auteur (demande n° X). Motif : … ») et
  notification `document_retire` à l'auteur, avec la raison. Si le document
  était déjà retiré, seule la demande change.
- Une fois la décision enregistrée, le demandeur reçoit un email (Brevo) à
  l'adresse de sa demande : décision (retrait accepté ou demande non retenue),
  document visé et `raison`. La réponse à cet email va à
  `AdminSettings.contactEmail`. Un échec d'envoi est journalisé et ne fait pas
  échouer la décision. Aucun email n'est envoyé quand la décision échoue
  (`404`, `409`).
- `preuveUrl` est une URL de l'API (`/files/preuves/…?expires=…&signature=…`),
  signée et valable 15 minutes ; au-delà, ou modifiée, elle répond `404`.
  `null` s'il n'y a pas de preuve.
- `GET /settings` est public et renvoie uniquement la configuration nécessaire
  au comportement du site. `PATCH /admin/settings` est réservé aux admins.
  Stockage : une ligne `ADMIN_SETTING` par champ de premier niveau
  d'`AdminSettings` (`cle` = nom du champ, `valeur` = JSON). Un champ absent ou
  invalide prend sa valeur par défaut (taille 20 Mo, tous les formats,
  validation manuelle inactive : publication directe, inscriptions ouvertes) ; `maxUploadSizeMb` est
  plafonné à 100.
  L'inscription, l'upload et la publication appliquent cette configuration
  côté serveur ; le frontend ne remplace pas ces contrôles :
  - `registrationsEnabled = false` : `POST /auth/register` répond `403`.
  - `maintenanceMode = true` : toute requête répond `503 MAINTENANCE`, sauf
    `/health`, `GET /settings`, `/auth/*` et les sessions administrateur
    (un administrateur doit pouvoir se connecter pour lever la maintenance).
  - La configuration est relue au plus toutes les 5 secondes.
- `PATCH /admin/settings` : au moins un champ, aucun champ inconnu (`400`).
  `contactName` 1 à 100 caractères, `contactEmail` email valide,
  `maxUploadSizeMb` entier de 1 à 100, `allowedFormats` non vide (doublons
  retirés), booléens stricts. `adminNotifications` peut être partiel : il est
  fusionné avec la valeur courante.
- `GET /admin/stats` accepte `period=7d|30d|12m` (défaut : `30d`). Les totaux
  proviennent des données réelles ; `evolution` contient des séries cumulées
  sur la période : un point par jour UTC (`7d`, `30d`) ou par mois (`12m`),
  daté du début du jour ou du mois, dont la valeur compte tout ce qui a été
  créé jusqu'à la fin de cet intervalle. Utilisateurs : comptes non bannis ;
  documents : non supprimés ; `signalements.enAttente` : `ouvert` ou
  `en_cours` (la série compte tous les signalements reçus).
- `GET /admin/audit` trie du plus récent au plus ancien, filtre par `period`
  (`7d` ou `30d`, défaut `30d`) et `action`, puis pagine avec `page` /
  `pageSize` (20 par défaut, 50 au maximum). `cible.libelle` est le titre du
  document, le nom du compte ou, pour un signalement, le titre du document
  signalé ; `null` si la cible n'existe plus. La période est calculée à partir de l'heure courante UTC et
  inclut les entrées dont `dateAction` est supérieure ou égale à la borne.
- `GET /admin/users` accepte `q`, `role`, `contribution`, `statut`, `page` et
  `pageSize`. Les filtres se combinent en `AND`; `q` cherche dans le nom et
  l'email. Le tri est du plus récent au plus ancien. `pageSize` vaut 8 par
  défaut, avec un maximum de 50.
- `contribution=utilisateur` signifie `nbDocumentsUploades = 0`;
  `contribution=contributeur` signifie `nbDocumentsUploades >= 1`. La
  contribution est indépendante du rôle : un modérateur ou un administrateur
  peut aussi être contributeur. Le compte « utilisateur » de la maquette est
  un étudiant sans document uploadé.
- `nbDocumentsUploades` compte tous les documents rattachés à l'uploader, quel
  que soit leur statut.
- `GET /admin/users/:id` est réservé aux administrateurs. Il renvoie les
  informations privées du compte (sans téléphone ni mot de passe), les
  statistiques calculées sur tous ses documents, les entrées d'audit où le
  compte est la cible d'une action de modération (50 au plus) et ses cinq
  documents non supprimés les plus récents, tous statuts confondus. Un identifiant inexistant renvoie
  `404 NOT_FOUND`.
- `GET /admin/documents` accepte `q`, `faculteId`, `type`, `anneeAcademique`,
  `tri`, `page` et `pageSize`. Les filtres se combinent en `AND`; `q` cherche
  dans le titre, l'UE et l'uploader. `tri` accepte `pertinence` (défaut),
  `recent`, `populaire` et `mieux_note`. Contrairement aux listes publiques,
  `/admin/documents` renvoie **tous** les statuts (documents supprimés
  exclus). `pageSize` vaut 20 par défaut, 50 au maximum.
- `PATCH /admin/users/:id` accepte exactement une opération : promouvoir un
  compte étudiant actif au rôle `moderateur`, rétrograder un modérateur actif au
  rôle `etudiant`, ou modifier son `statut`.
  `raison` est obligatoire (10 à 1000 caractères) et l'action est inscrite au
  journal d'audit. `statut=supprime` correspond à un bannissement dans
  l'interface admin; seul un compte `suspendu` peut être réactivé (`actif`).
  Les actions correspondantes sont `role_modifie`, `utilisateur_suspendu`,
  `utilisateur_reactive` et `utilisateur_banni`. `details` décrit le
  changement puis la raison (ex. « Compte suspendu. Motif : … »). Suspendre
  ou bannir ferme les sessions du compte. Le compte est notifié (rôle,
  suspension, réactivation), sauf en cas de bannissement. Si le compte change
  entre la lecture et l'écriture, la requête répond `409`.
  L'endpoint répond `403` si l'acteur vise son propre compte ou un compte
  `admin`, et `409` si la transition de rôle/statut est invalide. Il répond
  `404` si l'utilisateur n'existe pas.
- `POST /admin/users/:id/2fa/reset` permet à un administrateur de retirer la
  2FA d'un **autre** administrateur qui a perdu son téléphone et ses codes de
  secours. `raison` est obligatoire (10 à 1000 caractères). En une
  transaction : la configuration 2FA et les vérifications de connexion en
  cours du compte sont supprimées, une entrée d'audit
  `deux_facteurs_reinitialises` est créée (`details` : « Double
  authentification réinitialisée. Motif : … ») et le compte est notifié. Ses
  sessions ne sont pas fermées. Le compte se reconnecte ensuite avec son seul
  mot de passe et réactive la 2FA depuis ses paramètres. Réponses : `204` ;
  `403` si l'acteur vise son propre compte (il utilise
  `POST /auth/2fa/disable`) ; `404` si le compte n'existe pas ; `409` si la
  2FA du compte n'est pas active.
- `GET /admin/academic/tree` renvoie l'arbre complet avec les compteurs
  `nbDocuments` et `nbUtilisateurs` de chaque sous-arbre.
- `POST /admin/academic/facultes/bulk-delete` supprime les structures fournies
  en une transaction atomique. Le payload contient une liste non vide d'IDs
  uniques. L'endpoint valide d'abord l'existence et la supprimabilité de chaque
  structure. Si une structure est absente (`404`) ou bloquée (`409`), aucune
  structure n'est supprimée. En cas de succès, il renvoie
  `{ "deletedIds": number[] }`.
- Les endpoints d'écriture `/admin/academic/*` répondent `400`
  (`VALIDATION_ERROR`) sur un payload invalide, un nom/code de structure en
  double ou un niveau/semestre déjà présent, et `404` (`NOT_FOUND`) si le nœud
  ou son parent n'existe pas.
- La suppression est **bottom-up** : elle répond `409` (`CONFLICT`) tant que
  le nœud possède des enfants, des documents ou des utilisateurs. Aucune
  cascade n'est appliquée. La base applique la même règle : les références
  des utilisateurs, enseignants et documents vers l'arborescence bloquent la
  suppression au lieu de passer à `null`.

  | Nœud                       | Suppression bloquée si                          |
  | -------------------------- | ----------------------------------------------- |
  | Faculté / école / institut | filières, utilisateurs ou enseignants rattachés |
  | Filière                    | niveaux ou utilisateurs rattachés               |
  | Niveau                     | semestres ou utilisateurs rattachés             |
  | Semestre                   | UE rattachées                                   |
  | UE                         | documents rattachés                             |

- `GET /reports` filtre par `statut` et `motif`, trie du plus récent au plus
  ancien. `total` reflète le nombre de résultats **avant** pagination.
- `PATCH /reports/:id` rejette un signalement non traité (`ouvert` ou
  `en_cours`) : `statut` doit valoir `rejete`, `raison` est obligatoire (10 à
  1000 caractères). Le document reste en ligne et une action `valider` est
  enregistrée pour l'audit.
- `POST /moderation/actions` applique une décision à un signalement non traité
  (`ouvert` ou `en_cours`) : `retirer`, `avertir`, `suspendre` ou `bannir`. La
  raison est obligatoire (10 à 1000 caractères). Le signalement passe en
  `traite`.
  - `retirer` : document → `retire`.
  - `avertir` : document et uploader inchangés.
  - `suspendre` : document → `retire`, uploader → `suspendu`.
  - `bannir` : document → `retire`, uploader → `supprime`.
- Un signalement déjà `traite` ou `rejete` ne peut plus être modifié
  (`409 ALREADY_PROCESSED`), y compris quand deux décisions arrivent en même
  temps : une seule aboutit.
- `GET /reports` : `pageSize` vaut 10 par défaut, 50 au maximum. Les
  signalements des documents supprimés restent listés et traitables.
- Un signalement ne change pas le statut du document : il reste en ligne
  jusqu'à la décision (un signalement malveillant ne suffit pas à le masquer).
  Après un rejet, la même personne peut signaler de nouveau le document.
- Sanctions (`suspendre`, `bannir`) : jamais sur son propre compte ni sur un
  administrateur (`403`) ; un modérateur ne peut être sanctionné que par un
  administrateur (`403`). `suspendre` exige un compte `actif`, `bannir` un
  compte non supprimé (`409 CONFLICT`). Les deux ferment immédiatement les
  sessions de l'auteur. Le bannissement conserve l'email : il ne peut pas
  servir à une nouvelle inscription. `retirer` et `avertir` restent possibles
  sur les documents de tout auteur.
- Chaque décision crée une ligne `MODERATION_ACTION` reliée au signalement
  (`signalement_id`, une décision par signalement) ; c'est elle qu'expose
  `SignalementDetail.action`. `utilisateur_cible_id` est renseigné pour
  `avertir`, `suspendre` et `bannir`.
- Journal d'audit (acteur = modérateur, `details` = raison) :
  `signalement_traite` pour toute décision, plus `document_retire` (retirer,
  suspendre, bannir), `utilisateur_averti`, `utilisateur_suspendu` ou
  `utilisateur_banni` selon l'action.

File de validation (documents `en_attente`, alimentée quand
`manualDocumentValidation` est actif) :

- `GET /moderation/documents` liste les documents `en_attente` non supprimés,
  du plus ancien au plus récent (premier arrivé, premier traité). `pageSize`
  vaut 10 par défaut, 50 au maximum. Modérateurs et administrateurs.
- `POST /moderation/documents/:id/decision` :
  - `publier` : document → `valide`. `raison` facultative (10 à 1000
    caractères si fournie).
  - `refuser` : document → `retire`. `raison` obligatoire (10 à 1000
    caractères).
  - Document inexistant ou supprimé : `404`. Document qui n'est plus
    `en_attente` : `409 ALREADY_PROCESSED`, y compris quand deux décisions
    arrivent en même temps.
  - Un modérateur ne décide pas sur son propre document (`403`) ; un
    administrateur le peut.
  - Une ligne `MODERATION_ACTION` est créée (`valider` ou `retirer`,
    `document_id` renseigné, sans `signalement_id`), et une entrée d'audit
    `document_valide` ou `document_retire` (cible `document`, `details` =
    raison).
  - Réponse : le `DocumentDetail` à jour.
- Désactiver `manualDocumentValidation` ne publie pas les documents déjà en
  attente : ils restent dans la file.

---

## 6. Erreurs

| HTTP | `code`              | Cas                                                          |
| ---- | ------------------- | ------------------------------------------------------------ |
| 400  | `VALIDATION_ERROR`  | Payload invalide (Zod)                                       |
| 401  | `UNAUTHORIZED`      | Session absente ou expirée                                   |
| 403  | `FORBIDDEN`         | Rôle insuffisant, compte suspendu, origine refusée           |
| 404  | `NOT_FOUND`         | Ressource inexistante                                        |
| 409  | `CONFLICT`          | Email déjà utilisé, signalement déjà en cours, dernier admin |
| 409  | `ALREADY_PROCESSED` | Signalement, document en attente ou demande déjà traités     |
| 413  | `PAYLOAD_TOO_LARGE` | Fichier au-delà de la limite configurée                      |
| 429  | `RATE_LIMITED`      | Trop de requêtes                                             |
| 503  | `MAINTENANCE`       | Mode maintenance actif (compte non administrateur)           |
| 500  | `INTERNAL_ERROR`    | Erreur serveur                                               |

Le front mappe `code` vers un message français ; il ne se base **jamais** sur
le texte de `error`.

---

## 7. Règles de seed (mocks et Prisma)

Source unique : `docs/academic-data.md` → `packages/shared/src/data/academic.ts`.

- 15 entités académiques : 6 facultés, 5 écoles, 4 instituts.
- 8 entités ont des filières documentées ; les 7 autres sont insérées **sans
  filière** et affichent « Bientôt disponible » dans l'UI.
- Catégories du JSON mappées en minuscules : `Faculté` → `faculte`,
  `École` → `ecole`, `Institut` → `institut`.
- Semestres dérivés mécaniquement du niveau : L1 → S1/S2, L2 → S3/S4,
  L3 → S5/S6, M1 → S7/S8, M2 → S9/S10.
- Les UE sont listées **par filière** dans le fichier source. En l'absence de
  rattachement officiel à un semestre, le seed les répartit de façon
  **uniforme** sur les semestres de la filière. Cette règle est provisoire et
  isolée dans un seul module pour être remplacée sans impact sur l'UI.
- Aucune donnée académique inventée : toute structure absente du fichier
  source reste vide.
