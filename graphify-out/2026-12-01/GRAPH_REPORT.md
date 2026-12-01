# Graph Report - uldocs  (2026-12-01)

## Corpus Check
- 368 files · ~122,845 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1853 nodes · 5509 edges · 87 communities (76 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ab2f83bd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- moderation.ts
- mocks/admin-academic.ts
- lib/reports.ts
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- useSession
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- confirm-dialog.tsx
- DocumentDetail
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- container.tsx
- categories-content.tsx
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- user.ts
- uldocs
- admin-tree-content.tsx
- Product Brief : UL Docs
- skeleton.tsx
- scripts
- report-detail-content.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- admin-shell.tsx
- web/AGENTS.md
- next
- OnboardingFlow
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- DocumentReportDialog
- cn
- mocks/admin.ts
- src/index.ts
- use-new-document-flow.ts
- format.ts
- document-detail-page.tsx
- api/reports.ts
- edit-document-content.tsx
- mocks/users.ts
- academic-content.test.ts
- admin/moderation/[id]/page.tsx
- lib/profile.ts
- ue-documents-content.tsx
- moderation-content.tsx
- filiere-detail-content.tsx
- button.tsx
- RegisterScreen
- academic-navigation.ts
- entity-dialog.tsx
- profile-skeleton.tsx
- recherche/page.tsx
- api.ts
- lucide-react
- admin-page-guard.tsx
- profile-document-grid.tsx
- auth-select.tsx
- document-card.tsx
- react
- auth-dialog.tsx
- document-detail.ts
- server.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 135 edges
2. `react` - 98 edges
3. `lucide-react` - 88 edges
4. `mockRequest()` - 69 edges
5. `routes` - 66 edges
6. `apiFetch()` - 48 edges
7. `next` - 47 edges
8. `ApiError` - 44 edges
9. `useSession()` - 42 edges
10. `@tanstack/react-query` - 36 edges

## Surprising Connections (you probably didn't know these)
- `GridContent()` --calls--> `cn()`  [EXTRACTED]
  apps/web/components/shared/document-card.tsx → apps/web/lib/utils.ts
- `toggle()` --calls--> `withNextPath()`  [EXTRACTED]
  apps/web/hooks/use-favorite-document.ts → apps/web/lib/next-path.ts
- `useSession()` --indirect_call--> `getSession()`  [INFERRED]
  apps/web/hooks/use-session.ts → apps/web/lib/api/auth.ts
- `buildAcademicData()` --indirect_call--> `CREATED_AT()`  [INFERRED]
  apps/web/lib/mocks/academic.ts → apps/web/lib/mocks/admin-academic.ts
- `AcademicDocBadge()` --calls--> `formatNumber()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/academic-doc-badge.tsx → apps/web/lib/format.ts

## Import Cycles
- None detected.

## Communities (87 total, 2 thin omitted)

### Community 0 - "moderation.ts"
Cohesion: 0.20
Nodes (11): ModerationReportCard(), ReportStatus(), STATUS_TONES, FILTER_KEYS, useReportsSearch(), MODERATION_PAGE_SIZE, moderationReportHref(), ModerationSearchState (+3 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (49): refreshMockAcademic(), assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe() (+41 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.19
Nodes (16): ModerationFilters(), ModerationFiltersProps, MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MIN_LENGTH, moderationDecisionSchema, MOTIF_SIGNALEMENT_LABELS, MOTIF_SIGNALEMENT_OPTIONS (+8 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.11
Nodes (28): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+20 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.13
Nodes (22): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+14 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "useSession"
Cohesion: 0.24
Nodes (14): AdminAccountMenu(), AdminMobileMenu(), MyDocumentsPage(), ProfileSettingsPage(), DesktopAccountMenu(), MobileMenu(), UserAvatar(), useLogout() (+6 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (22): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+14 more)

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

### Community 14 - "confirm-dialog.tsx"
Cohesion: 0.18
Nodes (9): INITIAL_NOTIFICATIONS, ProfileSettings(), ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps, TONE_STYLES, Toggle() (+1 more)

### Community 15 - "DocumentDetail"
Cohesion: 0.12
Nodes (16): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentShareButton(), ShareVariant, DocumentCardAction() (+8 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.14
Nodes (35): request(), ApiError, getUeContext(), listMockAudit(), updateMockAdminUser(), createMockDocument(), deleteMockDocument(), listMockFavoriteDocuments() (+27 more)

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

### Community 23 - "container.tsx"
Cohesion: 0.12
Nodes (18): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), EmptyResults(), metadata (+10 more)

### Community 24 - "categories-content.tsx"
Cohesion: 0.19
Nodes (9): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+1 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.13
Nodes (31): resetMockAdminState(), getMockDocument(), resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at() (+23 more)

### Community 28 - "user.ts"
Cohesion: 0.29
Nodes (11): AdminSearchResults(), useAdminUsers(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS, STATUT_UTILISATEUR_OPTIONS, STATUT_UTILISATEUR_TEXT_TONES (+3 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "admin-tree-content.tsx"
Cohesion: 0.05
Nodes (89): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminFloatingControls(), AdminSearchResults(), AdminTreeContent(), SKELETON_KEYS, AdminTreeDesktop() (+81 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "skeleton.tsx"
Cohesion: 0.18
Nodes (7): AdminDashboardSkeleton(), AdminUsersSkeleton(), SIMILAR_SKELETON_KEYS, NewDocumentFlow(), NewDocumentForm(), metadata, Skeleton()

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "report-detail-content.tsx"
Cohesion: 0.26
Nodes (11): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail(), ReportDetailError(), useReport(), getReport(), ModerationContext, moderationDashboardHref() (+3 more)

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

### Community 40 - "admin-shell.tsx"
Cohesion: 0.24
Nodes (7): AdminHeader(), AdminShell(), AdminSidebar(), instant, ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 42 - "next"
Cohesion: 0.13
Nodes (12): AdminAccess(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), ModerationAccess(), ProfileLocked(), useNextPath(), AUTH_PATHS (+4 more)

### Community 43 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.13
Nodes (23): AuthLink(), Step, STEP_CONTENT, STEPS, RegisterForm(), EMPTY_DRAFT, FloatingInput, FloatingInputProps (+15 more)

### Community 49 - "DocumentReportDialog"
Cohesion: 0.47
Nodes (5): DocumentReportDialog(), getFocusableElements(), handleKeyDown(), useReportDocument(), reportDocument()

### Community 50 - "cn"
Cohesion: 0.07
Nodes (27): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PageStepper(), commit(), PdfToolbar(), PAGE_WIDTH_CLASS (+19 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.12
Nodes (24): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+16 more)

### Community 61 - "src/index.ts"
Cohesion: 0.06
Nodes (61): metadata, satoshi, EditProfileForm(), Providers(), useAdminDocuments(), UpdateAdminUserVariables, DownloadVariables, saveFile() (+53 more)

### Community 62 - "use-new-document-flow.ts"
Cohesion: 0.05
Nodes (49): ClassificationStep(), ConfirmCancelDialog(), SuccessStep(), UploadStep(), getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments() (+41 more)

### Community 63 - "format.ts"
Cohesion: 0.09
Nodes (36): AdminDashboard(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, useAdminAudit() (+28 more)

### Community 64 - "document-detail-page.tsx"
Cohesion: 0.09
Nodes (17): DocumentDetailPage(), DocumentDetailSkeleton(), DocumentOptionsSheet(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, EditDocumentContent(), EditDocumentSkeleton() (+9 more)

### Community 65 - "api/reports.ts"
Cohesion: 0.27
Nodes (9): ModerationDecisionInput, useModerationDecision(), useModerationForm(), applyModerationAction(), rejectReport(), ModerationDecisionFormOutput, ModerationDecisionFormValues, ModerationActionPayload (+1 more)

### Community 66 - "edit-document-content.tsx"
Cohesion: 0.10
Nodes (22): EditDocumentForm(), EditDocumentPanel(), EditProfileContent(), EditProfilePanel(), metadata, useAcademicTree(), AcademicSelection, AcademicSelectOption (+14 more)

### Community 67 - "mocks/users.ts"
Cohesion: 0.12
Nodes (14): mockAcademic, analyses, anglais, droitPrive, economie, genieLogiciel, getMockSessionUser(), informatique (+6 more)

### Community 69 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 72 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 73 - "lib/profile.ts"
Cohesion: 0.10
Nodes (28): BADGE_ICONS, ProfileBadges(), ProfileContent(), ProfileDetails(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileTabContent() (+20 more)

### Community 75 - "ue-documents-content.tsx"
Cohesion: 0.15
Nodes (12): UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, DocumentResults(), DocumentResultsSkeleton(), getPageItems() (+4 more)

### Community 76 - "moderation-content.tsx"
Cohesion: 0.17
Nodes (10): metadata, ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useOpenReportsCount(), useReports() (+2 more)

### Community 77 - "filiere-detail-content.tsx"
Cohesion: 0.11
Nodes (18): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps (+10 more)

### Community 78 - "button.tsx"
Cohesion: 0.07
Nodes (29): RegisterSuccess(), CharterContent(), COMMITMENTS, SANCTIONS, metadata, SUGGESTIONS, FavoritesContent(), FavoritesList() (+21 more)

### Community 79 - "RegisterScreen"
Cohesion: 0.18
Nodes (3): AuthModal(), RegisterScreen(), useAppShellInert()

### Community 80 - "academic-navigation.ts"
Cohesion: 0.19
Nodes (16): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+8 more)

### Community 81 - "entity-dialog.tsx"
Cohesion: 0.11
Nodes (24): EntityDialog(), dismiss(), SearchFilters(), FiliereFilters(), Modal(), requestClose(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS (+16 more)

### Community 82 - "profile-skeleton.tsx"
Cohesion: 0.19
Nodes (7): PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), PublicProfileRoute(), metadata, PublicProfilePageProps, metadata, ProfilePageProps

### Community 84 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 85 - "api.ts"
Cohesion: 0.06
Nodes (53): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), MockFiliere, MockNiveau, MockSemestre (+45 more)

### Community 88 - "lucide-react"
Cohesion: 0.16
Nodes (12): AdminHeaderSearch(), AdminNotifications(), Footer(), Header(), HeaderSearch(), PRESERVED_KEYS, SearchBar(), SearchBarProps (+4 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.12
Nodes (9): metadata, SKELETON_KEYS, metadata, metadata, metadata, metadata, AdminPageGuard(), AdminPlaceholder() (+1 more)

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.17
Nodes (7): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, useProfileDocumentBulkAction(), filterProfileDocuments(), normalizeProfileSearch()

### Community 92 - "auth-select.tsx"
Cohesion: 0.27
Nodes (9): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), AuthSelectOption, AuthSelectProps (+1 more)

### Community 93 - "document-card.tsx"
Cohesion: 0.09
Nodes (25): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ReportDetailView(), ProfileStats(), ProfileStatsProps, CardVariant, DocumentCardProps (+17 more)

### Community 95 - "react"
Cohesion: 0.14
Nodes (17): SearchFiltersProps, SheetOptions, UeTypeChips(), FilterButton(), FilterField(), FilterSheet(), ResetFiltersButton(), SearchInput() (+9 more)

### Community 96 - "auth-dialog.tsx"
Cohesion: 0.38
Nodes (5): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar()

### Community 97 - "document-detail.ts"
Cohesion: 0.17
Nodes (19): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), ReactionVariables, useDocumentReaction(), setDocumentReaction() (+11 more)

## Knowledge Gaps
- **479 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+474 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 633 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `moderation.ts`, `lib/reports.ts`, `admin-users-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `confirm-dialog.tsx`, `DocumentDetail`, `container.tsx`, `categories-content.tsx`, `admin-tree-content.tsx`, `skeleton.tsx`, `admin-shell.tsx`, `next`, `register-screen.tsx`, `cn`, `src/index.ts`, `use-new-document-flow.ts`, `format.ts`, `document-detail-page.tsx`, `edit-document-content.tsx`, `admin/moderation/[id]/page.tsx`, `lib/profile.ts`, `ue-documents-content.tsx`, `moderation-content.tsx`, `filiere-detail-content.tsx`, `button.tsx`, `RegisterScreen`, `academic-navigation.ts`, `entity-dialog.tsx`, `profile-skeleton.tsx`, `recherche/page.tsx`, `lucide-react`, `admin-page-guard.tsx`, `profile-document-grid.tsx`, `auth-select.tsx`, `auth-dialog.tsx`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `moderation.ts`, `lib/reports.ts`, `useSession`, `confirm-dialog.tsx`, `DocumentDetail`, `container.tsx`, `categories-content.tsx`, `admin-tree-content.tsx`, `skeleton.tsx`, `admin-shell.tsx`, `OnboardingFlow`, `register-screen.tsx`, `DocumentReportDialog`, `use-new-document-flow.ts`, `format.ts`, `edit-document-content.tsx`, `lib/profile.ts`, `ue-documents-content.tsx`, `filiere-detail-content.tsx`, `button.tsx`, `entity-dialog.tsx`, `lucide-react`, `auth-select.tsx`, `document-card.tsx`, `react`, `auth-dialog.tsx`, `document-detail.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `lib/reports.ts`, `admin-users-content.tsx`, `useSession`, `web/package.json`, `confirm-dialog.tsx`, `DocumentDetail`, `container.tsx`, `categories-content.tsx`, `user.ts`, `admin-tree-content.tsx`, `admin-shell.tsx`, `next`, `register-screen.tsx`, `cn`, `use-new-document-flow.ts`, `format.ts`, `document-detail-page.tsx`, `edit-document-content.tsx`, `lib/profile.ts`, `ue-documents-content.tsx`, `moderation-content.tsx`, `filiere-detail-content.tsx`, `button.tsx`, `admin-page-guard.tsx`, `profile-document-grid.tsx`, `auth-select.tsx`, `document-card.tsx`, `react`, `auth-dialog.tsx`, `document-detail.ts`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _479 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/admin-academic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10887096774193548 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13227513227513227 - nodes in this community are weakly interconnected._