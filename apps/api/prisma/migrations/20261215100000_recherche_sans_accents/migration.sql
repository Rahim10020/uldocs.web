-- Recherche insensible aux accents (contrat : règles de recherche).
-- Ajoute uniquement la fonction `unaccent(text)` : aucune table, colonne ou
-- donnée n'est modifiée.
CREATE EXTENSION IF NOT EXISTS unaccent;
