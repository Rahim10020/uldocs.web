# Backlog MVP — ce qu'il reste à faire

> Dernière mise à jour : 15 décembre 2026
>
> Périmètre de référence : `docs/mvp-scope.md`
> Contrat d'API : `docs/api-contract.md`
> Périmètre de code : frontend `apps/web` et API `apps/api`. Les tâches infra sont signalées.
>
> Vérifié le 15 décembre 2026 contre le code et par un passage complet du site
> sur l'API réelle, sans mocks (voir « Passage sans mocks »).

## Légende

- **P0 — Must** : bloquant pour considérer le MVP comme livré.
- **P1 — Should** : important pour la V1.5, mais le produit peut sortir sans.
- **P2 — Could** : V2.
- **Won't** : hors périmètre, ne pas coder.
- **Front** : `apps/web`.
- **API** : `docs/api-contract.md`, `apps/api`, `packages/shared`.
- **Infra** : CI/CD, stockage, monitoring, sauvegardes.
- `[ ]` à faire, `[~]` partiel, `[x]` fait.

## Résumé

Le MVP (P0) est codé de bout en bout : frontend, API Express et base PostgreSQL
(Neon). Tous les endpoints appelés par le frontend sont servis par l'API réelle,
et un passage complet sans mocks a été fait. Il reste le premier déploiement et
l'activation infra (observabilité, disponibilité, sauvegardes).

| Chantier                                        | Priorité | Périmètre     | État                                                    |
| ----------------------------------------------- | -------- | ------------- | ------------------------------------------------------- |
| Administration (dashboard, users, documents…)   | P0       | Front + API   | Fait                                                    |
| Édition / suppression de document               | P0       | Front + API   | Fait                                                    |
| Journal d'audit                                 | P0       | Front + API   | Fait                                                    |
| Paramètres de compte (langue, notifications)    | P0       | Front + API   | Fait                                                    |
| Retrait sur demande d'auteur                    | P0       | Front + API   | Fait, avec emails Brevo                                 |
| Aperçu multi-format                             | P0       | Front         | PDF + images, fallback sinon                            |
| Analytics / monitoring / sauvegardes            | P0       | Infra + Front | Code fait (inactif) ; activation et sauvegardes à faire |
| Tests                                           | P0       | Front + API   | 563 tests web, 318 tests API                            |
| Backend (auth, admin, audit, reports, support…) | P0       | API           | Fait (lots 1 à 6, 2FA admin)                            |
| Premier déploiement                             | P0       | Infra         | À faire                                                 |

---

## P0 — Must

### P0.1 — Administration

**Objectif** : disposer d'un espace admin complet, protégé par le rôle `admin`.

- [x] Définir le contrat d'API admin : stats, utilisateurs, documents, arborescence,
      permissions. `[API]`
- [x] Ajouter les types `AdminStats`, `AdminUserUpdatePayload` et les payloads admin
      dans `packages/shared`. `[Shared]`
- [x] Ajouter les endpoints client et les mocks : `/admin/stats`, `/admin/users`,
      `/admin/documents` et `/admin/academic/*`. `[Front]`
- [x] Créer la route `/admin` et son layout, avec garde de rôle côté client. `[Front]`
- [x] Dashboard admin : compteurs globaux et graphique d'évolution. `[Front]`
- [x] Gestion utilisateurs : liste, recherche, promotion, rétrogradation, suspension,
      bannissement. `[Front]`
- [x] Gestion documents : liste, filtres, édition, suppression, sélection groupée. `[Front]`
- [x] Gestion facultés / écoles / instituts / filières / niveaux / semestres / UE. `[Front]`
- [x] Ajouter l'entrée « Administration » dans le menu de compte pour les admins. `[Front]`
- [x] Espace paramètres admin : sécurité, 2FA, notifications, configuration. `[Front]`
- [x] Implémenter les endpoints serveur admin, audit et arborescence. `[API]`
- [x] Couvrir les écrans admin : dashboard, utilisateurs, documents, arborescence,
      journal d'audit, paramètres, retraits d'auteur, détail utilisateur et recherche.
      Ajouter les tests des hooks admin associés. `[Front]`

### P0.2 — Cycle de vie du document

**Objectif** : permettre à l'auteur ou à un admin de modifier et supprimer un document.

