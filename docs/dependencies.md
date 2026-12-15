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
- **Validation** : `zod` (même version que le frontend), pour les corps de
  requête (`400 VALIDATION_ERROR`)
- **Upload** : `multer` (pour recevoir les fichiers)
- **Stockage** : `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner` (pour Cloudflare R2)
- **Images** : `sharp` (avatars : vérification du contenu, recadrage 256 × 256,
  réencodage WebP et suppression des métadonnées EXIF/GPS) ; `@types/multer`
  en développement
- **2FA administrateur** : `qrcode` (image QR de configuration, générée côté
  serveur en data URL) ; `@types/qrcode` en développement. Les codes TOTP
  (RFC 6238) et le chiffrement du secret (AES-256-GCM) utilisent `node:crypto`
  sans dépendance.

## Services externes

- **Emails transactionnels** : Brevo, via son API HTTP (`fetch`, aucun SDK).
  Choisi pour son offre gratuite d'environ 300 emails par jour (contre 100
  pour Resend), son hébergement dans l'UE et son interface en français.
  Configuration : `BREVO_API_KEY`, `MAIL_FROM_EMAIL`, `MAIL_FROM_NAME`.

## Outils et tests backend (`apps/api`)

- **Exécution TypeScript en développement** : `tsx`
- **Runner** : `vitest`
- **Requêtes HTTP de test** : `supertest`

Décisions P0 validées : PostgreSQL/Neon, sessions serveur opaques avec cookie
HTTP-only sécurisé, fichiers publics dans Cloudflare R2/CDN, preuves et avatars
dans des emplacements privés, JWT réservé aux intégrations internes éventuelles
et jamais utilisé comme mécanisme principal de session.

## Règle

Cette liste n'est pas fermée. Une dépendance listée pour une app peut servir
dans une autre. Si une tâche nécessite vraiment une nouvelle dépendance ou un
nouveau service :

1. Choisis une option adaptée au projet (coût, contexte de l'Université de
   Lomé, maintenance).
2. Ajoute-la ici avec la raison de ce choix, et signale-la dans la réponse.
3. N'ajoute rien sans besoin réel.
