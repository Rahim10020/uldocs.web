# Règles du projet UL Docs

## 🎯 Contexte

Monorepo pnpm + Turborepo pour une plateforme de partage de documents.

- **Frontend** : `apps/web` — Next.js App Router, TypeScript, Tailwind CSS pur.
- **Backend** : `apps/api` — Express, Prisma. Le schéma de référence est
  `docs/database.sql`.
- **Périmètre autorisé** : le frontend (`apps/web`) et le backend P0 (`apps/api`)
  sont maintenant dans le périmètre de travail. Respecte les contrats et règles
  ci-dessous pour les deux côtés.
- `packages/shared/` — types partagés : à importer, jamais à modifier sans demande explicite.

## 📚 Documentation de référence (À LIRE OBLIGATOIREMENT)

Avant de générer du code, lis :

- `docs/product-brief.md` : **LA VISION DU PRODUIT**. Comprends pour qui on code et pourquoi.
- `docs/mvp-scope.md` — le périmètre. Ne code pas les fonctionnalités marquées
  « Could » ou « Won't » pour l'instant.
- `docs/dependencies.md` — la liste **exhaustive** des dépendances autorisées.
- `docs/api-contract.md` — **LE CONTRAT D'API**. Source de vérité des endpoints,
  DTO, enums et règles de recherche. Toute évolution se fait ici d'abord, puis
  dans `packages/shared`.
- `docs/academic-data.md` : **LES DONNÉES DE L'UL**. Utilise ce fichier pour générer les mocks (facultés, filières, niveaux) et ne jamais inventer de données.
- `docs/database.sql` — le schéma de référence de la base de données (modèle de
  données du backend, dont découlent les types exposés au frontend).

Pour le backend, `docs/api-contract.md` reste la source de vérité des endpoints
et DTO, et `docs/database.sql` celle du modèle de données. Toute évolution du
contrat se fait d'abord dans `docs/api-contract.md`, puis dans
`packages/shared` uniquement sur demande explicite.

Les migrations Prisma/Neon doivent être non destructives par défaut. Ne supprime
pas de données, de tables ou de colonnes et ne réinitialise pas une branche/base
sans accord explicite. Vérifie la branche Neon cible avant d'appliquer une
migration ; privilégie une branche de développement pour les nouvelles
migrations. Ne jamais afficher ni commiter les secrets de `.env` ou `.env.local`.

## 🛠️ Stack technique (frontend)

- **UI** : Tailwind CSS pur. **Pas de shadcn/ui, pas de Material UI, pas de
  Bootstrap.** Les composants sont codés à la main.
- **Icônes** : `lucide-react`.
- **Formulaires** : `react-hook-form` + `zod` + `@hookform/resolvers`.
- **Data fetching** : `@tanstack/react-query`.
- **PDF** : `react-pdf`.
- **Utilitaires** : `clsx` + `tailwind-merge` (pour la fonction `cn`).

## 📦 Dépendances

Les dépendances du projet sont listées dans `docs/dependencies.md`, avec la
raison de chaque choix.

- Une dépendance vraiment nécessaire peut être ajoutée (dans n'importe quelle
  app) : choisis-la pour le contexte du projet et documente-la dans
  `docs/dependencies.md`. N'ajoute rien sans besoin réel.
- Pas de librairie de composants externe : les composants sont écrits à la main.

## 📐 Architecture frontend (`apps/web`)

- `app/` — pages et layouts (App Router uniquement).
- `components/ui/` — composants UI réutilisables (primitives génériques).
- `components/shared/` — composants de layout (Header, Footer, etc.).
- `app/<route>/components/` — composants spécifiques à une route.
- `lib/utils.ts` — utilitaires, dont `cn` (fusion `clsx` + `tailwind-merge`)
  pour fusionner les classes Tailwind.
- `lib/api.ts` — appels API centralisés. Ne jamais appeler `fetch` directement
  dans un composant si possible.
- `lib/mock-data.ts` — mocks des données backend, à créer avant d'implémenter
  l'appel réel.
- `hooks/` — hooks React personnalisés, nommés `use-<feature>.ts`.
- `types/` — types et interfaces TypeScript.
- `public/` — assets statiques.