- [x] `DocumentUpdatePayload` dans `packages/shared`. `[Shared]`
- [x] `updateDocument(id, payload)` et `deleteDocument(id)` dans `lib/api/documents.ts`. `[Front]`
- [x] Mocks `PATCH /documents/:id` et `DELETE /documents/:id`. `[Front]`
- [x] Écran d'édition : titre, description, type, UE, année, langue, pages. `[Front]`
- [x] Préremplissage et gestion des erreurs de validation. `[Front]`
- [x] Suppression branchée avec confirmation (auteur et admin). `[Front]`
- [x] Invalidation des caches TanStack Query après édition / suppression. `[Front]`
- [x] Appliquer les permissions auteur / admin côté serveur. `[API]`

### P0.3 — Aperçu multi-format

**Objectif** : ne pas afficher un PDF vide pour un DOCX, PPTX ou une image.

- [x] Stratégie retenue : aperçu natif des PDF (`react-pdf`) et des images,
      fallback téléchargement pour DOCX / PPTX. Aucun endpoint d'aperçu
      supplémentaire nécessaire. `[Front]`
- [x] Afficher un aperçu pour les images (`ImagePreview`, plein écran inclus). `[Front]`
- [x] Afficher un message clair + bouton de téléchargement pour les formats sans
      aperçu natif (`PreviewFallback`). `[Front]`
- [x] Adapter `DocumentPreview` pour ne plus monter systématiquement `PdfViewer`
      (`getPreviewKind`). `[Front]`
- [x] Tester les cas PDF, image et format non prévisualisable. `[Front]`

**Notes** :

- `DocumentPreview` route désormais selon `getPreviewKind(document.format)`.
- L'upload accepte PDF, DOCX, PPTX, JPG et PNG.
- DOCX / PPTX n'ont pas de rendu natif : fallback vers le téléchargement.
- Ne pas ajouter de dépendance de conversion sans accord explicite.

### P0.4 — Retrait sur demande d'auteur

**Objectif** : traiter une demande de retrait DMCA-like, pas seulement un signalement
classique.

- [x] Formulaire public de demande de retrait. `[Front]`
- [x] Mock du formulaire et enregistrement des demandes. `[Front]`
- [x] Le motif `droit_auteur` renvoie vers le formulaire dédié, séparé des
      signalements classiques. `[Front]`
- [x] Ajouter la file de traitement dans l'administration, réutilisant le flux
      existant. Seuls les admins peuvent lister, consulter et traiter ces demandes. `[Front]`
- [x] Définir le contrat de traitement (statuts et endpoints admin). `[API][Shared]`
- [x] Ajouter les statuts et la notification des nouvelles demandes dans la cloche admin. `[Front]`
- [x] Ajouter les tests d'accès, de décision et d'isolation de la file classique. `[Front]`
- [x] Implémenter et sécuriser les endpoints côté serveur, la persistance des demandes,
      la consultation des preuves (URL signées, 15 min) et les notifications réelles. `[API]`
- [x] Emails Brevo : chaque signalement de problème est transmis à l'adresse de
      contact ; le demandeur d'un retrait reçoit la décision et sa raison. `[API]`

**Notes** :

- Les signalements classiques ne prennent plus en charge `droit_auteur` :
  ce motif passe par le formulaire dédié.
- Les décisions sont « Retirer le document » (`retiree`) et « Refuser »
  (`refusee`), avec une raison obligatoire.
- Le mock est séparé de la file de modération et refuse explicitement les
  modérateurs, même sur accès direct aux endpoints.

### P0.5 — Paramètres de compte

**Objectif** : couvrir les préférences et la langue, prévues en Must.

- [x] Onglet Paramètres du profil (`/profil?tab=parametres`). `[Front]`
- [x] Sécurité du compte : mot de passe, suppression de compte, email. `[Front]`
- [x] Ajouter la langue et persister les préférences de notifications. `[Front]`
- [x] Définir le contrat et les types partagés des préférences. `[API][Shared]`
- [x] Ajouter le mock et le hook de mise à jour. `[Front]`
- [x] Ajouter les tests. `[Front]`
- [x] Implémenter `GET/PATCH /users/me/preferences` côté serveur. `[API]`

**Notes** :

- Les préférences sont persistées dans le mock (mémoire + `localStorage`) et
  chargées via `GET /users/me/preferences`.
- La langue est limitée au français en V1 ; l'upload envoie toujours `"fr"`.
  L'anglais viendra avec l'interface multilingue (V2).

### P0.6 — Technique Must

