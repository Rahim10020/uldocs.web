# Graph Report - uldocs  (2026-12-04)

## Corpus Check
- 385 files · ~123,489 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1918 nodes · 5745 edges · 95 communities (82 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2ab94260`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ue-documents-content.tsx
- mocks/admin-academic.ts
- report-detail-content.tsx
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
- filiere-detail-content.tsx
- lucide-react
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- useAcademicTree
- categories-content.tsx
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- pdf-viewer.tsx
- uldocs
- api.ts
- Product Brief : UL Docs
- mocks/academic.ts
- scripts
- document-card.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- charter-content.tsx
- web/AGENTS.md
- admin/documents/[id]/modifier/page.tsx
- react
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- admin-academic-tree.ts
- cn
- button.tsx
- mocks/admin.ts
- academic-content.test.ts
- use-new-document-flow.ts
- api/documents.ts
- favorites-content.tsx
- admin-evolution-chart.tsx
- document-detail-page.tsx
- document-detail.ts
- edit-profile-content.tsx
- mocks/users.ts
- query-keys.ts
- profil/[id]/page.tsx
- TypeDocument
- filieres/[id]/page.tsx
- admin-sidebar.tsx
- DocumentListItem
- app/layout.tsx
- edit-document-content.tsx
- admin-tree-content.tsx
- academic-navigation.ts
- routes.ts
- document-card-action.tsx
- use-profile-summary.ts
- academic-labels.ts
- src/index.ts
- moderation-content.tsx
- queryKeys
- next
- use-favorite-document.ts
- profile-document-grid.tsx
- auth-select.tsx
- lib/profile.ts
- search-filters.tsx
- server.ts
- public-profile-content.tsx
- PdfViewer
- ButtonLink

## God Nodes (most connected - your core abstractions)
1. `cn()` - 142 edges
2. `react` - 106 edges
3. `lucide-react` - 90 edges
4. `mockRequest()` - 69 edges
5. `routes` - 67 edges
6. `next` - 49 edges
7. `apiFetch()` - 48 edges
8. `ApiError` - 44 edges
9. `useSession()` - 42 edges
10. `Button()` - 37 edges

## Surprising Connections (you probably didn't know these)
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `SimilarDocumentCard()` --calls--> `formatRating()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/similar-documents.tsx → apps/web/lib/format.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts

## Import Cycles
- None detected.

## Communities (95 total, 4 thin omitted)

### Community 0 - "ue-documents-content.tsx"
Cohesion: 0.14
Nodes (13): UeDocumentsContent(), UeDocumentsSkeleton(), UeDocumentsEmpty(), UeFilters(), MatierePageProps, metadata, AcademicNotFound(), ErrorPanel() (+5 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "report-detail-content.tsx"
Cohesion: 0.06
Nodes (55): DocumentTop(), ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationDecisionForm(), ReportDecisionSummary() (+47 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (32): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+24 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.06
Nodes (50): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+42 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "useSession"
Cohesion: 0.15
Nodes (17): AdminAccountMenu(), AdminHeader(), AdminMobileMenu(), AdminShell(), instant, RegisterSuccess(), DocumentReportDialog(), getFocusableElements() (+9 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (22): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+14 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.23
Nodes (18): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+10 more)

### Community 10 - "web/package.json"
Cohesion: 0.04
Nodes (44): dependencies, clsx, @hookform/resolvers, lucide-react, next, react, react-dom, react-hook-form (+36 more)

### Community 11 - "package.json"
Cohesion: 0.12
Nodes (16): description, devDependencies, @biomejs/biome, turbo, engines, node, name, packageManager (+8 more)

### Community 12 - "Règles du projet UL Docs"
Cohesion: 0.10
Nodes (19): 📐 Architecture frontend (`apps/web`), 🤖 Astuces de workflow IA, ⚙️ Commandes, 🎯 Contexte, 🧱 Conventions de nommage, 🖱️ Curseur des éléments interactifs, 📚 Documentation de référence (À LIRE OBLIGATOIREMENT), 🧩 Décomposition des écrans & composants (+11 more)

### Community 13 - "shared/package.json"
Cohesion: 0.12
Nodes (15): devDependencies, typescript, vitest, exports, typescript, vitest, main, name (+7 more)

### Community 14 - "filiere-detail-content.tsx"
Cohesion: 0.16
Nodes (13): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SearchFilters(), SKELETON_KEYS, FiliereFilters() (+5 more)

### Community 15 - "lucide-react"
Cohesion: 0.23
Nodes (11): DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentShareButton(), ShareVariant, DownloadButton(), FavoriteButton(), useDownloadAction() (+3 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.20
Nodes (23): fileSizeInKiloOctets(), getUeContext(), createMockDocument(), updateMockDocument(), delay(), mockRequest(), parseAdminSearchParams(), parseAdminStatsPeriod() (+15 more)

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

### Community 23 - "useAcademicTree"
Cohesion: 0.22
Nodes (10): HomeContent(), DocumentsContent(), EmptyResults(), CategorySection(), DocumentSection(), DocumentSectionProps, useAcademicTree(), useDocuments() (+2 more)

### Community 24 - "categories-content.tsx"
Cohesion: 0.12
Nodes (16): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, FAQ_ITEMS, FaqSection(), CategoryCard() (+8 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.13
Nodes (31): ApiError, resetMockAdminState(), getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed() (+23 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.14
Nodes (11): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, PAGE_WIDTH_CLASS, pageElementId(), PdfPage(), PdfPageSkeleton(), PreviewFallback() (+3 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "api.ts"
Cohesion: 0.11
Nodes (42): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+34 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.10
Nodes (23): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+15 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-card.tsx"
Cohesion: 0.12
Nodes (16): AdminDocumentsSkeleton(), SKELETON_KEYS, SKELETON_KEYS, CardVariant, DocumentCard(), DocumentCardProps, DocumentCardSkeleton(), GridContent() (+8 more)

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

### Community 40 - "charter-content.tsx"
Cohesion: 0.33
Nodes (4): CharterContent(), COMMITMENTS, SANCTIONS, metadata

### Community 42 - "admin/documents/[id]/modifier/page.tsx"
Cohesion: 0.20
Nodes (5): AdminDocumentEditPageProps, metadata, EditDocumentContent(), EditDocumentSkeleton(), EditDocumentPageProps

### Community 43 - "react"
Cohesion: 0.13
Nodes (21): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, Step, STEP_CONTENT, STEPS, INITIAL_NOTIFICATIONS (+13 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.06
Nodes (33): AuthLink(), AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), OnboardingFlow(), handleContinue(), handleFinish() (+25 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (30): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+22 more)

### Community 50 - "cn"
Cohesion: 0.11
Nodes (20): DocumentActionBar(), PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PdfToolbar(), TypeFilterRow(), TypeChip() (+12 more)

### Community 51 - "button.tsx"
Cohesion: 0.14
Nodes (16): AdminFloatingControls(), SUGGESTIONS, ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), UploadStep(), Button() (+8 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (27): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+19 more)

### Community 58 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 60 - "use-new-document-flow.ts"
Cohesion: 0.05
Nodes (45): NewDocumentForm(), getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDefaultValues(), mergeCreated(), useNewDocumentFlow() (+37 more)

### Community 61 - "api/documents.ts"
Cohesion: 0.16
Nodes (18): FavoritesList(), ReactionVariables, useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), useReportDocument() (+10 more)

### Community 63 - "admin-evolution-chart.tsx"
Cohesion: 0.07
Nodes (38): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone (+30 more)

### Community 64 - "document-detail-page.tsx"
Cohesion: 0.12
Nodes (15): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentMobileBar(), DocumentOptionsSheet(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments() (+7 more)

### Community 65 - "document-detail.ts"
Cohesion: 0.20
Nodes (14): DocumentReaction(), vote(), ReactionVariant, VOTES, useDocumentReaction(), applyReaction(), BreadcrumbItem, canPreviewDocument() (+6 more)

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.13
Nodes (15): EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, useUpdateProfile(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection (+7 more)

### Community 67 - "mocks/users.ts"
Cohesion: 0.10
Nodes (24): analyses, anglais, clearStoredSessionUserId(), CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser() (+16 more)

### Community 68 - "query-keys.ts"
Cohesion: 0.22
Nodes (14): UpdateAdminUserVariables, useAdminUserUpdate(), getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser() (+6 more)

### Community 69 - "profil/[id]/page.tsx"
Cohesion: 0.20
Nodes (6): ProfileSkeleton(), PublicProfileRoute(), metadata, PublicProfilePageProps, metadata, ProfilePageProps

### Community 70 - "TypeDocument"
Cohesion: 0.42
Nodes (8): useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS, TypeDocument

### Community 71 - "filieres/[id]/page.tsx"
Cohesion: 0.33
Nodes (3): FiliereDetailSkeleton(), FilierePageProps, metadata

### Community 72 - "admin-sidebar.tsx"
Cohesion: 0.53
Nodes (4): AdminSidebar(), ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 73 - "DocumentListItem"
Cohesion: 0.15
Nodes (9): AdminDocumentMenu(), DocumentOwnerMenu(), DocumentOwnerMenuProps, ActionMenu(), ActionMenuItem, useAdminDocumentBulkDelete(), useDeleteDocument(), deleteDocument() (+1 more)

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.19
Nodes (12): DocumentEditContext, EditDocumentForm(), EditDocumentPanel(), useUpdateDocument(), getAcademicCascadeOptions(), resolveAcademicSelectionByUe(), DOCUMENT_DESCRIPTION_MAX_LENGTH, DOCUMENT_TITLE_MAX_LENGTH (+4 more)

### Community 76 - "admin-tree-content.tsx"
Cohesion: 0.11
Nodes (25): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+17 more)

### Community 77 - "academic-navigation.ts"
Cohesion: 0.17
Nodes (18): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFaculte(), findFiliere() (+10 more)

### Community 78 - "routes.ts"
Cohesion: 0.12
Nodes (18): AdminHeaderSearch(), AdminNotifications(), AuthMobileTopBar(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, Footer() (+10 more)

### Community 80 - "use-profile-summary.ts"
Cohesion: 0.24
Nodes (9): BADGE_ICONS, ProfileBadges(), ProfileDetails(), useProfileSummary(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge, ProfileBadgeIcon (+1 more)

### Community 81 - "academic-labels.ts"
Cohesion: 0.11
Nodes (18): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS, NODE_KIND_PLURAL_LABELS (+10 more)

### Community 83 - "src/index.ts"
Cohesion: 0.21
Nodes (9): useLogin(), useRegister(), getAcademicTree(), getMe(), getSession(), login(), register(), endpoints (+1 more)

### Community 84 - "moderation-content.tsx"
Cohesion: 0.11
Nodes (12): metadata, ContributeSection(), Hero(), metadata, ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata (+4 more)

### Community 88 - "queryKeys"
Cohesion: 0.21
Nodes (13): ModerationDashboard(), ModerationDecisionInput, useModerationDecision(), useOpenReportsCount(), useReports(), applyModerationAction(), getReport(), listReports() (+5 more)

### Community 89 - "next"
Cohesion: 0.06
Nodes (20): metadata, SKELETON_KEYS, metadata, metadata, AdminModerationReportPageProps, metadata, metadata, AdminSearchContent() (+12 more)

### Community 90 - "use-favorite-document.ts"
Cohesion: 0.29
Nodes (8): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), BulkAction, addFavorite(), removeFavorite()

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.11
Nodes (14): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), useAdminDocumentFilterOptions(), AdminDocumentsToolbar(), DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState (+6 more)

### Community 92 - "auth-select.tsx"
Cohesion: 0.27
Nodes (9): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), AuthSelectOption, AuthSelectProps (+1 more)

### Community 93 - "lib/profile.ts"
Cohesion: 0.13
Nodes (16): ProfileContent(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileSettings(), ProfileTabContent(), ProfileTabs(), TabLink() (+8 more)

### Community 95 - "search-filters.tsx"
Cohesion: 0.12
Nodes (21): AdminDocumentsSearch, MobileFilterRow(), SearchFiltersProps, SheetOptions, UeTypeChips(), FilterButton(), FilterField(), FilterSheet() (+13 more)

### Community 100 - "public-profile-content.tsx"
Cohesion: 0.27
Nodes (10): PublicProfileContent(), PublicProfileView(), usePublicProfileSummary(), usePublicUserProfile(), usePublicUserDocuments(), getPublicUserProfile(), listPublicUserDocuments(), buildPublicProfileBadges() (+2 more)

### Community 101 - "PdfViewer"
Cohesion: 0.24
Nodes (6): PageStepper(), commit(), PagePicker(), commit(), PdfViewer(), clampPage()

### Community 106 - "ButtonLink"
Cohesion: 0.15
Nodes (13): AdminAccess(), NewDocumentFlow(), metadata, ModerationAccess(), ProfileLocked(), ButtonLink(), DownloadVariables, saveFile() (+5 more)

## Knowledge Gaps
- **485 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+480 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 649 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `ue-documents-content.tsx`, `report-detail-content.tsx`, `admin-users-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `filiere-detail-content.tsx`, `lucide-react`, `useAcademicTree`, `categories-content.tsx`, `pdf-viewer.tsx`, `document-card.tsx`, `admin/documents/[id]/modifier/page.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `cn`, `button.tsx`, `use-new-document-flow.ts`, `api/documents.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `profil/[id]/page.tsx`, `TypeDocument`, `filieres/[id]/page.tsx`, `admin-sidebar.tsx`, `DocumentListItem`, `app/layout.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `academic-navigation.ts`, `routes.ts`, `moderation-content.tsx`, `next`, `profile-document-grid.tsx`, `auth-select.tsx`, `search-filters.tsx`, `public-profile-content.tsx`, `ButtonLink`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `report-detail-content.tsx`, `useSession`, `filiere-detail-content.tsx`, `lucide-react`, `categories-content.tsx`, `pdf-viewer.tsx`, `document-card.tsx`, `react`, `register-screen.tsx`, `admin-academic-tree.ts`, `button.tsx`, `admin-evolution-chart.tsx`, `document-detail.ts`, `admin-sidebar.tsx`, `DocumentListItem`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `routes.ts`, `moderation-content.tsx`, `profile-document-grid.tsx`, `auth-select.tsx`, `lib/profile.ts`, `search-filters.tsx`, `PdfViewer`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `ue-documents-content.tsx`, `report-detail-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `filiere-detail-content.tsx`, `categories-content.tsx`, `charter-content.tsx`, `admin/documents/[id]/modifier/page.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `cn`, `favorites-content.tsx`, `admin-evolution-chart.tsx`, `document-detail.ts`, `edit-profile-content.tsx`, `profil/[id]/page.tsx`, `filieres/[id]/page.tsx`, `admin-sidebar.tsx`, `app/layout.tsx`, `academic-navigation.ts`, `routes.ts`, `moderation-content.tsx`, `profile-document-grid.tsx`, `lib/profile.ts`, `ButtonLink`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _485 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ue-documents-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06164383561643835 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0960960960960961 - nodes in this community are weakly interconnected._