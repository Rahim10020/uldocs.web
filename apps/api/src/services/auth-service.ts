/**
 * Règles métier de l'authentification (contrat : section « Règles
 * d'authentification »). Les routes valident l'entrée et gèrent le cookie ;
 * ce module décide et parle au stockage.
 */
import { session as sessionConfig, webOrigin } from "../config/env.js";
import {
  conflict,
  forbidden,
  unauthorized,
  validationError,
} from "../utils/http-error.js";
import {
  burnPasswordCheck,
  hashPassword,
  verifyPassword,
} from "../utils/password.js";
import { generateToken, hashIp, hashToken } from "../utils/tokens.js";
import type { UserRow } from "./auth-store.js";
import * as store from "./auth-store.js";
import { sendPasswordResetEmail } from "./mailer.js";
import { getSettings } from "./settings-service.js";
import * as twoFactor from "./two-factor-service.js";
import * as twoFactorStore from "./two-factor-store.js";

const RESET_TOKEN_TTL_MS = 60 * 60 * 1000;
/** Durée de la vérification du second facteur à la connexion. */
export const TWO_FACTOR_CHALLENGE_TTL_MS = 5 * 60 * 1000;
/** Codes faux tolérés avant l'annulation de la vérification. */
const TWO_FACTOR_MAX_ATTEMPTS = 5;
/** Fréquence maximale de mise à jour de `last_seen_at`. */
const SESSION_TOUCH_INTERVAL_MS = 15 * 60 * 1000;

export type RequestMeta = {
  ip: string | undefined;
  userAgent: string | undefined;
};

export type RegisterInput = Omit<store.NewUser, "motDePasseHash"> & {
  motDePasse: string;
};

export type AuthResult = { user: UserRow; token: string };

/** Connexion : session ouverte, ou second facteur attendu (2FA active). */
export type LoginResult =
  | ({ kind: "session" } & AuthResult)
  | { kind: "two_factor"; challengeToken: string };

export type CurrentSession = { sessionId: number; user: UserRow };

async function openSession(user: UserRow, meta: RequestMeta): Promise<string> {
  const token = generateToken();

  await store.createSession({
    utilisateurId: user.id,
    identifiantHash: hashToken(token),
    expiresAt: new Date(Date.now() + sessionConfig.maxAgeSeconds * 1000),
    ipHash: hashIp(meta.ip, sessionConfig.secret),
    userAgent: meta.userAgent?.slice(0, 255) ?? null,
  });

  return token;
}

async function closeSession(token: string | null): Promise<void> {
  if (token) {
    await store.deleteSessionByHash(hashToken(token));
  }
}

export async function register(
  input: RegisterInput,
  meta: RequestMeta,
  currentToken: string | null,
): Promise<AuthResult> {
  const chain = {
    faculteId: input.faculteId,
    filiereId: input.filiereId,
    niveauId: input.niveauId,
  };

  if (!(await getSettings()).registrationsEnabled) {
    throw forbidden("Les inscriptions sont fermées pour le moment.");
  }

  if (!(await store.academicChainExists(chain))) {
    throw validationError(
      "La faculté, la filière et le niveau choisis ne correspondent pas.",
    );
  }

  let user: UserRow;

  try {
    user = await store.createUser({
      nom: input.nom,
      email: input.email,
      motDePasseHash: await hashPassword(input.motDePasse),
      ...chain,
    });
  } catch (error) {
    if (error instanceof store.EmailAlreadyUsedError) {
      throw conflict("Un compte existe déjà avec cette adresse email.");
    }

    throw error;
  }

  await closeSession(currentToken);

  return { user, token: await openSession(user, meta) };
}

export async function login(
  input: { email: string; motDePasse: string },
  meta: RequestMeta,
  currentToken: string | null,
): Promise<LoginResult> {
  const invalid = unauthorized("Email ou mot de passe incorrect.");
  const user = await store.findUserByEmail(input.email);

  if (!user || user.statut === "supprime") {
    await burnPasswordCheck(input.motDePasse);
    throw invalid;
  }

  if (!(await verifyPassword(input.motDePasse, user.motDePasseHash))) {
    throw invalid;
  }

  if (user.statut !== "actif") {
    throw forbidden("Ce compte est suspendu.");
  }

  if (await twoFactor.isEnabled(user.id)) {
    const challengeToken = generateToken();
    const now = new Date();

    await twoFactorStore.createChallenge({
      utilisateurId: user.id,
      tokenHash: hashToken(challengeToken),
      expiresAt: new Date(now.getTime() + TWO_FACTOR_CHALLENGE_TTL_MS),
      now,
    });

    return { kind: "two_factor", challengeToken };
  }

  return { kind: "session", ...(await finishLogin(user, meta, currentToken)) };
}