- [x] Décider l'architecture technique P0 : PostgreSQL/Neon, sessions serveur opaques
      avec cookie HTTP-only sécurisé, Cloudflare R2 pour les fichiers et preuves
      privées. `[Architecture]`

- [x] Choisir PostHog Cloud EU et instrumenter les événements génériques
      d'inscription, recherche, consultation, téléchargement et upload. `[Front]`
- [x] Intégrer Sentry au frontend Next.js et signaler les erreurs sans données
      utilisateur, requête ou breadcrumbs. `[Front]`
- [ ] Créer les comptes/projets PostHog et Sentry, puis activer les intégrations
      uniquement après le premier déploiement. Voir la checklist ci-dessous. `[Infra]`
- [ ] Configurer UptimeRobot après la mise en ligne. `[Infra]`
- [ ] Choisir et automatiser les sauvegardes PostgreSQL et fichiers, puis tester
      une restauration. `[Infra]`

**Notes** :

- Les deux outils sont inactifs par défaut et limités à la production. Ne pas
  activer de variable ni ajouter de clé avant le premier déploiement.
- PostHog n'envoie ni page vues, ni saisies, ni autocapture, ni replays. Les
  événements manuels n'ont aucune propriété métier ; l'identifiant transmis
  est la valeur partagée `anonymous`, sans identifiant par personne, compte ou
  document. Aucun `identify` n'est appelé : les statistiques d'utilisateurs
  uniques ne seront donc pas disponibles.
- Sentry concerne uniquement `apps/web` (client, serveur et edge), pas l'API
  Express. Traces, replays, breadcrumbs, IP, cookies, headers, corps de requête,
  paramètres d'URL et informations utilisateur sont désactivés/retirés.
- Les source maps ne sont pas envoyées à Sentry. L'ajout d'un token de build et
  leur publication pourra être décidé plus tard si les traces de pile sont
  insuffisantes.
- `app/error.tsx` reste l'écran de secours et transmet l'erreur à Sentry
  seulement lorsque l'intégration est activée.

#### À faire par le propriétaire après le premier déploiement

1. **Avant le premier déploiement** : laisser les variables d'observabilité
   absentes ou à `false`/vides. Le site ne doit alors envoyer aucune donnée à
   PostHog ou Sentry.
2. **PostHog** : créer le projet sur PostHog Cloud EU, sans ajouter de carte
   bancaire ; copier sa clé de projet.
3. **Sentry** : réclamer l'offre GitHub Education, créer l'organisation et le
   projet Next.js en région UE ; copier le DSN. Ne pas créer/configurer Sentry
   pour l'API dans cette étape.
4. **Activer après mise en ligne** : dans l'hébergeur, renseigner
   `NEXT_PUBLIC_POSTHOG_ENABLED=true`, `NEXT_PUBLIC_POSTHOG_KEY` et
   `NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com`, puis
   `NEXT_PUBLIC_SENTRY_ENABLED=true` et `NEXT_PUBLIC_SENTRY_DSN`. Redéployer :
   les variables `NEXT_PUBLIC_*` sont intégrées au build.
5. **Vérifier** : confirmer dans PostHog que seuls les événements génériques
   attendus arrivent ; vérifier un événement d'erreur de test dans Sentry puis
   retirer tout code de test éventuel. Ne pas saisir de données réelles de
   compte ou de document pendant cette vérification.
6. **Disponibilité** : créer dans UptimeRobot des contrôles pour le site et
   l'API, avec alertes email.
7. **Sauvegardes** : après le choix de l'hébergeur PostgreSQL et du stockage
   fichiers, définir fréquence/rétention, stocker les exports hors de la base
   principale et tester une restauration avant d'y conserver des données
   importantes. Si Neon Free est retenu, son historique de restauration limité
   ne remplace pas une sauvegarde indépendante.

### P0.7 — Tests d'écrans et de hooks

- [x] Installer et valider `@testing-library/react` (dépendance ajoutée à
      `docs/dependencies.md`). `[Front]`
- [x] Tester les hooks de session, de recherche et de mutations (session,
      téléchargement, inscription, création de documents, parcours d'import,
      suggestions, recherche, formulaire de modération). `[Front]`
- [x] Tester les écrans critiques : recherche, détail document, upload, profil,
      modération et administration complète. `[Front]`
- [x] Valider 433 tests frontend Vitest sur 73 fichiers, avec les hooks admin,
      les mutations, les états d'erreur/vide/chargement et les écrans prioritaires.

