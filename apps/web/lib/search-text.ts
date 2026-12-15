/**
 * Normalise un texte pour une recherche insensible à la casse et aux accents,
 * comme `unaccent` côté API : « Économie » → « economie », « œuvre » → « oeuvre ».
 */
export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/œ/gi, "oe")
    .replace(/æ/gi, "ae")
    .toLocaleLowerCase("fr")
    .trim();
}
