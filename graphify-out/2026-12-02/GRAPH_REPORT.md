# Graph Report - uldocs  (2026-12-01)

## Corpus Check
- 368 files · ~122,862 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1852 nodes · 5507 edges · 94 communities (82 shown, 3 thin omitted)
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
- document-options-sheet.tsx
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
- mocks/academic.ts
- scripts
- format.ts
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- admin-mobile-menu.tsx
- web/AGENTS.md
- forgot-password-screen.tsx
- register-screen.tsx
- Backlog MVP — ce qu'il reste à faire
- react
- admin-tree-mobile.tsx
- cn
- admin-dashboard.tsx
- mocks/admin.ts
- footer.tsx
- PdfViewer
- src/index.ts
- use-new-document-flow.ts
- admin-evolution-chart.tsx
- edit-document-content.tsx
- auth-schemas.ts
- edit-profile-content.tsx
- mocks/users.ts
- admin-recent-activity.tsx
- academic-content.test.ts
- login-screen.tsx
- categories/[id]/page.tsx
- report-detail-content.tsx
- lib/profile.ts
- app/layout.tsx
- documents-content.tsx
- moderation-content.tsx
- ue-documents-content.tsx
- routes.ts
- RegisterScreen
- academic-navigation.ts
- entity-dialog.tsx
- public-profile-content.tsx
- filieres/[id]/page.tsx
- skeleton.tsx
- api.ts
- admin-header.tsx
- next
- profile-document-grid.tsx
- auth-select.tsx
- document-card.tsx
- lucide-react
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
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts
- `ReportDetailError()` --calls--> `moderationDashboardHref()`  [EXTRACTED]
  apps/web/app/(main)/moderation/[id]/components/report-detail-content.tsx → apps/web/lib/moderation.ts