### P0.8 — Backend

- [x] Lot 1 — Auth : inscription, connexion, session, mot de passe oublié, changement de mot de passe.
- [x] Lot 2 — Profil : `/users/me`, avatar, préférences, suppression de compte.
- [x] Lot 3 — Upload, édition, suppression, favoris, réactions, signalements,
      profil public, arborescence, configuration publique.
- [x] Lot 4 — Modération : file, détail, décisions, file de validation des
      documents en attente, notifications.
- [x] Lot 5 — Admin : stats, utilisateurs, documents, audit, paramètres, arborescence.
- [x] Lot 6 — Support : signalements de problème et demandes de retrait, emails Brevo.
- [x] 2FA des administrateurs (TOTP, codes de secours, réinitialisation par un autre admin).

---

## P1 — Should (V1.5)

### Authentification et compte

- [ ] Vérification email. `[API][Front]`
- [x] Upload d'avatar : bloc dans `/profil/modifier`, `UserAvatar` affiche la photo,
      hook et mock `POST /users/me/avatar`. `[Front]`
- [x] Implémenter l'endpoint serveur `POST /users/me/avatar`. `[API]`
- [ ] Notifications utilisateur (nouveaux documents dans sa filière). `[API][Front]`

### Upload et documents

- [~] Pré-remplissage automatique : titre depuis le nom de fichier fait ; compléter
  les autres métadonnées si pertinent. `[Front]`
- [ ] Brouillon d'upload. `[Front][API]`
- [ ] Détection de doublons avant publication. `[Front][API]`
- [ ] Compression PDF avant stockage. `[API][Infra]`
- [ ] Compression des images. `[API][Infra]`
- [ ] Zone « documents à classer ». `[Front][API]`

### Recherche et navigation

- [x] Auto-complétion / suggestions pendant la frappe. `[Front]`
- [ ] Tolérance aux fautes. `[API]`
- [ ] Alias / synonymes. `[API]`

**Notes** :

- La recherche globale, les filtres, le tri, l'arborescence, la page matière et le
  filtre par année sont déjà codés.
- La recherche par enseignant est hors périmètre (voir Won't).

### Communauté

- [ ] Partage sur réseaux sociaux (WhatsApp, Facebook). `[Front]`
- [ ] Notation par étoiles : l'affichage existe, pas l'action de noter. `[Front][API]`
- [ ] Notifications modérateurs à chaque signalement. `[API][Front]`
- [ ] Modération par les pairs. `[Front][API]`
- [ ] Filtrage automatique (mots-clés, extensions). `[API]`
- [ ] Scan antivirus des fichiers uploadés. `[API][Infra]`

**Notes** :

- Le partage de lien natif et le vote utile / pas utile sont déjà codés.
- Les badges sont déjà affichés sur le profil.

### Profil

- [ ] Statistiques perso complètes : téléchargements et notes, en plus des
      documents / points / vues. `[Front]`
- [ ] Badge de contributeur visible sur les documents et les profils publics. `[Front]`

### Contenu éditorial

- [ ] Guide « Comment scanner ». `[Front]`

### Technique

- [ ] PWA installable. `[Front]`
- [ ] SEO complet : sitemap, robots, données structurées. `[Front]`
- [ ] Audit d'accessibilité (contrastes, lecteurs d'écran, navigation clavier). `[Front]`
- [ ] CDN et cache. `[Infra]`

**Notes** :

- Les métadonnées de base existent déjà sur les pages.
- Le responsive est déjà codé.

### Administration

- [ ] Gestion des tags : création, fusion. `[Front][API]`
- [ ] Statistiques globales détaillées (comparaisons, tendances). `[Front][API]`
- [ ] Gestion des rôles et permissions fines. `[Front][API]`

---

## P2 — Could (V2)

### Authentification

- [ ] Connexion sociale Google / Facebook. `[API][Front]`

### Documents

- [ ] Versionnage des documents. `[Front][API]`
- [ ] OCR / extraction de texte pour la recherche dans le contenu. `[API][Infra]`

### Recherche et navigation

- [ ] Historique de recherche. `[Front][API]`

### Communauté

- [ ] Commentaires sous les documents. `[Front][API]`
- [ ] Réponses aux commentaires. `[Front][API]`
- [ ] Suivre un contributeur. `[Front][API]`
- [ ] Classement des contributeurs (top uploaders). `[Front][API]`
- [ ] Demande de document (« Qui a le sujet de X ? »). `[Front][API]`

