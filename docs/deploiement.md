# Déploiement — variables et commandes

Référence pour la mise en production. Les modèles de fichiers locaux sont
`apps/api/.env.example` et `apps/web/.env.example`. En production, les
variables se saisissent dans le tableau de bord de l'hébergeur : aucun fichier
`.env` n'est nécessaire (`pnpm start` le lit seulement s'il existe).

## API (`apps/api`)

L'API refuse de démarrer en production (`NODE_ENV=production`) si une variable
marquée **Requise** manque ou est invalide. Le message d'erreur la nomme.

| Variable                    | Production               | Rôle et valeur                                                                                                                                                                                                                               |
| --------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NODE_ENV`                  | **Requise**              | `production`. Active les contrôles ci-dessous et les cookies `Secure`.                                                                                                                                                                       |
| `DATABASE_URL`              | **Requise**              | Chaîne de connexion Neon de la branche `production`.                                                                                                                                                                                         |
| `WEB_ORIGIN`                | **Requise**              | URL du site, sans `/` final, ex. `https://uldocs.tg`. Sert au CORS, au contrôle d'origine et aux liens des emails.                                                                                                                           |
| `API_PUBLIC_URL`            | **Requise**              | URL publique de l'API, ex. `https://api.uldocs.tg`. Sert aux liens vers les fichiers, avatars et preuves.                                                                                                                                    |
| `SESSION_SECRET`            | **Requise** (≥ 32 car.)  | Clé HMAC : empreintes d'adresse IP et signature des liens temporaires vers les preuves. La changer invalide les liens de preuve déjà émis, et les anciennes empreintes IP ne correspondent plus aux nouvelles ; aucune session n'est fermée. |
| `TWO_FACTOR_ENCRYPTION_KEY` | **Requise** (32 octets)  | Chiffre les secrets 2FA des administrateurs. **Ne jamais la changer** une fois une 2FA activée : elle deviendrait inutilisable. À conserver dans un gestionnaire de mots de passe.                                                           |
| `BREVO_API_KEY`             | **Requise**              | Clé API Brevo (emails transactionnels).                                                                                                                                                                                                      |
| `MAIL_FROM_EMAIL`           | **Requise**              | Expéditeur des emails. Doit être une adresse ou un domaine validé dans Brevo.                                                                                                                                                                |
| `MAIL_FROM_NAME`            | Facultative              | Nom de l'expéditeur. Défaut : `UL Docs`.                                                                                                                                                                                                     |
| `R2_ACCOUNT_ID`             | **Requise**              | Cloudflare R2 : identifiant du compte.                                                                                                                                                                                                       |
| `R2_ACCESS_KEY_ID`          | **Requise**              | Cloudflare R2 : clé d'accès (jeton API R2 limité au bucket).                                                                                                                                                                                 |
| `R2_SECRET_ACCESS_KEY`      | **Requise**              | Cloudflare R2 : secret de la clé d'accès.                                                                                                                                                                                                    |
| `R2_BUCKET_NAME`            | **Requise**              | Nom du bucket (privé : les fichiers passent toujours par l'API).                                                                                                                                                                             |
| `R2_REGION`                 | Facultative              | Défaut : `auto`.                                                                                                                                                                                                                             |
| `TRUST_PROXY`               | **À régler**             | Nombre de proxys devant l'API. Chez un hébergeur (Render, Railway, Fly, Koyeb), mettre `1` : sinon toutes les requêtes semblent venir de la même adresse et les limites de débit par IP bloquent tout le monde ensemble.                     |
| `PORT`                      | Souvent fournie          | Port d'écoute. La plupart des hébergeurs l'imposent eux-mêmes. Défaut : `4000`.                                                                                                                                                              |
| `SESSION_COOKIE_NAME`       | Facultative              | Défaut : `uldDocs_session`.                                                                                                                                                                                                                  |
| `SESSION_MAX_AGE_SECONDS`   | Facultative              | Durée d'une session. Défaut : 7 jours (`604800`).                                                                                                                                                                                            |
| `SESSION_COOKIE_SECURE`     | Facultative              | Défaut : `true` en production. Ne pas désactiver.                                                                                                                                                                                            |
| `BCRYPT_COST`               | Facultative              | Coût du hachage des mots de passe. Défaut : `12`.                                                                                                                                                                                            |
| `STORAGE_DIR`               | Inutilisée en production | Dossier local des fichiers quand R2 n'est pas configuré (développement seulement).                                                                                                                                                           |

Générer les deux clés (une fois, puis les conserver) :

```sh
# SESSION_SECRET
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
# TWO_FACTOR_ENCRYPTION_KEY
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## Site (`apps/web`)

Les variables `NEXT_PUBLIC_*` sont **intégrées au build** : les saisir avant le
premier build, et relancer un build après chaque changement.

| Variable                      | Production  | Rôle et valeur                                                                        |
| ----------------------------- | ----------- | ------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL`         | **Requise** | Même valeur que `API_PUBLIC_URL`, ex. `https://api.uldocs.tg`. Défaut : `localhost`.  |
| `NEXT_PUBLIC_USE_MOCKS`       | Absente     | Laisser absente ou `false`. `true` / `all` remplacent l'API par des données fictives. |
| `NEXT_PUBLIC_POSTHOG_ENABLED` | Facultative | `true` pour activer l'analytics (après la mise en ligne).                             |
| `NEXT_PUBLIC_POSTHOG_KEY`     | Facultative | Clé du projet PostHog.                                                                |
| `NEXT_PUBLIC_POSTHOG_HOST`    | Facultative | Défaut : `https://eu.i.posthog.com`.                                                  |
| `NEXT_PUBLIC_SENTRY_ENABLED`  | Facultative | `true` pour activer le suivi d'erreurs (après la mise en ligne).                      |
| `NEXT_PUBLIC_SENTRY_DSN`      | Facultative | DSN du projet Sentry.                                                                 |

## Domaine et cookies

Le site et l'API doivent partager le même domaine principal, par exemple
`uldocs.tg` pour le site et `api.uldocs.tg` pour l'API. Le cookie de session
est posé par l'API avec `SameSite=Lax` : il n'est envoyé que si le site et
l'API sont sur le même site. Avec deux domaines d'hébergeur distincts (ex.
`*.vercel.app` et `*.onrender.com`), le navigateur ne l'enverrait pas et
personne ne pourrait rester connecté.

## Commandes chez l'hébergeur

Le dépôt est un monorepo pnpm : les commandes partent de la racine. Node 24.

API :

```sh
# Installation
pnpm install --frozen-lockfile
# Build : client Prisma (non versionné), puis `shared` et l'API
pnpm --filter api db:generate && pnpm turbo run build --filter=api
# Démarrage
pnpm --filter api start
# Sonde de santé : GET /health → {"ok":true}
```

Site (Vercel, « Root Directory » = `apps/web`) : le build doit construire
`shared` d'abord, car `next.config.ts` pointe vers `packages/shared/dist`.

```sh
# Build Command
cd ../.. && pnpm turbo run build --filter=web
```

## Base de données

À faire depuis votre machine, avec `.env.production.local`, avant la mise en
ligne puis à chaque nouvelle migration :

```sh
pnpm --filter api db:status:production   # migrations en attente
pnpm --filter api db:deploy              # applique les migrations
pnpm --filter api db:seed:production     # arborescence (relançable sans risque)
```

## Intégration continue

`.github/workflows/ci.yml` vérifie chaque push sur `main` et `backend`, et
chaque pull request : Biome, Prettier, build, types, tests. Elle n'a accès à
aucune base ni à aucun secret.
