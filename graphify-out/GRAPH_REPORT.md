# Graph Report - uldocs  (2026-11-30)

## Corpus Check
- 346 files · ~124,535 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1657 nodes · 4682 edges · 100 communities (87 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7e62f071`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- search-filters.tsx
- academic-navigation.ts
- lib/reports.ts
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- admin-header.tsx
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- moderation-content.tsx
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
- report-detail-content.tsx
- admin-shell.tsx
- uldocs
- mocks/users.ts
- Product Brief : UL Docs
- admin-recent-activity.tsx
- scripts
- cn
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
- register-screen.tsx
- formatDate
- src/index.ts
- ue-documents-content.tsx
- mocks/admin.ts
- moderation.ts
- mocks/reports.ts
- document-detail-page.tsx
- lib/document-upload.ts
- admin-evolution-chart.tsx
- onboarding-flow.tsx
- useSession
- routes.ts
- pdf-viewer.tsx
- format.ts
- academic-content.test.ts
- admin/moderation/[id]/page.tsx
- edit-document-content.tsx
- useNewDocumentFlow
- lib/profile.ts
- profile-skeleton.tsx
- button.tsx
- admin/moderation/page.tsx
- pdf-toolbar.tsx
- skeleton.tsx
- similar-documents.tsx
- filiere-detail-content.tsx
- user.ts
- profile-document-grid.tsx
- admin-page-guard.tsx
- new-document-flow.tsx
- api.ts
- document-preview.tsx
- PdfViewer
- header.tsx
- next
- use-new-document-flow.ts
- recherche/page.tsx
- filiere-filters.tsx
- document-card.tsx
- favorites-content.tsx
- react
- app/layout.tsx
- document-upload-schema.ts
- OnboardingFlow
- document-card-action.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 119 edges
2. `react` - 92 edges
3. `lucide-react` - 82 edges
4. `routes` - 64 edges
5. `mockRequest()` - 51 edges
6. `next` - 45 edges
7. `useSession()` - 42 edges
8. `ApiError` - 39 edges
9. `@tanstack/react-query` - 34 edges
10. `Container()` - 32 edges

## Surprising Connections (you probably didn't know these)
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (100 total, 4 thin omitted)

### Community 0 - "search-filters.tsx"
Cohesion: 0.14
Nodes (14): SearchFiltersProps, SheetOptions, TypeFilterRow(), TypeChip(), UeTypeChips(), FilterButton(), FilterField(), ResetFiltersButton() (+6 more)

### Community 1 - "academic-navigation.ts"
Cohesion: 0.19
Nodes (16): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+8 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.20
Nodes (14): MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema, ReportDocumentFormOutput, ReportDocumentFormValues (+6 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (30): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+22 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.13
Nodes (22): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+14 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "admin-header.tsx"
Cohesion: 0.36
Nodes (5): AdminHeaderSearch(), HeaderSearch(), PRESERVED_KEYS, SearchBar(), SearchBarProps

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

### Community 14 - "moderation-content.tsx"
Cohesion: 0.19
Nodes (9): ModerationDashboard(), ModerationFilters(), ModerationFiltersProps, FILTER_KEYS, useReportsSearch(), useReports(), MODERATION_PAGE_SIZE, MOTIF_SIGNALEMENT_OPTIONS (+1 more)

### Community 15 - "lucide-react"
Cohesion: 0.23
Nodes (11): DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentShareButton(), ShareVariant, DownloadButton(), FavoriteButton(), useDownloadAction() (+3 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.17
Nodes (30): request(), ApiError, getUeContext(), updateMockAdminUser(), createMockDocument(), recordMockDownload(), updateMockDocument(), delay() (+22 more)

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
Nodes (17): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), EmptyResults(), metadata (+9 more)

### Community 24 - "categories-content.tsx"
Cohesion: 0.18
Nodes (10): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+2 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "report-detail-content.tsx"
Cohesion: 0.26
Nodes (11): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail(), ReportDetailError(), useModerationForm(), useReport(), getReport(), moderationDashboardHref() (+3 more)

### Community 28 - "admin-shell.tsx"
Cohesion: 0.24
Nodes (7): AdminHeader(), AdminShell(), AdminSidebar(), instant, ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "mocks/users.ts"
Cohesion: 0.12
Nodes (15): analyses, anglais, CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser(), informatique (+7 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "admin-recent-activity.tsx"
Cohesion: 0.36
Nodes (7): AdminRecentActivity(), useAdminAudit(), AUDIT_ACTION_ICONS, AUDIT_ACTION_LABELS, AUDIT_TARGET_LABELS, getAuditTargetHref(), AuditTargetType

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "cn"
Cohesion: 0.33
Nodes (7): DocumentActionBar(), Breadcrumb(), BreadcrumbItem, Accordion(), Carousel(), ReadMoreText(), cn()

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
Cohesion: 0.17
Nodes (18): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), useDocumentReaction(), applyReaction(), BreadcrumbItem (+10 more)

### Community 43 - "mocks/academic.ts"
Cohesion: 0.10
Nodes (21): AcademicBuild, buildAcademicData(), built, contextsByUeName, createSemestres(), mockAcademic, MockFiliere, MockNiveau (+13 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.05
Nodes (40): AdminAccess(), AuthLink(), AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), RegisterForm(), EMPTY_DRAFT (+32 more)

### Community 49 - "formatDate"
Cohesion: 0.20
Nodes (9): ReportDetailView(), ProfileStats(), ProfileStatsProps, DownloadsMeta(), SearchListContent(), formatCount(), formatDate(), formatRelativeTime() (+1 more)

### Community 50 - "src/index.ts"
Cohesion: 0.05
Nodes (78): AdminNotifications(), ProfileDetails(), PublicProfileContent(), PublicProfileView(), UpdateAdminUserVariables, ReactionVariables, DownloadVariables, saveFile() (+70 more)

### Community 51 - "ue-documents-content.tsx"
Cohesion: 0.19
Nodes (10): UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, DocumentResults(), DocumentResultsSkeleton(), useAcademicTree() (+2 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.09
Nodes (31): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+23 more)

### Community 58 - "moderation.ts"
Cohesion: 0.18
Nodes (13): ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationContext, moderationReportHref(), ModerationSearchState, parseModerationSearchState(), MOTIF_SIGNALEMENT_LABELS (+5 more)

### Community 60 - "mocks/reports.ts"
Cohesion: 0.15
Nodes (26): getMockDocument(), resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed() (+18 more)

### Community 61 - "document-detail-page.tsx"
Cohesion: 0.18
Nodes (11): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentMobileBar(), DocumentPageProps, useDeleteDocument(), copyWithTextarea(), useShareDocument() (+3 more)

### Community 62 - "lib/document-upload.ts"
Cohesion: 0.16
Nodes (19): UploadStep(), handleFilesAdd(), addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, fileSizeInKiloOctets(), getDocumentFormat() (+11 more)

### Community 63 - "admin-evolution-chart.tsx"
Cohesion: 0.19
Nodes (19): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+11 more)

### Community 64 - "onboarding-flow.tsx"
Cohesion: 0.13
Nodes (18): Step, STEP_CONTENT, STEPS, ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), AuthSelect() (+10 more)

### Community 65 - "useSession"
Cohesion: 0.29
Nodes (12): AdminAccountMenu(), AdminMobileMenu(), MyDocumentsPage(), DesktopAccountMenu(), MobileMenu(), UserAvatar(), useLogout(), useSession() (+4 more)

### Community 66 - "routes.ts"
Cohesion: 0.13
Nodes (10): AuthMobileTopBar(), EditProfileContent(), metadata, Footer(), ProfileLocked(), FOOTER_LINKS, MOBILE_NAV_LINKS, EditProfileFormValues (+2 more)

### Community 67 - "pdf-viewer.tsx"
Cohesion: 0.13
Nodes (12): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PAGE_WIDTH_CLASS, pageElementId(), PdfPage(), PdfPageSkeleton() (+4 more)

### Community 68 - "format.ts"
Cohesion: 0.36
Nodes (8): AdminDashboard(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, useAdminStats(), formatNumber(), formatSignedNumber()

### Community 69 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 70 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 71 - "edit-document-content.tsx"
Cohesion: 0.12
Nodes (19): EditDocumentContent(), EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps, useDocument(), AcademicSelection, AcademicSelectOption (+11 more)

### Community 72 - "useNewDocumentFlow"
Cohesion: 0.11
Nodes (14): NewDocumentForm(), EditProfilePanel(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue() (+6 more)

### Community 73 - "lib/profile.ts"
Cohesion: 0.11
Nodes (19): BADGE_ICONS, ProfileBadges(), ProfileContent(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileTabContent(), ProfileTabs() (+11 more)

### Community 74 - "profile-skeleton.tsx"
Cohesion: 0.19
Nodes (7): PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), PublicProfileRoute(), metadata, PublicProfilePageProps, metadata, ProfilePageProps

### Community 75 - "button.tsx"
Cohesion: 0.20
Nodes (9): SUGGESTIONS, Button(), ButtonLinkProps, ButtonProps, ButtonSize, ButtonStylesOptions, ButtonVariant, SIZES (+1 more)

### Community 76 - "admin/moderation/page.tsx"
Cohesion: 0.27
Nodes (5): metadata, ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata

### Community 77 - "pdf-toolbar.tsx"
Cohesion: 0.36
Nodes (6): PageStepper(), commit(), PdfToolbar(), PagePicker(), commit(), clampPage()

### Community 78 - "skeleton.tsx"
Cohesion: 0.47
Nodes (3): AdminDashboardSkeleton(), AdminUsersSkeleton(), Skeleton()

### Community 79 - "similar-documents.tsx"
Cohesion: 0.40
Nodes (5): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), RatingMeta(), formatRating()

### Community 80 - "filiere-detail-content.tsx"
Cohesion: 0.12
Nodes (17): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps (+9 more)

### Community 81 - "user.ts"
Cohesion: 0.27
Nodes (12): AdminSearchResults(), useAdminDocuments(), useAdminUsers(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS, STATUT_UTILISATEUR_OPTIONS (+4 more)

### Community 82 - "profile-document-grid.tsx"
Cohesion: 0.10
Nodes (13): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), getPageItems(), PageItem, SearchPagination() (+5 more)

### Community 83 - "admin-page-guard.tsx"
Cohesion: 0.27
Nodes (4): metadata, metadata, AdminPageGuard(), AdminShellSkeleton()

### Community 85 - "api.ts"
Cohesion: 0.12
Nodes (24): ApiResponse, DocumentCreatePayload, DocumentReactionPayload, PaginatedResponse, SignalementDocumentSummary, Document, Enseignant, Faculte (+16 more)

### Community 86 - "document-preview.tsx"
Cohesion: 0.40
Nodes (3): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS

### Community 88 - "header.tsx"
Cohesion: 0.15
Nodes (11): CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+3 more)

### Community 89 - "next"
Cohesion: 0.20
Nodes (6): metadata, metadata, metadata, AdminPlaceholder(), nextConfig, next

### Community 90 - "use-new-document-flow.ts"
Cohesion: 0.27
Nodes (12): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+4 more)

### Community 91 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 92 - "filiere-filters.tsx"
Cohesion: 0.52
Nodes (5): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre(), NIVEAU_LABELS

### Community 93 - "document-card.tsx"
Cohesion: 0.15
Nodes (14): SKELETON_KEYS, CardVariant, DocumentCard(), DocumentCardProps, DocumentCardSkeleton(), GridContent(), DocumentStatusBadge(), STATUS_STYLES (+6 more)

### Community 94 - "favorites-content.tsx"
Cohesion: 0.29
Nodes (3): FavoritesContent(), FavoritesList(), metadata

### Community 95 - "react"
Cohesion: 0.13
Nodes (18): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, DocumentOptionsSheet(), DocumentReportDialog(), getFocusableElements(), handleKeyDown() (+10 more)

### Community 96 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 97 - "document-upload-schema.ts"
Cohesion: 0.29
Nodes (5): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT, zod

### Community 100 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 101 - "document-card-action.tsx"
Cohesion: 0.29
Nodes (3): DocumentCardAction(), DocumentOwnerMenu(), isDocumentOwner()

## Knowledge Gaps
- **464 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+459 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 607 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `search-filters.tsx`, `academic-navigation.ts`, `admin-users-content.tsx`, `admin-header.tsx`, `use-documents-search.ts`, `web/package.json`, `moderation-content.tsx`, `lucide-react`, `container.tsx`, `categories-content.tsx`, `admin-shell.tsx`, `cn`, `register-screen.tsx`, `src/index.ts`, `ue-documents-content.tsx`, `document-detail-page.tsx`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `onboarding-flow.tsx`, `useSession`, `routes.ts`, `pdf-viewer.tsx`, `format.ts`, `admin/moderation/[id]/page.tsx`, `edit-document-content.tsx`, `profile-skeleton.tsx`, `button.tsx`, `admin/moderation/page.tsx`, `pdf-toolbar.tsx`, `filiere-detail-content.tsx`, `profile-document-grid.tsx`, `admin-page-guard.tsx`, `new-document-flow.tsx`, `header.tsx`, `next`, `use-new-document-flow.ts`, `recherche/page.tsx`, `app/layout.tsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `academic-navigation.ts`, `admin-header.tsx`, `use-documents-search.ts`, `web/package.json`, `moderation-content.tsx`, `container.tsx`, `categories-content.tsx`, `admin-shell.tsx`, `admin-recent-activity.tsx`, `cn`, `document-detail.ts`, `register-screen.tsx`, `ue-documents-content.tsx`, `moderation.ts`, `routes.ts`, `admin/moderation/[id]/page.tsx`, `lib/profile.ts`, `profile-skeleton.tsx`, `admin/moderation/page.tsx`, `filiere-detail-content.tsx`, `profile-document-grid.tsx`, `admin-page-guard.tsx`, `new-document-flow.tsx`, `header.tsx`, `recherche/page.tsx`, `favorites-content.tsx`, `app/layout.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `search-filters.tsx`, `admin-users-content.tsx`, `admin-header.tsx`, `web/package.json`, `moderation-content.tsx`, `container.tsx`, `categories-content.tsx`, `admin-shell.tsx`, `admin-recent-activity.tsx`, `cn`, `document-detail.ts`, `register-screen.tsx`, `src/index.ts`, `document-detail-page.tsx`, `lib/document-upload.ts`, `onboarding-flow.tsx`, `useSession`, `routes.ts`, `pdf-viewer.tsx`, `format.ts`, `edit-document-content.tsx`, `lib/profile.ts`, `button.tsx`, `pdf-toolbar.tsx`, `similar-documents.tsx`, `filiere-detail-content.tsx`, `user.ts`, `profile-document-grid.tsx`, `header.tsx`, `next`, `document-card.tsx`, `favorites-content.tsx`, `react`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _464 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `search-filters.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10160427807486631 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13227513227513227 - nodes in this community are weakly interconnected._