### Contenu et UX

- [ ] Newsletter. `[Front][API]`
- [ ] Mode hors-ligne. `[Front][Infra]`

### Technique et administration

- [ ] Annonces plateforme (bandeau d'info). `[Front][API]`

**Déjà faits** :

- Double authentification (2FA) pour modérateurs et admins.
- Recommandations « documents similaires ».

---

## Won't — hors périmètre

Ne pas coder pour l'instant. Décisions du 11 décembre 2026 :

- Action « demander précision » en modération.
- Recherche par enseignant.
- Vérification du numéro de carte étudiant UL.
- Historique des téléchargements.
- Collections / dossiers personnels.
- Page enseignant.
- Mode sombre.
- Multilingue FR + EN.
- Export CSV des documents / utilisateurs.
- Blog / actualités.
- Monétisation : publicités locales, compte premium, dons, partenariats.
- Recherche vocale.
- Messagerie interne.
- Forum.
- Vente de documents à l'acte.

---

## Dette technique et incohérences à corriger

- [x] Avatar isolé dans `POST /users/me/avatar` (multipart) ; `UpdateProfilePayload`
      ne porte plus `avatarUrl`. `[Front][Shared]`
- [x] Contrat auth tranché : `PATCH /users/me` est retenu, `PATCH /auth/me` a
      disparu du contrat et des clients. `[API][Shared]`
- [x] Email retiré du profil et affiché dans la section Sécurité des paramètres
      (profil utilisateur et admin). `[Front]`
- [x] Sécurité harmonisée : l'onglet Paramètres du profil admin ne duplique plus la
      sécurité de `/admin/parametres`. `[Front]`
- [x] Rétrogradation d'un modérateur vers étudiant. `[Front][API][Shared]`
- [x] Suggestions de recherche. `[Front]`
- [x] Endpoints backend manquants : admin, audit, reports, support, auth, préférences. `[API]`
- [x] Stratégie d'aperçu multi-format définie : PDF et images en natif, fallback
      téléchargement pour DOCX / PPTX. `[Front]`
- [x] Permissions sur `PATCH /documents/:id` et `DELETE /documents/:id` : auteur ou
      admin, vérifiées côté serveur. `[API]`
- [ ] Tester les sheets de filtres sur un vrai téléphone. `[Front]`
- [ ] Remplacer les icônes par IconScout (chantier outillage, reporté). `[Front]`

---

## Passage sans mocks — 15 décembre 2026

Parcours joués dans Chrome avec `NEXT_PUBLIC_USE_MOCKS=false`, sur la branche
Neon de développement (données de test supprimées ensuite) : inscription et
onboarding, import multi-fichiers, recherche, fiche document, favori, réaction,
téléchargement, signalement, modération (retrait + notification à l'auteur),
promotion d'un modérateur, profil, avatar, préférences, édition et suppression
de document, formulaires de support et de retrait (preuve signée, décision,
emails), activation de la 2FA admin puis connexion par code de secours, et un
passage mobile. Toutes les routes appelées par le frontend existent côté API.

Corrigé pendant le passage :

- [x] Listes paginées vides avec l'API réelle (recherche, favoris, profil,
      admin, modération) : le client perdait `total` / `page` / `pageSize`. `[Front]`
- [x] Fiche d'un document dont le fichier est indisponible (ex. document retiré
      vu par son auteur) : la page entière plantait ; l'aperçu affiche désormais
      « Aperçu indisponible ». `[Front]`
- [x] En-tête de son propre profil : vues, rang et badges venaient des mocks ;
      ils viennent maintenant de `GET /users/:id`. `[Front]`
- [x] Import : un PDF sans page n'envoie plus `nbPages = 0`, et quand tous les
      fichiers échouent pour la même raison, le bandeau donne cette raison. `[Front]`

À trancher :

- [x] Document retiré vu par son auteur : bandeau « Document retiré » avec la
      date et la raison (champ `retrait` de `DocumentDetail`, tiré de la
      dernière action de modération) à la place de l'aperçu ; « Télécharger »
      et le plein écran sont masqués. `[Front]` `[API]`
