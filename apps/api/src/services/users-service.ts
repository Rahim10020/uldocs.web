import { validationError } from "../utils/http-error.js";
import type { ProfilePatch, UserRow } from "./auth-store.js";
import * as store from "./auth-store.js";

/**
 * Applique `PATCH /users/me`. La cohérence faculté → filière → niveau est
 * vérifiée sur le profil obtenu, valeurs déjà enregistrées comprises.
 */
export async function updateProfile(
  user: UserRow,
  patch: ProfilePatch,
): Promise<UserRow> {
  const chain = {
    faculteId: patch.faculteId === undefined ? user.faculteId : patch.faculteId,
    filiereId: patch.filiereId === undefined ? user.filiereId : patch.filiereId,
    niveauId: patch.niveauId === undefined ? user.niveauId : patch.niveauId,
  };

  if (!(await store.academicChainExists(chain))) {
    throw validationError(
      "La faculté, la filière et le niveau choisis ne correspondent pas.",
    );
  }

  return store.updateUserProfile(user.id, patch);
}