async function finishLogin(
  user: UserRow,
  meta: RequestMeta,
  currentToken: string | null,
): Promise<AuthResult> {
  await closeSession(currentToken);
  const token = await openSession(user, meta);

  return { user: await store.recordLogin(user.id, new Date()), token };
}

/**
 * Seconde étape de la connexion : vérifie le code (TOTP ou secours) de la
 * vérification en cours, puis ouvre la session.
 */
export async function completeTwoFactorLogin(
  challengeToken: string | null,
  code: string,
  meta: RequestMeta,
  currentToken: string | null,
): Promise<AuthResult> {
  const expired = unauthorized(
    "Ta vérification a expiré. Reconnecte-toi avec ton mot de passe.",
  );

  if (!challengeToken) {
    throw expired;
  }

  const challenge = await twoFactorStore.findChallenge(
    hashToken(challengeToken),
  );
  const now = new Date();

  if (!challenge) {
    throw expired;
  }

  if (challenge.expiresAt <= now) {
    await twoFactorStore.consumeChallenge(challenge.id);
    throw expired;
  }

  const user = challenge.utilisateur;

  if (user.statut !== "actif") {
    await twoFactorStore.consumeChallenge(challenge.id);
    throw forbidden("Ce compte est suspendu.");
  }

  if (!(await twoFactor.checkSecondFactor(user.id, code, now))) {
    const stillOpen = await twoFactorStore.recordFailedAttempt(
      challenge.id,
      TWO_FACTOR_MAX_ATTEMPTS,
    );

    throw stillOpen
      ? validationError("Code invalide ou expiré.")
      : unauthorized(
          "Trop de codes invalides. Reconnecte-toi avec ton mot de passe.",
        );
  }

  if (!(await twoFactorStore.consumeChallenge(challenge.id))) {
    throw expired;
  }

  return finishLogin(user, meta, currentToken);
}

export async function logout(token: string | null): Promise<void> {
  await closeSession(token);
}

/** Session valide du jeton, ou `null` (jeton inconnu, expiré, compte inactif). */
export async function getCurrentSession(
  token: string,
): Promise<CurrentSession | null> {
  const session = await store.findSessionByHash(hashToken(token));

  if (!session) {
    return null;
  }

  const now = new Date();

  if (session.expiresAt <= now) {
    await store.deleteSession(session.id);
    return null;
  }

  if (session.utilisateur.statut !== "actif") {
    return null;
  }

  if (
    !session.lastSeenAt ||
    now.getTime() - session.lastSeenAt.getTime() > SESSION_TOUCH_INTERVAL_MS
  ) {
    await store.touchSession(session.id, now);
  }

  return { sessionId: session.id, user: session.utilisateur };
}

/** Change le mot de passe, révoque toutes les sessions et en ouvre une neuve. */
export async function changePassword(
  current: CurrentSession,
  input: { currentPassword: string; newPassword: string },
  meta: RequestMeta,
): Promise<string> {
  const { user } = current;

  if (!(await verifyPassword(input.currentPassword, user.motDePasseHash))) {
    throw validationError("Le mot de passe actuel est incorrect.");
  }

  if (input.currentPassword === input.newPassword) {
    throw validationError(
      "Le nouveau mot de passe doit être différent de l’actuel.",
    );
  }

  await store.replacePassword(user.id, await hashPassword(input.newPassword));

  return openSession(user, meta);
}

export async function forgotPassword(email: string): Promise<void> {
  const user = await store.findUserByEmail(email);

  if (user?.statut !== "actif") {
    return;
  }

  const token = generateToken();
  const now = new Date();

  await store.createResetToken({
    utilisateurId: user.id,
    tokenHash: hashToken(token),
    expiresAt: new Date(now.getTime() + RESET_TOKEN_TTL_MS),
    now,
  });

  const link = new URL("/reinitialiser-mot-de-passe", webOrigin);
  link.searchParams.set("token", token);

  try {
    await sendPasswordResetEmail(user.email, link.toString());
  } catch (error) {
    // Répondre 204 quand même : une erreur visible révélerait que le compte existe.
    console.error(
      "[auth] Échec de l'envoi de l'email de réinitialisation",
      error,
    );
  }
}

export async function resetPassword(input: {
  token: string;
  motDePasse: string;
}): Promise<void> {
  const invalid = validationError(
    "Ce lien de réinitialisation est invalide ou a expiré.",
  );
  const resetToken = await store.findResetToken(hashToken(input.token));
  const now = new Date();

  if (!resetToken || resetToken.usedAt || resetToken.expiresAt <= now) {
    throw invalid;
  }

  const consumed = await store.consumeResetToken({
    tokenId: resetToken.id,
    utilisateurId: resetToken.utilisateurId,
    motDePasseHash: await hashPassword(input.motDePasse),
    now,
  });

  if (!consumed) {
    throw invalid;
  }
}