- [ ] Points de contribution : aucune règle n'attribue de points ; tous les
      comptes restent à 0 et le classement suit l'ordre d'inscription. Définir
      la règle (contrat d'abord). `[API][Front]`
- [ ] Badge « Top du mois » : attribué au rang ≤ 3, même avec 0 document et 0
      point (cas fréquent tant qu'il y a peu de comptes). `[Front]`
- [ ] Page « À propos » : contenu encore à rédiger. `[Front]`
- [x] Performance, côté code : relations Prisma chargées par jointures
      (`relationJoins`) — session + utilisateur 2 → 1 requête, fiche document
      13 → 4, listes 10 → 4, arborescence 5 → 1 ; pas de session pour
      `/health` ; cache des paramètres 30 s ; connexions gardées 1 min. `[API]`
- [ ] Performance, hébergement : la base `uldocs` est en `us-east-2` ; depuis
      la machine de dev, chaque requête SQL coûte ~300 ms. Héberger l'API dans
      la même région que la base (ou les deux en Europe, nouveau projet Neon
      avant la mise en production). `[Infra]`

## Ordre recommandé

1. **Premier déploiement** (CI et liste des variables prêtes, voir
   `docs/deploiement.md`) : API dans la même région que la base, cookies de
   session sur un même domaine (ex. `api.` sous-domaine du site), variables de
   production, migrations, CI (lint, types, tests, build).
2. **Après la mise en ligne** : activer PostHog / Sentry, configurer
   UptimeRobot et les sauvegardes (checklist P0.6).
3. **Points « À trancher »** du passage sans mocks.
4. **P1 par blocs** : auth (vérification email) → upload → communauté →
   éditorial → technique.

---

## Definition of Done

Pour chaque fonctionnalité :

- [ ] Le contrat d'API est mis à jour si un endpoint ou un payload change.
- [ ] Les types sont dans `packages/shared`, jamais dupliqués localement.
- [ ] L'appel API est centralisé dans `apps/web/lib/api`.
- [ ] Le mock correspondant existe dans `apps/web/lib/mocks`.
- [ ] Le hook TanStack Query est créé ou réutilisé.
- [ ] L'écran gère les états chargement, erreur, vide et succès.
- [ ] L'écran est responsive mobile / desktop.
- [ ] Les couleurs viennent uniquement de `apps/web/app/globals.css`.
- [ ] Les éléments cliquables ont `cursor-pointer` (sauf les liens).
- [ ] Les règles Next.js 16 sur `params` / `searchParams` et `<Suspense>` sont respectées.
- [ ] Les tests Vitest sont ajoutés ou mis à jour.
- [ ] `pnpm typecheck`, `pnpm test`, `pnpm check` et `pnpm build` passent.
- [ ] Aucune nouvelle dépendance sans validation préalable.

---

## Déjà couvert — ne pas refaire

Frontend branché sur l'API réelle :

- Inscription, connexion, déconnexion, mot de passe oublié.
- Profil, édition du profil, profil public.
- Upload multi-fichiers, cascade académique, certification, limite 20 Mo, statuts.
- Recherche globale, filtres, tri, arborescence, pages catégorie / filière / matière.
- Détail document, aperçu PDF, téléchargement, partage de lien.
- Signalement d'un document, motifs.
- File de signalements, décisions de modération, sanctions graduées.
- Favoris, votes utiles, badges, documents similaires.
- Page d'accueil, page À propos, FAQ, charte de contribution.
- Formulaire « Signaler un problème ».
- Formulaire public de retrait pour atteinte au droit d'auteur.
- Suppression de compte.
- Espace admin complet : dashboard, utilisateurs, documents, arborescence, audit, 2FA.
- Édition et suppression de document (auteur et admin).
- Responsive.

---

## Contraintes de réalisation

- **Frontend uniquement** : ne pas modifier `apps/api` sans demande explicite.
- **Contrat d'abord** : toute évolution d'endpoint ou de DTO passe par
  `docs/api-contract.md`, puis `packages/shared`.
- **Mocks avant le réel** : créer ou compléter le mock avant de brancher l'appel réel.
- **Pas de nouvelle dépendance** sans accord ; vérifier `docs/dependencies.md`.
- **Tailwind pur** : pas de librairie de composants, pas de CSS custom, pas de `style={{}}`.
- **Biome** : tabulations, guillemets doubles, point-virgules.
- **Tests TDD** : écrire le test qui échoue, puis le code minimal.
- **Next.js 16** : ne pas lire `params` / `searchParams` hors `<Suspense>`.
- **Accessibilité** : labels, focus visible, contrastes, navigation clavier.