Jamais de fichier de types ou d'utilitaires dans `app/` ou `components/`.
Pas de CSS custom : uniquement des classes Tailwind.
Ne crée pas de nouveaux dossiers sans raison.

## ⚛️ Next.js 16 — `params`, `searchParams` et Suspense

Next 16 active les Cache Components et la validation « instant navigation ».
Lire `params` ou `searchParams` en haut d'une page ou d'un layout déclenche
l'erreur `instant-shell-url-data` et casse les navigations instantanées.

- **Ne jamais faire `await params` ou `await searchParams` directement dans le
  composant `page.tsx` / `layout.tsx`.**
- Passer la **promesse** à un composant enfant async, rendu dans une
  `<Suspense>` avec un fallback réaliste (pas un spinner générique) :

  ```tsx
  // app/<route>/page.tsx
  export default function Page({
    searchParams,
  }: {
    searchParams: Promise<{ tab?: string | string[] }>;
  }) {
    return (
      <Suspense fallback={<PageSkeleton />}>
        <PageContent searchParams={searchParams} />
      </Suspense>
    );
  }

  // app/<route>/components/page-content.tsx
  export async function PageContent({ searchParams }) {
    const { tab } = await searchParams;
    return <... />;
  }
  ```

- Même règle pour `params` sur les routes dynamiques (`[id]`) : le `await` doit
  être dans le composant enfant `...Route`, pas dans `page.tsx`. Voir
  `app/(main)/documents/[id]/page.tsx` comme référence.
- `useSearchParams()` dans un composant client doit aussi être sous
  `<Suspense>`, ou recevoir les données via les props de la page.
- `export const instant = false` est un **opt-out exceptionnel** : il autorise
  la route à bloquer et supprime le bénéfice des navigations instantanées. Ne
  l'utiliser que si la page ne peut vraiment pas avoir de shell partagé, et le
  justifier dans la PR.
- `cookies()` et `headers()` ne déclenchent pas cette erreur, mais peuvent
  nécessiter une boundary pour le shell statique.

**Checklist avant de livrer une route** : aucune lecture de `params` /
`searchParams` hors `<Suspense>`, fallback qui reprend la forme du contenu
final, `next build` sans avertissement d'instant navigation.

Note : `apps/web/AGENTS.md` est régénéré par `next dev`. Les règles projet
doivent être écrites ici, pas dans ce fichier généré.

## 🧬 Valeurs de domaine & libellés

- Les valeurs de domaine (`TYPES_DOCUMENT`, `FORMATS_DOCUMENT`,
  `TRIS_DOCUMENTS`, `STATUTS_DOCUMENT`, `ROLES`, `MOTIFS_SIGNALEMENT`, etc.)
  viennent **uniquement** de `packages/shared` (`src/enums.ts`).
- **Ne jamais redéclarer** une liste locale de ces valeurs
  (`const TYPE_ORDER = [...]`). Un ordre ou un sous-ensemble spécifique doit
  être dérivé de la constante shared, jamais recopié à la main.
- Les libellés UI vivent dans `apps/web/lib/document-labels.ts` (documents) et
  `lib/reports.ts` (motifs), sous forme de `Record<Enum, string>`. Le typage
  garantit l'exhaustivité quand une valeur est ajoutée.
- Les options de select/radio sont exportées une seule fois et réutilisées :
  `TYPE_DOCUMENT_OPTIONS`, `TRI_DOCUMENT_OPTIONS`, etc. Ne pas refaire
  `.map()` dans chaque écran.

## 🖱️ Curseur des éléments interactifs

- Tout élément réellement cliquable doit afficher `cursor-pointer` :
  `<button>`, composants boutons, lignes/chips/options cliquables, labels de
  checkbox/radio, backdrops de fermeture.
- **Exception** : les `Link` / `<a href>` n'ont pas besoin de `cursor-pointer`.
  Le navigateur affiche déjà le pointeur sur un lien.
- Les états désactivés conservent leurs overrides existants
  (`disabled:cursor-not-allowed`, `disabled:cursor-wait`,
  `disabled:pointer-events-none`).
