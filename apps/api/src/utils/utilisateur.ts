import type { Utilisateur } from "shared";
import { apiPublicUrl } from "../config/env.js";
import type { UserRow } from "../services/auth-store.js";

/**
 * `avatar_url` contient la clé de stockage (`avatars/<aléatoire>.webp`) ; le
 * client reçoit l'URL absolue servie par `GET /avatars/:fichier`. Une URL déjà
 * absolue est renvoyée telle quelle.
 */
export function avatarPublicUrl(value: string | null): string | null {
  if (value === null || /^https?:\/\//.test(value)) {
    return value;
  }

  return `${apiPublicUrl}/${value}`;
}

/** Ligne `UTILISATEUR` → DTO public : jamais de `motDePasseHash` en sortie. */
export function toUtilisateur(row: UserRow): Utilisateur {
  return {
    id: row.id,
    nom: row.nom,
    email: row.email,
    avatarUrl: avatarPublicUrl(row.avatarUrl),
    role: row.role,
    statut: row.statut,
    faculteId: row.faculteId,
    filiereId: row.filiereId,
    niveauId: row.niveauId,
    emailVerifie: row.emailVerifie,
    points: row.points,
    dateInscription: row.dateInscription.toISOString(),
    derniereConnexion: row.derniereConnexion?.toISOString() ?? null,
  };
}
