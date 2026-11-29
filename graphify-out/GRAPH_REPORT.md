# Graph Report - uldocs  (2026-11-29)

## Corpus Check
- 334 files · ~176,963 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1585 nodes · 4385 edges · 86 communities (75 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 34 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b5f26bb2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- search-filters.tsx
- academic-navigation.ts
- container.tsx
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- routes.ts
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- lib/profile.ts
- DocumentDetail
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- skeleton.tsx
- categories-content.tsx
- devDependencies
- routes/documents.ts
- auth-schemas.ts
- src/index.ts
- uldocs
- mocks/users.ts
- Product Brief : UL Docs
- admin-recent-activity.tsx
- scripts
- utils.ts
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- server.ts
- web/AGENTS.md
- document-detail.ts
- mocks/academic.ts
- Backlog MVP — ce qu'il reste à faire
- forgot-password-screen.tsx
- onboarding-flow.tsx
- filiere-detail-content.tsx
- ue-documents-content.tsx
- mocks/admin.ts
- report-detail-content.tsx
- mocks/reports.ts
- document-detail-page.tsx
- use-new-document-flow.ts
- admin/moderation/[id]/page.tsx
- lucide-react
- useSession
- edit-profile-content.tsx
- pdf-viewer.tsx
- useAcademicTree
- academic-content.test.ts
- admin-page-guard.tsx
- filiere-filters.tsx
- moderation-content.tsx
- cn
- profil/[id]/page.tsx
- auth-modal.tsx
- register-screen.tsx
- next
- react
- login-screen.tsx
- charter-content.tsx
- public-profile-content.tsx
- document-detail-skeleton.tsx
- app/layout.tsx
- DocumentReportDialog
- api.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 113 edges
2. `react` - 85 edges
3. `lucide-react` - 80 edges
4. `routes` - 61 edges
5. `mockRequest()` - 48 edges
6. `next` - 44 edges
7. `ApiError` - 38 edges
8. `Container()` - 32 edges
9. `useSession()` - 32 edges
10. `Button()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (86 total, 2 thin omitted)

### Community 0 - "search-filters.tsx"
Cohesion: 0.13
Nodes (14): AdminUsersFilters(), SearchFiltersProps, SheetOptions, TypeFilterRow(), UeFilters(), TypeChip(), UeTypeChips(), FilterButton() (+6 more)

### Community 1 - "academic-navigation.ts"
Cohesion: 0.19
Nodes (16): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+8 more)

### Community 2 - "container.tsx"
Cohesion: 0.14
Nodes (15): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), PROFILE_STAT_SKELETON_KEYS, CategorySection(), FEATURED_FACULTY_CODES, DocumentCardSkeleton() (+7 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.11
Nodes (27): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+19 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.05
Nodes (63): AdminDashboard(), AdminEvolutionChart(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, AdminSearchResults(), ACTION_CONFIRM_LABELS (+55 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "routes.ts"
Cohesion: 0.11
Nodes (18): AdminAccess(), AdminHeaderSearch(), AdminNotifications(), NewDocumentAuthGate(), ModerationAccess(), ProfileLocked(), Footer(), Header() (+10 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (21): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+13 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.21
Nodes (20): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+12 more)

### Community 10 - "web/package.json"
Cohesion: 0.04
Nodes (45): dependencies, clsx, @hookform/resolvers, lucide-react, next, react, react-dom, react-hook-form (+37 more)

### Community 11 - "package.json"
Cohesion: 0.12
Nodes (16): description, devDependencies, @biomejs/biome, turbo, engines, node, name, packageManager (+8 more)

### Community 12 - "Règles du projet UL Docs"
Cohesion: 0.10
Nodes (19): 📐 Architecture frontend (`apps/web`), 🤖 Astuces de workflow IA, ⚙️ Commandes, 🎯 Contexte, 🧱 Conventions de nommage, 🖱️ Curseur des éléments interactifs, 📚 Documentation de référence (À LIRE OBLIGATOIREMENT), 🧩 Décomposition des écrans & composants (+11 more)

### Community 13 - "shared/package.json"
Cohesion: 0.12
Nodes (15): devDependencies, typescript, vitest, exports, typescript, vitest, main, name (+7 more)

### Community 14 - "lib/profile.ts"
Cohesion: 0.13
Nodes (22): FavoritesList(), SKELETON_KEYS, BADGE_ICONS, ProfileBadges(), ProfileContent(), ProfileDetails(), ProfileTabContent(), ProfileTabs() (+14 more)

### Community 15 - "DocumentDetail"
Cohesion: 0.23
Nodes (8): DocumentDownloadButton(), DownloadVariant, DocumentMobileBar(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant, FavoriteButton(), DocumentDetail

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.17
Nodes (29): request(), ApiError, getUeContext(), updateMockAdminUser(), createMockDocument(), delay(), mockRequest(), parseAdminSearchParams() (+21 more)

### Community 18 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, declaration, declarationMap, esModuleInterop, lib, module, moduleResolution, outDir (+6 more)

### Community 19 - "**Methode de remplissage de la matrice**"
Cohesion: 0.15
Nodes (12): Administration, Authentification, Definition du perimetre (MVP), Experience et Contenu Editorial, Gestion des documents, Interaction et communaute, **Methode de remplissage de la matrice**, Moderation et confiance (+4 more)

### Community 20 - "api/package.json"
Cohesion: 0.17
Nodes (11): shared, @types/node, typescript, vitest, name, private, type, tsx (+3 more)

### Community 21 - "app.ts"
Cohesion: 0.26
Nodes (8): errorHandler(), documentsRouter, healthRouter, router, ErrorResponse, HealthResponse, cors, express

### Community 22 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, esModuleInterop, lib, module, moduleResolution, outDir, rootDir, skipLibCheck (+3 more)

### Community 23 - "skeleton.tsx"
Cohesion: 0.13
Nodes (10): AdminDashboardSkeleton(), AdminSearchContent(), AdminSearchSkeleton(), metadata, AdminUsersSkeleton(), metadata, CategoryCard(), CategoryCardSkeleton() (+2 more)

### Community 24 - "categories-content.tsx"
Cohesion: 0.17
Nodes (10): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, SearchSelect(), handleKeyDown(), selectOption() (+2 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "auth-schemas.ts"
Cohesion: 0.31
Nodes (7): emailSchema, ForgotPasswordFormValues, forgotPasswordSchema, loginSchema, passwordSchema, registerSchema, zod

### Community 28 - "src/index.ts"
Cohesion: 0.06
Nodes (66): DocumentFavoriteRow(), ModerationDashboard(), DownloadButton(), UpdateAdminUserVariables, useAdminUserUpdate(), useDocument(), DownloadVariables, saveFile() (+58 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "mocks/users.ts"
Cohesion: 0.10
Nodes (23): resetMockAdminState(), resetMockDocuments(), resetMockReactions(), getMockPublicUserProfile(), analyses, anglais, CURRENT_USER, droitPrive (+15 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "admin-recent-activity.tsx"
Cohesion: 0.43
Nodes (6): AdminRecentActivity(), useAdminAudit(), AUDIT_ACTION_ICONS, AUDIT_ACTION_LABELS, AUDIT_TARGET_LABELS, getAuditTargetHref()

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "utils.ts"
Cohesion: 0.17
Nodes (13): CardVariant, DocumentCardProps, GridContent(), RatingMeta(), DocumentStatusBadge(), STATUS_STYLES, FormatBadge(), LABELS (+5 more)

### Community 35 - "copy-pdf-worker.mjs"
Cohesion: 0.33
Nodes (5): appRoot, reactPdfPackage, require, workerSource, workerTarget

### Community 36 - "Données Académiques de l'Université de Lomé (UL)"
Cohesion: 0.33
Nodes (5): 1. Structure de la Base, 2. Données détaillées (Filières & UE), Données Académiques de l'Université de Lomé (UL), Liste des entités (15), 🎯 Objectif

### Community 37 - "__tests__/documents.test.ts"
Cohesion: 0.50
Nodes (3): app, resetReactions(), supertest

### Community 38 - "Dépendances autorisées du projet"
Cohesion: 0.40
Nodes (4): Backend (`apps/api`), Dépendances autorisées du projet, Frontend (`apps/web`), Règle stricte

### Community 39 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, cors, express, shared

### Community 42 - "document-detail.ts"
Cohesion: 0.15
Nodes (22): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), SimilarDocumentCard(), ReactionVariables, useDocumentReaction() (+14 more)

### Community 43 - "mocks/academic.ts"
Cohesion: 0.09
Nodes (23): AcademicBuild, buildAcademicData(), built, contextsByUeName, createSemestres(), mockAcademic, MockFiliere, MockNiveau (+15 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.26
Nodes (10): AuthLink(), LoginForm(), FloatingInput, FloatingInputProps, PasswordInput, PasswordInputProps, useLogin(), LoginFormValues (+2 more)

### Community 49 - "onboarding-flow.tsx"
Cohesion: 0.16
Nodes (12): OnboardingFlow(), handleContinue(), handleFinish(), Step, STEP_CONTENT, STEPS, RegisterSuccess(), buttonStyles() (+4 more)

### Community 50 - "filiere-detail-content.tsx"
Cohesion: 0.24
Nodes (6): FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps, metadata, AcademicNotFound(), ErrorPanel()

### Community 51 - "ue-documents-content.tsx"
Cohesion: 0.13
Nodes (16): DocumentsContent(), EmptyResults(), UeDocumentsContent(), UeDocumentsSkeleton(), UeDocumentsEmpty(), MatierePageProps, metadata, DocumentResults() (+8 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (25): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+17 more)

### Community 58 - "report-detail-content.tsx"
Cohesion: 0.07
Nodes (46): ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail() (+38 more)

### Community 60 - "mocks/reports.ts"
Cohesion: 0.17
Nodes (24): getMockDocument(), MOCK_DOCUMENTS, setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), ensureActionable() (+16 more)

### Community 61 - "document-detail-page.tsx"
Cohesion: 0.27
Nodes (7): DocumentDetailPage(), SIMILAR_SKELETON_KEYS, SimilarDocuments(), copyWithTextarea(), useShareDocument(), share(), documentPageCount()

### Community 62 - "use-new-document-flow.ts"
Cohesion: 0.05
Nodes (49): ClassificationStep(), DetailsStep(), NewDocumentForm(), SuccessStep(), UploadStep(), getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata (+41 more)

### Community 63 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 64 - "lucide-react"
Cohesion: 0.13
Nodes (20): SUGGESTIONS, AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), AuthSelectOption (+12 more)

### Community 65 - "useSession"
Cohesion: 0.14
Nodes (18): AdminAccountMenu(), AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, NewDocumentFlow(), FavoritesContent() (+10 more)

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.22
Nodes (8): EditProfileContent(), EditProfilePanel(), AcademicSelection, ProfileAcademicInfo, resolveAcademicSelection(), EditProfileFormValues, editProfileSchema, FaculteTree

### Community 67 - "pdf-viewer.tsx"
Cohesion: 0.07
Nodes (22): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PageStepper() (+14 more)

### Community 68 - "useAcademicTree"
Cohesion: 0.18
Nodes (9): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, HomeContent(), useAcademicTree(), getFaculteDescription() (+1 more)

### Community 69 - "academic-content.test.ts"
Cohesion: 0.33
Nodes (8): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres, ues

### Community 70 - "admin-page-guard.tsx"
Cohesion: 0.15
Nodes (8): metadata, metadata, metadata, metadata, metadata, AdminPageGuard(), AdminPlaceholder(), AdminShellSkeleton()

### Community 71 - "filiere-filters.tsx"
Cohesion: 0.52
Nodes (5): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre(), NIVEAU_LABELS

### Community 72 - "moderation-content.tsx"
Cohesion: 0.23
Nodes (5): metadata, ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata

### Community 73 - "cn"
Cohesion: 0.23
Nodes (11): DocumentActionBar(), TabLink(), AcademicLinkCard(), AcademicLinkCardSkeleton(), AcademicPageHeader(), AcademicPageHeaderSkeleton(), Breadcrumb(), BreadcrumbItem (+3 more)

### Community 74 - "profil/[id]/page.tsx"
Cohesion: 0.18
Nodes (7): ProfileSkeleton(), PublicProfileContent(), PublicProfileRoute(), metadata, PublicProfilePageProps, metadata, ProfilePageProps

### Community 75 - "auth-modal.tsx"
Cohesion: 0.20
Nodes (3): AuthModal(), ForgotPasswordScreen(), useAppShellInert()

### Community 76 - "register-screen.tsx"
Cohesion: 0.19
Nodes (8): RegisterForm(), EMPTY_DRAFT, RegisterScreen(), EditProfileForm(), useRegister(), useUpdateProfile(), RegisterFormValues, RegisterStage

### Community 77 - "next"
Cohesion: 0.12
Nodes (7): metadata, metadata, metadata, AccountSettingsPlaceholder(), metadata, nextConfig, next

### Community 78 - "react"
Cohesion: 0.24
Nodes (10): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), ConfirmCancelDialog(), getFocusableElements(), handleKeyDown() (+2 more)

### Community 79 - "login-screen.tsx"
Cohesion: 0.48
Nodes (3): LoginScreen(), useNextPath(), getSafeNextPath()

### Community 80 - "charter-content.tsx"
Cohesion: 0.33
Nodes (4): CharterContent(), COMMITMENTS, SANCTIONS, metadata

### Community 81 - "public-profile-content.tsx"
Cohesion: 0.13
Nodes (14): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, PublicProfileView() (+6 more)

### Community 82 - "document-detail-skeleton.tsx"
Cohesion: 0.33
Nodes (3): DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps

### Community 83 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 84 - "DocumentReportDialog"
Cohesion: 1.00
Nodes (3): DocumentReportDialog(), getFocusableElements(), handleKeyDown()

### Community 85 - "api.ts"
Cohesion: 0.11
Nodes (27): DocumentCreatePayload, DocumentReactionPayload, LoginPayload, RegisterPayload, SignalementDocumentSummary, UpdateProfilePayload, Document, Enseignant (+19 more)

## Knowledge Gaps
- **454 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+449 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 582 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `search-filters.tsx`, `academic-navigation.ts`, `container.tsx`, `admin-users-content.tsx`, `routes.ts`, `use-documents-search.ts`, `web/package.json`, `lib/profile.ts`, `DocumentDetail`, `skeleton.tsx`, `categories-content.tsx`, `src/index.ts`, `forgot-password-screen.tsx`, `onboarding-flow.tsx`, `filiere-detail-content.tsx`, `ue-documents-content.tsx`, `report-detail-content.tsx`, `document-detail-page.tsx`, `use-new-document-flow.ts`, `admin/moderation/[id]/page.tsx`, `lucide-react`, `useSession`, `pdf-viewer.tsx`, `useAcademicTree`, `admin-page-guard.tsx`, `moderation-content.tsx`, `cn`, `profil/[id]/page.tsx`, `auth-modal.tsx`, `register-screen.tsx`, `login-screen.tsx`, `public-profile-content.tsx`, `document-detail-skeleton.tsx`, `app/layout.tsx`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `academic-navigation.ts`, `routes.ts`, `use-documents-search.ts`, `web/package.json`, `lib/profile.ts`, `skeleton.tsx`, `categories-content.tsx`, `admin-recent-activity.tsx`, `document-detail.ts`, `forgot-password-screen.tsx`, `onboarding-flow.tsx`, `filiere-detail-content.tsx`, `ue-documents-content.tsx`, `report-detail-content.tsx`, `admin/moderation/[id]/page.tsx`, `useSession`, `useAcademicTree`, `admin-page-guard.tsx`, `moderation-content.tsx`, `cn`, `profil/[id]/page.tsx`, `login-screen.tsx`, `charter-content.tsx`, `public-profile-content.tsx`, `app/layout.tsx`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `search-filters.tsx`, `container.tsx`, `admin-users-content.tsx`, `routes.ts`, `web/package.json`, `lib/profile.ts`, `DocumentDetail`, `skeleton.tsx`, `categories-content.tsx`, `src/index.ts`, `admin-recent-activity.tsx`, `utils.ts`, `document-detail.ts`, `forgot-password-screen.tsx`, `onboarding-flow.tsx`, `filiere-detail-content.tsx`, `ue-documents-content.tsx`, `report-detail-content.tsx`, `document-detail-page.tsx`, `use-new-document-flow.ts`, `useSession`, `edit-profile-content.tsx`, `pdf-viewer.tsx`, `admin-page-guard.tsx`, `moderation-content.tsx`, `cn`, `react`, `charter-content.tsx`, `public-profile-content.tsx`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _454 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `search-filters.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13230769230769232 - nodes in this community are weakly interconnected._
- **Should `container.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11083743842364532 - nodes in this community are weakly interconnected._