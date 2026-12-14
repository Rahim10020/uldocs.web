/**
 * Implémentation en mémoire de `services/auth-store.ts` pour les tests de
 * routes. Elle reproduit le contrat du vrai stockage (unicité de l'email,
 * suppression des sessions, consommation unique des jetons).
 */
import type {
  NewSession,
  NewUser,
  ProfilePatch,
  ResetTokenRow,
  SessionWithUser,
  UserRow,
} from "../../services/auth-store.js";

/** Remplace la classe du vrai module, que le mock rend inaccessible. */
export class EmailAlreadyUsedError extends Error {
  constructor() {
    super("Email déjà utilisé");
    this.name = "EmailAlreadyUsedError";
  }
}

type SessionRecord = NewSession & {
  id: number;
  createdAt: Date;
  lastSeenAt: Date | null;
};

type ResetTokenRecord = ResetTokenRow & { tokenHash: string };

type AcademicData = {
  facultes: Set<number>;
  filieres: Map<number, number>;
  niveaux: Map<number, number>;
};

const state = {
  users: new Map<number, UserRow>(),
  sessions: new Map<number, SessionRecord>(),
  resetTokens: new Map<number, ResetTokenRecord>(),
  academic: {
    facultes: new Set<number>(),
    filieres: new Map<number, number>(),
    niveaux: new Map<number, number>(),
  } as AcademicData,
  nextId: 1,
};

function nextId(): number {
  state.nextId += 1;
  return state.nextId;
}

/** Vide le stockage entre deux tests. */
export function resetFakeStore(): void {
  state.users.clear();
  state.sessions.clear();
  state.resetTokens.clear();
  state.academic.facultes.clear();
  state.academic.filieres.clear();
  state.academic.niveaux.clear();
  state.nextId = 1;
}

/** Déclare une chaîne faculté → filière → niveau valide. */
export function seedAcademicChain(
  faculteId: number,
  filiereId: number,
  niveauId: number,
): void {
  state.academic.facultes.add(faculteId);
  state.academic.filieres.set(filiereId, faculteId);
  state.academic.niveaux.set(niveauId, filiereId);
}

/** Modifie directement un utilisateur (ex. suspension). */
export function patchUser(id: number, patch: Partial<UserRow>): void {
  const user = state.users.get(id);

  if (!user) {
    throw new Error(`Utilisateur ${id} introuvable`);
  }

  state.users.set(id, { ...user, ...patch });
}

export function listSessions(): SessionRecord[] {
  return [...state.sessions.values()];
}

export function listResetTokens(): ResetTokenRecord[] {
  return [...state.resetTokens.values()];
}

export function expireSession(id: number): void {
  const session = state.sessions.get(id);

  if (session) {
    session.expiresAt = new Date(Date.now() - 1000);
  }
}

export function expireResetTokens(): void {
  for (const token of state.resetTokens.values()) {
    token.expiresAt = new Date(Date.now() - 1000);
  }
}

export async function findUserByEmail(email: string): Promise<UserRow | null> {
  for (const user of state.users.values()) {
    if (user.email === email) {
      return user;
    }
  }

  return null;
}

export async function createUser(data: NewUser): Promise<UserRow> {
  if (await findUserByEmail(data.email)) {
    throw new EmailAlreadyUsedError();
  }

  const user: UserRow = {
    id: nextId(),
    nom: data.nom,
    email: data.email,
    motDePasseHash: data.motDePasseHash,
    avatarUrl: null,
    role: "etudiant",
    statut: "actif",
    faculteId: data.faculteId,
    filiereId: data.filiereId,
    niveauId: data.niveauId,
    emailVerifie: false,
    points: 0,
    dateInscription: new Date(),
    derniereConnexion: null,
  };

  state.users.set(user.id, user);

  return user;
}

export async function recordLogin(id: number, at: Date): Promise<UserRow> {
  patchUser(id, { derniereConnexion: at });
  return state.users.get(id) as UserRow;
}

