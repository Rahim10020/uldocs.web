import type { Utilisateur } from "shared";
import type { UserRow } from "../services/auth-store.js";

/** Ligne `UTILISATEUR` → DTO public : jamais de `motDePasseHash` en sortie. */
export function toUtilisateur(row: UserRow): Utilisateur {
  return {
    id: row.id,
    nom: row.nom,
    email: row.email,
    avatarUrl: row.avatarUrl,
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