- `TabLink()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/profil/components/profile-tabs.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (94 total, 3 thin omitted)

### Community 0 - "moderation.ts"
Cohesion: 0.31
Nodes (8): FILTER_KEYS, useReportsSearch(), moderationDashboardHref(), moderationReportHref(), ModerationSearchState, parseModerationSearchState(), readMotifSignalement(), readStatutSignalement()

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.14
Nodes (23): ModerationFilters(), ModerationFiltersProps, ModerationDecisionForm(), ReportDecisionSummary(), useModerationForm(), ModerationContext, getModerationReasonFieldCopy(), MODERATION_DECISION_LABELS (+15 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (30): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+22 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.14
Nodes (19): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+11 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "useSession"
Cohesion: 0.17
Nodes (18): AdminAccountMenu(), UeDocumentsEmpty(), MyDocumentsPage(), ProfileSettingsPage(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps (+10 more)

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
Cohesion: 0.22
Nodes (10): DocumentOptionsSheet(), ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps, TONE_STYLES, buttonStyles(), Modal() (+2 more)

### Community 15 - "document-options-sheet.tsx"
Cohesion: 0.15
Nodes (10): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentShareButton(), ShareVariant, DocumentOwnerMenu(), DocumentOwnerMenuProps (+2 more)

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
Nodes (16): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), CategorySection(), FEATURED_FACULTY_CODES, DocumentSection() (+8 more)

### Community 24 - "categories-content.tsx"
Cohesion: 0.22
Nodes (7): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, SearchSelectOption, CATEGORIES_FACULTE

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.14
Nodes (29): getMockDocument(), resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed() (+21 more)

### Community 28 - "user.ts"
Cohesion: 0.22
Nodes (14): AdminSearchResults(), useAdminDocuments(), useAdminUsers(), CATEGORIE_CONTRIBUTION_LABELS, CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS (+6 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "admin-tree-content.tsx"
Cohesion: 0.06
Nodes (78): AdminSearchResults(), AdminTreeContent(), SKELETON_KEYS, AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), AdminTreeToolbar(), useAcademicMutation() (+70 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.09
Nodes (26): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), MockFiliere, MockNiveau, MockSemestre (+18 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "format.ts"
Cohesion: 0.14
Nodes (18): DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ModerationReportCard(), ReportDetailView(), ProfileStats(), ProfileStatsProps (+10 more)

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

### Community 40 - "admin-mobile-menu.tsx"
Cohesion: 0.23
Nodes (8): AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 42 - "forgot-password-screen.tsx"
Cohesion: 0.16
Nodes (10): ForgotPasswordScreen(), NewDocumentFlow(), metadata, toggle(), useForgotPassword(), useNextPath(), forgotPassword(), AUTH_PATHS (+2 more)

### Community 43 - "register-screen.tsx"
Cohesion: 0.16
Nodes (15): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, OnboardingFlow(), handleContinue(), handleFinish(), Step (+7 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "react"
Cohesion: 0.18
Nodes (13): AuthLink(), RegisterForm(), INITIAL_NOTIFICATIONS, ProfileSettings(), FloatingInput, FloatingInputProps, LoadingDots(), PasswordInput (+5 more)

### Community 49 - "admin-tree-mobile.tsx"
Cohesion: 0.28
Nodes (10): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), CHECKBOX_CENTER_LEFT, EMPTY_PADDING, ROW_PADDING, NODE_KIND_ADD_LABELS, AcademicNode (+2 more)

### Community 50 - "cn"
Cohesion: 0.09
Nodes (27): AdminFloatingControls(), PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PdfToolbar(), PAGE_WIDTH_CLASS, pageElementId() (+19 more)

### Community 51 - "admin-dashboard.tsx"
Cohesion: 0.36
Nodes (8): AdminDashboard(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, useAdminStats(), formatNumber(), formatSignedNumber()

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (26): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+18 more)

### Community 58 - "footer.tsx"
Cohesion: 0.24
Nodes (4): Footer(), Header(), FOOTER_LINKS, MOBILE_NAV_LINKS

### Community 60 - "PdfViewer"
Cohesion: 0.24
Nodes (6): PageStepper(), commit(), PagePicker(), commit(), PdfViewer(), clampPage()

### Community 61 - "src/index.ts"
Cohesion: 0.05
Nodes (74): EditProfileForm(), UpdateAdminUserVariables, useAdminUserUpdate(), ReactionVariables, DownloadVariables, saveFile(), useDownloadDocument(), DocumentsCache (+66 more)

### Community 62 - "use-new-document-flow.ts"
Cohesion: 0.05
Nodes (52): ClassificationStep(), ConfirmCancelDialog(), NewDocumentForm(), SuccessStep(), UploadStep(), getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata (+44 more)

### Community 63 - "admin-evolution-chart.tsx"
Cohesion: 0.19
Nodes (19): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+11 more)

### Community 64 - "edit-document-content.tsx"
Cohesion: 0.06
Nodes (37): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentMobileBar(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentReportDialog() (+29 more)

### Community 65 - "auth-schemas.ts"
Cohesion: 0.27
Nodes (8): emailSchema, ForgotPasswordFormValues, forgotPasswordSchema, LoginFormValues, loginSchema, passwordSchema, RegisterFormValues, registerSchema

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.18
Nodes (8): EditProfileContent(), EditProfilePanel(), metadata, ProfileLocked(), resolveAcademicSelection(), buildPublicProfileBadges(), EditProfileFormValues, editProfileSchema

### Community 67 - "mocks/users.ts"
Cohesion: 0.11
Nodes (16): mockAcademic, analyses, anglais, CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser() (+8 more)

### Community 68 - "admin-recent-activity.tsx"
Cohesion: 0.36
Nodes (7): AdminRecentActivity(), useAdminAudit(), AUDIT_ACTION_ICONS, AUDIT_ACTION_LABELS, AUDIT_TARGET_LABELS, getAuditTargetHref(), AuditEntry

### Community 69 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 71 - "categories/[id]/page.tsx"
Cohesion: 0.29
Nodes (4): CategoryDetailContent(), CategoryDetailSkeleton(), CategoryPageProps, metadata

### Community 72 - "report-detail-content.tsx"
Cohesion: 0.14
Nodes (12): AdminModerationReportPageProps, metadata, ReportStatus(), STATUS_TONES, ReportDetail(), ReportDetailContent(), ReportDetailError(), ReportDetailSkeleton() (+4 more)

### Community 73 - "lib/profile.ts"
Cohesion: 0.16
Nodes (16): BADGE_ICONS, ProfileBadges(), ProfileContent(), ProfileDetails(), ProfileTabContent(), ProfileTabs(), TabLink(), useProfileSummary() (+8 more)

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "documents-content.tsx"
Cohesion: 0.13
Nodes (12): DocumentsContent(), EmptyResults(), SUGGESTIONS, metadata, DocumentCardSkeleton(), DocumentResults(), DocumentResultsSkeleton(), getPageItems() (+4 more)

### Community 76 - "moderation-content.tsx"
Cohesion: 0.19
Nodes (7): metadata, ModerationAccess(), ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, MODERATION_PAGE_SIZE

### Community 77 - "ue-documents-content.tsx"
Cohesion: 0.18
Nodes (12): SKELETON_KEYS, SKELETON_KEYS, UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, AcademicNotFound() (+4 more)

### Community 78 - "routes.ts"
Cohesion: 0.10
Nodes (19): AuthMobileTopBar(), CharterContent(), COMMITMENTS, SANCTIONS, metadata, FavoritesContent(), FavoritesList(), SKELETON_KEYS (+11 more)

### Community 79 - "RegisterScreen"
Cohesion: 0.21
Nodes (3): AuthModal(), RegisterScreen(), useAppShellInert()

### Community 80 - "academic-navigation.ts"
Cohesion: 0.17
Nodes (18): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFaculte(), findFiliere() (+10 more)

### Community 81 - "entity-dialog.tsx"
Cohesion: 0.13
Nodes (21): EntityDialog(), dismiss(), SearchFilters(), FiliereFilters(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, formatNiveau(), formatSemestre() (+13 more)

### Community 82 - "public-profile-content.tsx"
Cohesion: 0.13
Nodes (13): ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), PublicProfileContent(), PublicProfileView(), PublicProfileRoute() (+5 more)

### Community 83 - "filieres/[id]/page.tsx"
Cohesion: 0.33
Nodes (3): FiliereDetailSkeleton(), FilierePageProps, metadata

### Community 84 - "skeleton.tsx"
Cohesion: 0.15
Nodes (8): metadata, SKELETON_KEYS, AdminDashboardSkeleton(), AdminSearchContent(), AdminSearchSkeleton(), metadata, AdminUsersSkeleton(), Skeleton()

### Community 85 - "api.ts"
Cohesion: 0.10
Nodes (30): AdminAcademicCounts, AdminFaculteTree, ApiResponse, DocumentCreatePayload, DocumentReactionPayload, PaginatedResponse, RejectReportPayload, SignalementDocumentSummary (+22 more)

### Community 88 - "admin-header.tsx"
Cohesion: 0.24
Nodes (8): AdminHeaderSearch(), AdminNotifications(), ModerationDashboard(), HeaderSearch(), PRESERVED_KEYS, SearchBar(), SearchBarProps, useOpenReportsCount()

### Community 89 - "next"
Cohesion: 0.16
Nodes (9): metadata, metadata, metadata, AdminAccess(), AdminPageGuard(), AdminPlaceholder(), AdminShellSkeleton(), nextConfig (+1 more)

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.13
Nodes (11): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), useProfileDocumentBulkAction(), listAllPages(), useAllProfileDocuments() (+3 more)

### Community 92 - "auth-select.tsx"
Cohesion: 0.27
Nodes (9): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), AuthSelectOption, AuthSelectProps (+1 more)

### Community 93 - "document-card.tsx"
Cohesion: 0.15
Nodes (14): DocumentCardAction(), CardVariant, DocumentCardProps, GridContent(), DocumentStatusBadge(), STATUS_STYLES, DownloadButton(), FormatBadge() (+6 more)

### Community 95 - "lucide-react"
Cohesion: 0.14
Nodes (16): SearchFiltersProps, SheetOptions, TypeChip(), UeTypeChips(), FilterButton(), FilterField(), FilterSheet(), ResetFiltersButton() (+8 more)

### Community 97 - "document-detail.ts"
Cohesion: 0.19
Nodes (15): DocumentReaction(), vote(), ReactionVariant, VOTES, useDocumentReaction(), applyReaction(), BreadcrumbItem, buildDocumentBreadcrumb() (+7 more)

## Knowledge Gaps
- **479 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+474 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 633 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `moderation.ts`, `lib/reports.ts`, `admin-users-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `confirm-dialog.tsx`, `document-options-sheet.tsx`, `container.tsx`, `categories-content.tsx`, `admin-tree-content.tsx`, `admin-mobile-menu.tsx`, `forgot-password-screen.tsx`, `register-screen.tsx`, `admin-tree-mobile.tsx`, `cn`, `admin-dashboard.tsx`, `footer.tsx`, `src/index.ts`, `use-new-document-flow.ts`, `admin-evolution-chart.tsx`, `edit-document-content.tsx`, `categories/[id]/page.tsx`, `report-detail-content.tsx`, `app/layout.tsx`, `documents-content.tsx`, `moderation-content.tsx`, `ue-documents-content.tsx`, `routes.ts`, `RegisterScreen`, `academic-navigation.ts`, `entity-dialog.tsx`, `public-profile-content.tsx`, `filieres/[id]/page.tsx`, `skeleton.tsx`, `api.ts`, `admin-header.tsx`, `next`, `profile-document-grid.tsx`, `auth-select.tsx`, `lucide-react`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `lib/reports.ts`, `useSession`, `confirm-dialog.tsx`, `document-options-sheet.tsx`, `container.tsx`, `admin-tree-content.tsx`, `format.ts`, `admin-mobile-menu.tsx`, `register-screen.tsx`, `react`, `admin-tree-mobile.tsx`, `admin-dashboard.tsx`, `PdfViewer`, `use-new-document-flow.ts`, `admin-evolution-chart.tsx`, `edit-document-content.tsx`, `report-detail-content.tsx`, `lib/profile.ts`, `documents-content.tsx`, `ue-documents-content.tsx`, `routes.ts`, `skeleton.tsx`, `admin-header.tsx`, `auth-select.tsx`, `document-card.tsx`, `lucide-react`, `document-detail.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `lib/reports.ts`, `admin-users-content.tsx`, `useSession`, `web/package.json`, `confirm-dialog.tsx`, `document-options-sheet.tsx`, `container.tsx`, `user.ts`, `format.ts`, `admin-mobile-menu.tsx`, `register-screen.tsx`, `react`, `admin-tree-mobile.tsx`, `cn`, `admin-dashboard.tsx`, `use-new-document-flow.ts`, `edit-document-content.tsx`, `edit-profile-content.tsx`, `admin-recent-activity.tsx`, `lib/profile.ts`, `documents-content.tsx`, `moderation-content.tsx`, `ue-documents-content.tsx`, `routes.ts`, `public-profile-content.tsx`, `admin-header.tsx`, `next`, `profile-document-grid.tsx`, `auth-select.tsx`, `document-card.tsx`, `document-detail.ts`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _479 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/reports.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.135632183908046 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09982174688057041 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13538461538461538 - nodes in this community are weakly interconnected._