- Vérifier tout nouveau `<button>` ou conteneur cliquable avant livraison.

## 🧱 Conventions de nommage

- **Fichiers / dossiers** : `kebab-case` (`user-card.tsx`, `auth-provider/`).
- **Composants** : fichier `kebab-case`, export `PascalCase`
  (`user-card.tsx` → `UserCard`).
- **Fonctions / variables** : `camelCase`.
- **Types / interfaces** : `PascalCase`, sans préfixe `I` (`User`, pas `IUser`).
- **Constantes** : `UPPER_SNAKE_CASE` pour les vraies constantes, `camelCase`
  pour les objets de configuration.
- **Routes API** : `kebab-case` (`/api/user-profile`).

## ✍️ Style de code

- **Formateur** : Prettier. `pnpm format` pour corriger, `pnpm format:check`
  pour vérifier. Ne jamais formater avec Biome.
- **Linter** : Biome. `pnpm check` pour vérifier.
- Indentation : **2 espaces**. Guillemets : **doubles**. Point-virgules : **oui**.
- Imports de types : `import type`. Biome organise les imports automatiquement.

## 🎨 Styling

- **RÈGLE ABSOLUE** : respecter scrupuleusement les couleurs définies dans
  `apps/web/app/globals.css`. Toute couleur utilisée doit venir de ce fichier :
  `primary`, `black`, `white`, `success`, `warning`, `error`, et leurs variantes
  alpha (`primary-90` … `primary-5`, `black-90` … `black-5`).
- **Aucune couleur inventée**, aucune valeur hexadécimale, aucun token hors de
  `globals.css`. Ne pas utiliser la palette par défaut de Tailwind
  (`blue-600`, `gray-800`, `red-500`, etc.) ni une couleur arbitraire
  (`text-[#123456]`).
- Toujours via `className`. **Jamais** de `style={{}}`.
- Les tokens de design (couleurs, polices) sont déclarés dans `app/globals.css`
  via `@theme` (Tailwind v4 — pas de `tailwind.config.js`).
- Police du projet : **Satoshi** (variable, 300–900), chargée via
  `next/font/local` et exposée par `font-sans`.
- Rappel : `primary-*` et `black-*` sont des **opacités** de la couleur de base,
  pas des nuances plus claires ou plus foncées.

## 🧩 Décomposition des écrans & composants

- Les pages restent fines : elles composent des composants et des hooks.
- Composant utilisé sur plusieurs écrans → `components/shared/`.
- Composant propre à un écran → `app/<route>/components/`.
- Sous-composant petit et utilisé une seule fois → peut rester inline.

## 🔁 Réutilisation avant création (règle absolue)

Avant de créer un composant, un hook, un libellé, une liste d'options, un
formateur ou un comportement d'interaction, **cherche d'abord s'il existe déjà**.
Ne réimplémente jamais localement ce qui est déjà partagé.

1. **Chercher** dans `components/ui/`, `components/shared/`, `lib/`, `hooks/` et
   les `components/` des routes existantes. Chercher le comportement (select,
   recherche, pagination, badge, modal, dropdown) et pas seulement le nom.
2. **Réutiliser** le composant ou l'utilitaire tel quel s'il correspond.
3. S'il ne correspond pas tout à fait, **l'étendre avec une prop** ou extraire
   la partie commune. Ne jamais copier-coller une variante locale.
4. Ne créer un nouveau fichier que si rien n'existe. Dans ce cas, indiquer dans
   la réponse ce qui a été cherché et pourquoi la création est nécessaire.
5. Les libellés et options de domaine vivent dans `lib/user.ts`,
   `lib/document-labels.ts` et `lib/reports.ts`, et sont **dérivés** des
   constantes de `packages/shared`. Ne jamais recopier une liste ou un
   `Record<Enum, string>` ailleurs.

Briques partagées à connaître :

- Recherche : `components/ui/search-bar.tsx` (navigation) et
  `components/ui/search-input.tsx` (champ contrôlé).
- Selects : `components/ui/search-select.tsx` (filtres) et
  `components/ui/auth-select.tsx` (formulaires).
