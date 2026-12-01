# Graph Report - uldocs  (2026-12-01)

## Corpus Check
- 357 files · ~126,458 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1820 nodes · 5302 edges · 101 communities (85 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6c78eb03`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- apiFetch
- mocks/admin-academic.ts
- lib/reports.ts
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- forgot-password-screen.tsx
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- routes.ts
- lucide-react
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
- public-profile-content.tsx
- uldocs
- admin-tree-mobile.tsx
- Product Brief : UL Docs
- next-path.ts
- scripts
- button.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- admin-tree-content.tsx
- web/AGENTS.md
- document-detail.ts
- api.ts
- Backlog MVP — ce qu'il reste à faire
- login-form.tsx
- src/index.ts
- mocks/users.ts
- admin-shell.tsx
- mocks/admin.ts
- moderation.ts
- admin-dashboard.tsx
- skeleton.tsx
- use-new-document-flow.ts
- admin-evolution-chart.tsx
- cn
- filiere-detail-content.tsx
- edit-profile-content.tsx
- PdfViewer
- favoris/page.tsx
- academic-content.test.ts
- admin-recent-activity.tsx
- edit-document-content.tsx
- admin/moderation/[id]/page.tsx
- lib/profile.ts
- report-detail-content.tsx
- ue-documents-content.tsx
- moderation-content.tsx
- useAcademicTree
- format.ts
- RegisterScreen
- academic-navigation.ts
- lib/admin-academic.ts
- react
- auth-schemas.ts
- recherche/page.tsx
- mocks/academic.ts
- charte-de-contribution/page.tsx
- app/layout.tsx
- useSession
- next
- profil/page.tsx
- ProfileDocumentGrid
- AuthSelect
- document-card.tsx
- filiere-filters.tsx
- search-filters.tsx
- OnboardingFlow
- [id]/modifier/page.tsx
- server.ts
- ProfileSettings
- use-admin-academic-tree.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 123 edges
2. `react` - 95 edges
3. `lucide-react` - 83 edges
4. `mockRequest()` - 68 edges
5. `routes` - 64 edges
6. `apiFetch()` - 47 edges
7. `next` - 46 edges
8. `ApiError` - 44 edges
9. `useSession()` - 42 edges
10. `@tanstack/react-query` - 36 edges

## Surprising Connections (you probably didn't know these)
- `SimilarDocumentCard()` --calls--> `formatRating()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/similar-documents.tsx → apps/web/lib/format.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts
- `TabLink()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/profil/components/profile-tabs.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (101 total, 7 thin omitted)

### Community 0 - "apiFetch"
Cohesion: 0.10
Nodes (30): AdminTreeContent(), getExpandableKeys(), useAcademicMutation(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre(), useCreateAdminUe() (+22 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.16
Nodes (46): assertCodeAvailable(), assertFaculteNameAvailable(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte(), countUsersByFiliere(), countUsersByNiveau() (+38 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.16
Nodes (18): ModerationFilters(), ModerationFiltersProps, MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema (+10 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (29): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+21 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.08
Nodes (41): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+33 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "forgot-password-screen.tsx"
Cohesion: 0.31
Nodes (3): ForgotPasswordScreen(), useForgotPassword(), forgotPassword()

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

### Community 14 - "routes.ts"
Cohesion: 0.10
Nodes (24): AdminAccess(), AdminHeaderSearch(), AdminNotifications(), AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar() (+16 more)

### Community 15 - "lucide-react"
Cohesion: 0.12
Nodes (22): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant (+14 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.18
Nodes (29): request(), ApiError, getUeContext(), updateMockAdminUser(), createMockDocument(), updateMockDocument(), delay(), mockRequest() (+21 more)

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
Cohesion: 0.14
Nodes (15): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), metadata, CategorySection() (+7 more)

### Community 24 - "categories-content.tsx"
Cohesion: 0.18
Nodes (10): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+2 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.13
Nodes (31): getMockDocument(), MOCK_DOCUMENTS, resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at() (+23 more)

### Community 28 - "public-profile-content.tsx"
Cohesion: 0.12
Nodes (16): DocumentsQuery, ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), PublicProfileContent(), PublicProfileView() (+8 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "admin-tree-mobile.tsx"
Cohesion: 0.12
Nodes (20): AdminTreeMobile(), navigate(), selectItem(), CATEGORY_LABELS, getItems(), idFromParams(), MobileItem, NODE_LABELS (+12 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "next-path.ts"
Cohesion: 0.22
Nodes (5): LoginForm(), LoginScreen(), useNextPath(), AUTH_PATHS, getSafeNextPath()

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "button.tsx"
Cohesion: 0.11
Nodes (15): EmptyResults(), SUGGESTIONS, FavoritesContent(), FavoritesList(), SKELETON_KEYS, DocumentCard(), DocumentCardSkeleton(), Button() (+7 more)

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

### Community 40 - "admin-tree-content.tsx"
Cohesion: 0.16
Nodes (18): CATEGORY_LABELS, EntityDialog(), findNode(), flattenTree(), getKindLabel(), KIND_LABELS, NodeActions(), nodeDocumentCount() (+10 more)

### Community 42 - "document-detail.ts"
Cohesion: 0.17
Nodes (17): DocumentReaction(), vote(), ReactionVariant, VOTES, useDocumentReaction(), applyReaction(), BreadcrumbItem, buildDocumentBreadcrumb() (+9 more)

### Community 43 - "api.ts"
Cohesion: 0.14
Nodes (26): useUpdateAdminFiliere(), createAdminFaculte(), createAdminFiliere(), updateAdminFiliere(), AdminAcademicCounts, AdminFaculteCreatePayload, AdminFaculteTree, AdminFaculteUpdatePayload (+18 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "login-form.tsx"
Cohesion: 0.32
Nodes (8): AuthLink(), FloatingInput, FloatingInputProps, PasswordInput, PasswordInputProps, AuthMode, RegisterStage, react-hook-form

### Community 49 - "src/index.ts"
Cohesion: 0.05
Nodes (73): DocumentDetailPage(), EditProfileForm(), UpdateAdminUserVariables, useDeleteDocument(), ReactionVariables, useDocument(), DocumentsCache, FavoriteVariables (+65 more)

### Community 50 - "mocks/users.ts"
Cohesion: 0.12
Nodes (14): analyses, anglais, CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser(), informatique (+6 more)

### Community 51 - "admin-shell.tsx"
Cohesion: 0.24
Nodes (7): AdminHeader(), AdminShell(), AdminSidebar(), instant, ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (27): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+19 more)

### Community 58 - "moderation.ts"
Cohesion: 0.20
Nodes (11): ModerationReportCard(), ReportStatus(), STATUS_TONES, FILTER_KEYS, useReportsSearch(), moderationReportHref(), ModerationSearchState, parseModerationSearchState() (+3 more)

### Community 60 - "admin-dashboard.tsx"
Cohesion: 0.31
Nodes (9): AdminDashboard(), AdminDashboardSkeleton(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, useAdminStats(), formatNumber() (+1 more)

### Community 61 - "skeleton.tsx"
Cohesion: 0.12
Nodes (12): AdminUsersSkeleton(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, SIMILAR_SKELETON_KEYS, SimilarDocumentCard() (+4 more)

### Community 62 - "use-new-document-flow.ts"
Cohesion: 0.06
Nodes (47): UploadStep(), getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDefaultValues(), mergeCreated(), useNewDocumentFlow() (+39 more)

### Community 63 - "admin-evolution-chart.tsx"
Cohesion: 0.20
Nodes (18): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+10 more)

### Community 64 - "cn"
Cohesion: 0.08
Nodes (30): Step, STEP_CONTENT, STEPS, PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PdfToolbar() (+22 more)

### Community 65 - "filiere-detail-content.tsx"
Cohesion: 0.21
Nodes (9): FiliereDetailContent(), FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps, metadata, AcademicNotFound(), ErrorPanel(), getFiliereDescription() (+1 more)

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.21
Nodes (7): EditProfileContent(), EditProfilePanel(), metadata, resolveAcademicSelection(), formatProfileAcademic(), EditProfileFormValues, editProfileSchema

### Community 67 - "PdfViewer"
Cohesion: 0.24
Nodes (6): PageStepper(), commit(), PagePicker(), commit(), PdfViewer(), clampPage()

### Community 69 - "academic-content.test.ts"
Cohesion: 0.36
Nodes (7): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getUeDescription(), UE_DESCRIPTIONS, filieres, ues

### Community 70 - "admin-recent-activity.tsx"
Cohesion: 0.27
Nodes (9): AdminRecentActivity(), useAdminAudit(), AUDIT_ACTION_ICONS, AUDIT_ACTION_LABELS, AUDIT_TARGET_LABELS, getAuditTargetHref(), AuditEntry, AuditAction (+1 more)

### Community 71 - "edit-document-content.tsx"
Cohesion: 0.17
Nodes (14): EditDocumentForm(), EditDocumentPanel(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions(), ProfileAcademicInfo, resolveAcademicSelectionByUe() (+6 more)

### Community 72 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 73 - "lib/profile.ts"
Cohesion: 0.19
Nodes (13): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileTabs(), TabLink(), useProfileSummary(), PROFILE_BADGES, PROFILE_MOCK (+5 more)

### Community 74 - "report-detail-content.tsx"
Cohesion: 0.29
Nodes (10): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail(), ReportDetailError(), useModerationForm(), useReport(), ModerationContext, moderationDashboardHref() (+2 more)

### Community 75 - "ue-documents-content.tsx"
Cohesion: 0.23
Nodes (7): UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, DocumentResults(), DocumentResultsSkeleton()

### Community 76 - "moderation-content.tsx"
Cohesion: 0.18
Nodes (9): metadata, ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useOpenReportsCount(), useReports() (+1 more)

### Community 77 - "useAcademicTree"
Cohesion: 0.17
Nodes (12): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, AcademicPageHeader(), AcademicPageHeaderSkeleton(), Breadcrumb() (+4 more)

### Community 78 - "format.ts"
Cohesion: 0.22
Nodes (12): DocumentTop(), ReportDetailView(), ProfileStats(), ProfileStatsProps, SearchListContent(), UploadedDocumentCard(), formatCount(), formatDate() (+4 more)

### Community 79 - "RegisterScreen"
Cohesion: 0.24
Nodes (3): AuthModal(), RegisterScreen(), useAppShellInert()

### Community 80 - "academic-navigation.ts"
Cohesion: 0.19
Nodes (15): useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findUe(), listFiliereSemestres(), listFiliereUes() (+7 more)

### Community 81 - "lib/admin-academic.ts"
Cohesion: 0.22
Nodes (8): AdminAcademicEntityKind, AdminAcademicEntityValues, entityFields, getAdminAcademicEntitySchema(), optionalCodeSchema, requiredCodeSchema, validStructure, NIVEAUX_SCOLARITE

### Community 82 - "react"
Cohesion: 0.10
Nodes (20): PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, INITIAL_NOTIFICATIONS, ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps, TONE_STYLES (+12 more)

### Community 83 - "auth-schemas.ts"
Cohesion: 0.27
Nodes (8): emailSchema, ForgotPasswordFormValues, forgotPasswordSchema, LoginFormValues, loginSchema, passwordSchema, RegisterFormValues, registerSchema

### Community 84 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 85 - "mocks/academic.ts"
Cohesion: 0.07
Nodes (31): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+23 more)

### Community 87 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 88 - "useSession"
Cohesion: 0.08
Nodes (31): AdminAccountMenu(), AdminMobileMenu(), DocumentReportDialog(), getFocusableElements(), handleKeyDown(), EditDocumentContent(), NewDocumentFlow(), NewDocumentForm() (+23 more)

### Community 89 - "next"
Cohesion: 0.10
Nodes (12): metadata, SKELETON_KEYS, metadata, metadata, metadata, metadata, AdminPageGuard(), AdminPlaceholder() (+4 more)

### Community 90 - "profil/page.tsx"
Cohesion: 0.32
Nodes (5): ProfileContent(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 91 - "ProfileDocumentGrid"
Cohesion: 0.25
Nodes (4): ProfileDocumentGrid(), useProfileDocumentBulkAction(), filterProfileDocuments(), normalizeProfileSearch()

### Community 92 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 93 - "document-card.tsx"
Cohesion: 0.16
Nodes (13): CardVariant, DocumentCardProps, DownloadsMeta(), GridContent(), RatingMeta(), DocumentStatusBadge(), STATUS_STYLES, FormatBadge() (+5 more)

### Community 94 - "filiere-filters.tsx"
Cohesion: 0.52
Nodes (5): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre(), NIVEAU_LABELS

### Community 95 - "search-filters.tsx"
Cohesion: 0.13
Nodes (15): SearchFiltersProps, SheetOptions, TypeFilterRow(), TypeChip(), UeTypeChips(), FilterButton(), FilterField(), FilterSheet() (+7 more)

### Community 96 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

## Knowledge Gaps
- **479 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+474 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 631 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin-users-content.tsx`, `forgot-password-screen.tsx`, `use-documents-search.ts`, `web/package.json`, `routes.ts`, `lucide-react`, `container.tsx`, `categories-content.tsx`, `public-profile-content.tsx`, `admin-tree-mobile.tsx`, `next-path.ts`, `button.tsx`, `admin-tree-content.tsx`, `login-form.tsx`, `src/index.ts`, `admin-shell.tsx`, `moderation.ts`, `admin-dashboard.tsx`, `skeleton.tsx`, `use-new-document-flow.ts`, `admin-evolution-chart.tsx`, `cn`, `filiere-detail-content.tsx`, `edit-document-content.tsx`, `admin/moderation/[id]/page.tsx`, `ue-documents-content.tsx`, `moderation-content.tsx`, `useAcademicTree`, `RegisterScreen`, `academic-navigation.ts`, `recherche/page.tsx`, `app/layout.tsx`, `useSession`, `next`, `profil/page.tsx`, `search-filters.tsx`, `[id]/modifier/page.tsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `admin-users-content.tsx`, `web/package.json`, `routes.ts`, `container.tsx`, `categories-content.tsx`, `public-profile-content.tsx`, `admin-tree-mobile.tsx`, `button.tsx`, `admin-tree-content.tsx`, `document-detail.ts`, `login-form.tsx`, `admin-shell.tsx`, `admin-dashboard.tsx`, `skeleton.tsx`, `use-new-document-flow.ts`, `cn`, `filiere-detail-content.tsx`, `edit-profile-content.tsx`, `admin-recent-activity.tsx`, `edit-document-content.tsx`, `lib/profile.ts`, `moderation-content.tsx`, `useAcademicTree`, `format.ts`, `react`, `useSession`, `next`, `document-card.tsx`, `search-filters.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `use-documents-search.ts`, `web/package.json`, `routes.ts`, `container.tsx`, `categories-content.tsx`, `public-profile-content.tsx`, `admin-tree-mobile.tsx`, `next-path.ts`, `document-detail.ts`, `login-form.tsx`, `admin-shell.tsx`, `moderation.ts`, `cn`, `filiere-detail-content.tsx`, `edit-profile-content.tsx`, `favoris/page.tsx`, `admin-recent-activity.tsx`, `admin/moderation/[id]/page.tsx`, `lib/profile.ts`, `ue-documents-content.tsx`, `moderation-content.tsx`, `useAcademicTree`, `academic-navigation.ts`, `react`, `recherche/page.tsx`, `charte-de-contribution/page.tsx`, `app/layout.tsx`, `useSession`, `profil/page.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _479 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `apiFetch` be split into smaller, more focused modules?**
  _Cohesion score 0.09747899159663866 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10037878787878787 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08127721335268505 - nodes in this community are weakly interconnected._