export async function academicChainExists(chain: {
  faculteId: number | null;
  filiereId: number | null;
  niveauId: number | null;
}): Promise<boolean> {
  const { facultes, filieres, niveaux } = state.academic;

  if (chain.faculteId !== null && !facultes.has(chain.faculteId)) {
    return false;
  }

  if (
    chain.filiereId !== null &&
    filieres.get(chain.filiereId) !== chain.faculteId
  ) {
    return false;
  }

  if (
    chain.niveauId !== null &&
    niveaux.get(chain.niveauId) !== chain.filiereId
  ) {
    return false;
  }

  return true;
}

export async function createSession(data: NewSession): Promise<number> {
  const id = nextId();
  state.sessions.set(id, {
    ...data,
    id,
    createdAt: new Date(),
    lastSeenAt: null,
  });
  return id;
}

export async function findSessionByHash(
  identifiantHash: string,
): Promise<SessionWithUser | null> {
  for (const session of state.sessions.values()) {
    if (session.identifiantHash === identifiantHash) {
      const utilisateur = state.users.get(session.utilisateurId);

      if (!utilisateur) {
        return null;
      }

      return {
        id: session.id,
        expiresAt: session.expiresAt,
        lastSeenAt: session.lastSeenAt,
        utilisateur,
      };
    }
  }

  return null;
}

export async function touchSession(id: number, at: Date): Promise<void> {
  const session = state.sessions.get(id);

  if (session) {
    session.lastSeenAt = at;
  }
}

export async function deleteSession(id: number): Promise<void> {
  state.sessions.delete(id);
}

export async function deleteSessionByHash(
  identifiantHash: string,
): Promise<void> {
  for (const [id, session] of state.sessions) {
    if (session.identifiantHash === identifiantHash) {
      state.sessions.delete(id);
    }
  }
}

function deleteUserSessions(utilisateurId: number): void {
  for (const [id, session] of state.sessions) {
    if (session.utilisateurId === utilisateurId) {
      state.sessions.delete(id);
    }
  }
}

export async function replacePassword(
  utilisateurId: number,
  motDePasseHash: string,
): Promise<void> {
  patchUser(utilisateurId, { motDePasseHash });
  deleteUserSessions(utilisateurId);
}

export async function createResetToken(data: {
  utilisateurId: number;
  tokenHash: string;
  expiresAt: Date;
  now: Date;
}): Promise<void> {
  for (const token of state.resetTokens.values()) {
    if (token.utilisateurId === data.utilisateurId && token.usedAt === null) {
      token.usedAt = data.now;
    }
  }

  const id = nextId();
  state.resetTokens.set(id, {
    id,
    utilisateurId: data.utilisateurId,
    tokenHash: data.tokenHash,
    expiresAt: data.expiresAt,
    usedAt: null,
  });
}

export async function findResetToken(
  tokenHash: string,
): Promise<ResetTokenRow | null> {
  for (const token of state.resetTokens.values()) {
    if (token.tokenHash === tokenHash) {
      return {
        id: token.id,
        utilisateurId: token.utilisateurId,
        expiresAt: token.expiresAt,
        usedAt: token.usedAt,
      };
    }
  }

  return null;
}

export async function consumeResetToken(data: {
  tokenId: number;
  utilisateurId: number;
  motDePasseHash: string;
  now: Date;
}): Promise<boolean> {
  const token = state.resetTokens.get(data.tokenId);

  if (!token || token.usedAt !== null || token.expiresAt <= data.now) {
    return false;
  }

  token.usedAt = data.now;
  await replacePassword(data.utilisateurId, data.motDePasseHash);

  return true;
}

export async function updateUserProfile(
  id: number,
  patch: ProfilePatch,
): Promise<UserRow> {
  patchUser(id, patch);
  return state.users.get(id) as UserRow;
}