- Filtres mobile : `components/shared/filter-sheet.tsx` et
  `components/shared/filter-button.tsx`.
- Listes : `components/shared/search-pagination.tsx`,
  `components/shared/search-results-header.tsx`.
- Primitives : `Button`, `Skeleton`, `UserAvatar`, `Container`.

Anti-exemples interdits :

- Un `<select>` natif quand `SearchSelect` existe.
- Un champ de recherche recodé quand `SearchInput` / `SearchBar` existe.
- Un `ROLE_LABELS` local quand `getFullRoleLabel` existe.
- Une poignée de couleurs de statut recopiée dans deux fichiers.
- Une liste `["etudiant", "moderateur", "admin"]` écrite à la main.

Règle de vigilance : dès qu'une deuxième copie d'un style, d'un comportement
ou d'une map de libellés apparaît, **arrête-toi et factorise**.

## 🪝 Hooks personnalisés

- Extraire dans un hook dès qu'un écran gère un état non trivial, des effets de
  bord ou des appels API.
- Nommage : `use-<feature>.ts` en `kebab-case`.
- Dans un hook : état de formulaire, wrappers de mutation API, valeurs dérivées,
  état de chargement.
- Pas dans un hook : navigation et transitions d'écran.
- **Query hooks** : wrappers fins de TanStack Query (`useQuery` / `useMutation`).
- **Flow hooks** : composent plusieurs query hooks avec un état local.
- Composer les hooks plutôt que construire des monolithes.

## 🧪 Tests (TDD)

- Écrire d'abord un test qui échoue, puis le code minimal, puis refactorer.
- Runner : **Vitest**, via `pnpm test` (racine ou app).
- Emplacement : `__tests__/`, miroir de la structure source, suffixe
  `.test.ts` / `.test.tsx`.
- Tester les utilitaires, les hooks (état, async) et les composants avec
  `@testing-library/react`.
- Ne pas tester les internals de framework, le comportement de tiers ni les
  getters triviaux.

## ⚙️ Commandes

- `pnpm dev` — lance toutes les apps (Turborepo).
- `pnpm build` — build de tous les packages et apps.
  `shared` est compilé avant les apps (`dist/`) : en production, l'API importe
  `shared/dist`. En développement (Vitest, `pnpm dev` de l'API via
  `--conditions=development`), les sources `src/` sont utilisées directement.
- `pnpm test` — tous les tests.
- `pnpm typecheck` — vérification des types.
- `pnpm check` — lint Biome.
- `pnpm format` — formatage Prettier.
- `pnpm format:check` — vérifie le formatage sans modifier.

## 🤖 Astuces de workflow IA

- **Écrire un guide de build d'abord** : avant de demander une implémentation,
  écris une spec pas à pas (chemins de fichiers, formes d'API, schémas SQL).
  L'IA suit des instructions précises bien mieux que des intentions vagues.
- **Découper en prompts ciblés** : plutôt que « construis tout le système
  d'auth », enchaîne routes → services → hooks frontend → tests. Chaque étape
  s'appuie sur un résultat vérifié.
- **Expliciter les correspondances de valeurs** : quand le front et le back
  utilisent des noms différents (ex. `"light"` vs `"lightly_active"`), liste
  les correspondances. L'IA ne les devinera pas.
- **Rappeler le style de code dans les prompts** : les outils IA partent par
  défaut sur des espaces, des guillemets simples et sans point-virgule. Même
  avec ce fichier, rappeler « tabulations, guillemets doubles, point-virgules »
  évite la dérive, surtout avec des sous-agents.
- **Utiliser des prompts TDD** : plutôt que « construis la fonctionnalité X »,
  essaie « écris les tests qui échouent pour la fonctionnalité X, puis
  implémente-la ». Cela produit du code plus ciblé et testable, et attrape les
  bugs immédiatement.

## 🧭 Principes généraux

- Code simple et explicite plutôt qu'abstractions astucieuses.
- Ne pas sur-concevoir : résoudre le problème actuel, pas des besoins futurs
  hypothétiques.
- Dépendances internes en `workspace:*`.
- Lancer les apps depuis la racine pour profiter de Turborepo.
