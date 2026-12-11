/** Types MIME acceptés pour la photo de profil. */
export const AVATAR_TYPE_OPTIONS = [
  { value: "image/jpeg", label: "JPG" },
  { value: "image/png", label: "PNG" },
] as const;

export const AVATAR_ACCEPTED_TYPES: readonly string[] = AVATAR_TYPE_OPTIONS.map(
  (option) => option.value,
);

/** Attribut `accept` de l'input file. */
export const AVATAR_ACCEPT = AVATAR_ACCEPTED_TYPES.join(",");

export const AVATAR_MAX_SIZE_MB = 2;
export const AVATAR_MAX_SIZE_BYTES = AVATAR_MAX_SIZE_MB * 1024 * 1024;

/** Valide un fichier d'avatar. Renvoie un message d'erreur, ou `null` si valide. */
export function validateAvatarFile(file: File): string | null {
  if (!AVATAR_ACCEPTED_TYPES.includes(file.type)) {
    return "Formats acceptés : JPG ou PNG.";
  }

  if (file.size > AVATAR_MAX_SIZE_BYTES) {
    return `La photo ne doit pas dépasser ${AVATAR_MAX_SIZE_MB} Mo.`;
  }

  return null;
}
