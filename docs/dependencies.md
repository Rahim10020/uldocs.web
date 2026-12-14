# Dépendances autorisées du projet

## Outils de qualité de code

- **Formatage** : `prettier` (formateur unique).
- **Lint** : `@biomejs/biome` (lint et organisation des imports uniquement).

## Frontend (`apps/web`)

- **UI** : Tailwind CSS pur (pas de librairie de composants externe).
- **Icônes** : `lucide-react`
- **Formulaires** : `react-hook-form`, `zod`, `@hookform/resolvers`
- **Data Fetching** : `@tanstack/react-query`
- **PDF** : `react-pdf`
- **Utilitaires** : `clsx`, `tailwind-merge`
- **Analytics** : `posthog-js` (événements manuels, sans autocapture)
- **Monitoring erreurs Next.js** : `@sentry/nextjs`

## Tests frontend (`apps/web`)

- **Runner** : `vitest`
- **DOM** : `jsdom`
- **Rendu et interactions** : `@testing-library/react`, `@testing-library/dom`,
  `@testing-library/user-event`
- **Matchers DOM** : `@testing-library/jest-dom`

## Backend (`apps/api`)

- **Framework** : Express, `cors`, `helmet` (sécurité)
- **Base de données** : Prisma, `@prisma/client`, `@prisma/adapter-pg` et `pg`
  (pilote PostgreSQL requis par Prisma 7)
- **Auth** : sessions serveur HTTP-only avec `bcryptjs` pour les mots de passe
- **Upload** : `multer` (pour recevoir les fichiers)
- **Stockage** : `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner` (pour Cloudflare R2)

## Outils et tests backend (`apps/api`)

- **Exécution TypeScript en développement** : `tsx`
- **Runner** : `vitest`
- **Requêtes HTTP de test** : `supertest`

Décisions P0 validées : PostgreSQL/Neon, sessions serveur opaques avec cookie
HTTP-only sécurisé, fichiers publics dans Cloudflare R2/CDN, preuves et avatars
dans des emplacements privés, JWT réservé aux intégrations internes éventuelles
et jamais utilisé comme mécanisme principal de session.

## Règle stricte

Si une tâche nécessite une dépendance qui n'est pas dans cette liste :

1. Ne l'installe pas de toi-même.
2. Demande-moi la permission de l'ajouter à cette liste.
