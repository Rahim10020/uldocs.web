# Graph Report - uldocs  (2026-12-04)

## Corpus Check
- 394 files · ~128,403 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1975 nodes · 6028 edges · 109 communities (94 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3d4754a7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- report-detail-content.tsx
- mocks/admin-academic.ts
- lib/reports.ts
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
- enums.ts
- use-download-document.ts
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- entity-dialog.tsx
- categories-content.tsx
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- pdf-viewer.tsx
- uldocs
- document-upload-schema.ts
- Product Brief : UL Docs
- mocks/academic.ts
- scripts
- document-top.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- filiere-detail-content.tsx
- web/AGENTS.md
- AuthSelect
- button.tsx
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- admin-academic-tree.ts
- profile.test.ts
- academic-navigation.ts
- mocks/admin.ts
- useNewDocumentFlow
- use-admin-documents-search.ts
- api/documents.ts
- documents-content.tsx
- admin-audit-content.tsx
- document-card.tsx
- lib/profile.ts
- next
- mocks/users.ts
- use-admin-settings.ts
- lib/document-upload.ts
- use-new-document-flow.ts
- profil/[id]/page.tsx
- ue-documents-content.tsx
- document-detail-page.tsx
- app/layout.tsx
- edit-document-content.tsx
- admin-tree-content.tsx
- api.ts
- api/reports.ts
- profil/page.tsx
- user.ts
- recherche/page.tsx
- admin-evolution-chart.tsx
- admin-documents-content.tsx
- skeleton.tsx
- document-detail.ts
- admin/documents/[id]/modifier/page.tsx
- src/index.ts
- moderation-content.tsx
- admin-page-guard.tsx
- cn
- profile-document-grid.tsx
- format.ts
- moderation.ts
- query-keys.ts
- search-filters.tsx
- useAcademicTree
- profile-settings.tsx
- server.ts
- (main)/layout.tsx
- faq-section.tsx
- pdf-toolbar.tsx
- client.ts
- use-favorite-document.ts
- PdfViewer
- admin/moderation/[id]/page.tsx
- react
- (main)/documents/[id]/modifier/page.tsx
- use-update-document.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 156 edges
2. `react` - 110 edges
3. `lucide-react` - 90 edges
4. `mockRequest()` - 73 edges
5. `routes` - 73 edges
6. `apiFetch()` - 53 edges
7. `next` - 51 edges
8. `ApiError` - 49 edges
9. `useSession()` - 42 edges
10. `@tanstack/react-query` - 40 edges

## Surprising Connections (you probably didn't know these)
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (109 total, 6 thin omitted)

### Community 0 - "report-detail-content.tsx"
Cohesion: 0.15
Nodes (12): ModerationAccess(), ReportStatus(), STATUS_TONES, ReportDecisionSummary(), ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps (+4 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.15
Nodes (21): ModerationFiltersProps, ModerationDecisionForm(), useModerationForm(), getModerationReasonFieldCopy(), MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MAX_LENGTH, ModerationDecisionFormOutput (+13 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (35): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+27 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.14
Nodes (21): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), UpdateAdminUserVariables (+13 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "routes.ts"
Cohesion: 0.09
Nodes (29): AdminHeader(), AdminHeaderSearch(), AdminMobileMenu(), AdminNotifications(), AdminShell(), AdminSidebar(), instant, UeDocumentsEmpty() (+21 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.08
Nodes (23): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+15 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.21
Nodes (18): DocumentsContent(), DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch() (+10 more)

### Community 10 - "web/package.json"
Cohesion: 0.04
Nodes (45): dependencies, clsx, @hookform/resolvers, lucide-react, next, react, react-dom, react-hook-form (+37 more)

### Community 11 - "package.json"
Cohesion: 0.10
Nodes (19): description, devDependencies, @biomejs/biome, prettier, turbo, engines, node, name (+11 more)

### Community 12 - "Règles du projet UL Docs"
Cohesion: 0.10
Nodes (19): 📐 Architecture frontend (`apps/web`), 🤖 Astuces de workflow IA, ⚙️ Commandes, 🎯 Contexte, 🧱 Conventions de nommage, 🖱️ Curseur des éléments interactifs, 📚 Documentation de référence (À LIRE OBLIGATOIREMENT), 🧩 Décomposition des écrans & composants (+11 more)

### Community 13 - "shared/package.json"
Cohesion: 0.12
Nodes (15): devDependencies, typescript, vitest, exports, typescript, vitest, main, name (+7 more)

### Community 14 - "enums.ts"
Cohesion: 0.15
Nodes (16): Document, Enseignant, Filiere, ModerationAction, Niveau, Semestre, Signalement, Tag (+8 more)

### Community 15 - "use-download-document.ts"
Cohesion: 0.24
Nodes (10): DocumentDownloadButton(), DownloadVariant, DownloadButton(), DownloadVariables, saveFile(), useDownloadAction(), download(), useDownloadDocument() (+2 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.12
Nodes (39): request(), ApiError, fileSizeInKiloOctets(), getUeContext(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), createMockDocument() (+31 more)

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

### Community 23 - "entity-dialog.tsx"
Cohesion: 0.11
Nodes (23): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+15 more)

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
Cohesion: 0.16
Nodes (23): getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), createMockReport(), ensureActionable() (+15 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.10
Nodes (15): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PAGE_WIDTH_CLASS (+7 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "document-upload-schema.ts"
Cohesion: 0.33
Nodes (4): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.11
Nodes (20): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+12 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-top.tsx"
Cohesion: 0.15
Nodes (15): AdminRecentActivity(), DocumentTop(), ModerationReportCard(), ReportDetailView(), ProfileStats(), ProfileStatsProps, DownloadsMeta(), SearchListContent() (+7 more)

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
Cohesion: 0.33
Nodes (5): Backend (`apps/api`), Dépendances autorisées du projet, Frontend (`apps/web`), Outils de qualité de code, Règle stricte

### Community 39 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, cors, express, shared

### Community 40 - "filiere-detail-content.tsx"
Cohesion: 0.22
Nodes (11): SKELETON_KEYS, SKELETON_KEYS, AcademicNotFound(), ErrorPanel(), AcademicLinkCard(), AcademicLinkCardSkeleton(), AcademicPageHeader(), AcademicPageHeaderSkeleton() (+3 more)

### Community 42 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 43 - "button.tsx"
Cohesion: 0.08
Nodes (31): AdminAccess(), RegisterSuccess(), COMMITMENTS, SANCTIONS, NewDocumentFlow(), NewDocumentForm(), FavoritesContent(), FavoritesList() (+23 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.06
Nodes (35): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthLink(), AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen() (+27 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.14
Nodes (32): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+24 more)

### Community 50 - "profile.test.ts"
Cohesion: 0.50
Nodes (3): EditProfileFormValues, editProfileSchema, zod

### Community 51 - "academic-navigation.ts"
Cohesion: 0.09
Nodes (26): CategoryDetailContent(), CategoryDetailSkeleton(), CategoryPageProps, metadata, FiliereDetailContent(), FiliereDetailSkeleton(), FilierePageProps, metadata (+18 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (31): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+23 more)

### Community 58 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 60 - "use-admin-documents-search.ts"
Cohesion: 0.23
Nodes (9): AdminDocumentsContent(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS (+1 more)

### Community 61 - "api/documents.ts"
Cohesion: 0.17
Nodes (19): useAdminDocumentBulkDelete(), useFavoriteDocuments(), useMyDocuments(), BulkAction, useProfileDocumentBulkAction(), useProfileDocuments(), useReportDocument(), useSimilarDocuments() (+11 more)

### Community 62 - "documents-content.tsx"
Cohesion: 0.20
Nodes (10): Hero(), HomeContent(), EmptyResults(), CategorySection(), DocumentResults(), DocumentResultsSkeleton(), DocumentSection(), DocumentSectionProps (+2 more)

### Community 63 - "admin-audit-content.tsx"
Cohesion: 0.15
Nodes (19): AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, useAdminAuditSearch(), ADMIN_AUDIT_PAGE_SIZE, AUDIT_ACTION_ICONS (+11 more)

### Community 64 - "document-card.tsx"
Cohesion: 0.20
Nodes (8): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), CardVariant, DocumentCardProps, GridContent(), RatingMeta(), formatRating()

### Community 65 - "lib/profile.ts"
Cohesion: 0.22
Nodes (12): BADGE_ICONS, ProfileDetails(), useProfileSummary(), resolveAcademicSelection(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge, ProfileBadgeIcon (+4 more)

### Community 66 - "next"
Cohesion: 0.12
Nodes (7): CharterContent(), metadata, metadata, metadata, metadata, nextConfig, next

### Community 67 - "mocks/users.ts"
Cohesion: 0.10
Nodes (19): analyses, anglais, clearStoredSessionUserId(), CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser() (+11 more)

### Community 68 - "use-admin-settings.ts"
Cohesion: 0.18
Nodes (10): AdminSettingsContent(), metadata, ReportPage(), ADMIN_SETTINGS_QUERY_KEY, useAdminSettings(), useUpdateAdminSettings(), getAdminSettings(), updateAdminSettings() (+2 more)

### Community 69 - "lib/document-upload.ts"
Cohesion: 0.14
Nodes (23): ContributeSection(), UploadStep(), handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+15 more)

### Community 70 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (11): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+3 more)

### Community 71 - "profil/[id]/page.tsx"
Cohesion: 0.33
Nodes (4): PublicProfileContent(), PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 72 - "ue-documents-content.tsx"
Cohesion: 0.12
Nodes (18): UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, getPageItems(), PageItem, SearchPagination() (+10 more)

### Community 73 - "document-detail-page.tsx"
Cohesion: 0.06
Nodes (36): DocumentActionBar(), DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentMobileBar(), DocumentShareButton(), ShareVariant, EditDocumentContent() (+28 more)

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.16
Nodes (14): DocumentEditContext, EditDocumentForm(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions(), ProfileAcademicInfo, resolveAcademicSelectionByUe() (+6 more)

### Community 76 - "admin-tree-content.tsx"
Cohesion: 0.12
Nodes (23): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+15 more)

### Community 77 - "api.ts"
Cohesion: 0.13
Nodes (37): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+29 more)

### Community 78 - "api/reports.ts"
Cohesion: 0.15
Nodes (16): ModerationDashboard(), ReportDetail(), ModerationDecisionInput, useModerationDecision(), useOpenReportsCount(), useReport(), useReports(), endpoints (+8 more)

### Community 79 - "profil/page.tsx"
Cohesion: 0.38
Nodes (4): ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 80 - "user.ts"
Cohesion: 0.18
Nodes (17): AdminSearchResults(), AdminUsersFilters(), useAdminDocuments(), useAdminUsers(), CATEGORIE_CONTRIBUTION_LABELS, CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), getInitial() (+9 more)

### Community 81 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 82 - "admin-evolution-chart.tsx"
Cohesion: 0.20
Nodes (18): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+10 more)

### Community 83 - "admin-documents-content.tsx"
Cohesion: 0.17
Nodes (11): AdminDocumentMenu(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar() (+3 more)

### Community 84 - "skeleton.tsx"
Cohesion: 0.17
Nodes (6): metadata, SKELETON_KEYS, AdminDashboardSkeleton(), AdminUsersSkeleton(), metadata, Skeleton()

### Community 85 - "document-detail.ts"
Cohesion: 0.20
Nodes (14): DocumentReaction(), vote(), ReactionVariant, VOTES, ReactionVariables, useDocumentReaction(), setDocumentReaction(), applyReaction() (+6 more)

### Community 87 - "src/index.ts"
Cohesion: 0.22
Nodes (11): EditProfileForm(), useLogin(), useRegister(), useUpdateProfile(), getMe(), getSession(), login(), register() (+3 more)

### Community 88 - "moderation-content.tsx"
Cohesion: 0.21
Nodes (6): metadata, ModerationContent(), ModerationFilters(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.17
Nodes (6): metadata, metadata, metadata, metadata, AdminPageGuard(), AdminShellSkeleton()

### Community 90 - "cn"
Cohesion: 0.08
Nodes (28): AdminFloatingControls(), ConfigurationSection(), Section, SECTIONS, SUGGESTIONS, ClassificationStep(), DetailsStep(), SuccessStep() (+20 more)

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.12
Nodes (13): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), SearchResultsHeader(), SelectionCheckbox(), ViewButton() (+5 more)

### Community 92 - "format.ts"
Cohesion: 0.29
Nodes (10): AdminDashboard(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, useAdminStats(), getAdminStats(), formatNumber() (+2 more)

### Community 93 - "moderation.ts"
Cohesion: 0.24
Nodes (10): ReportDetailError(), FILTER_KEYS, useReportsSearch(), MODERATION_PAGE_SIZE, moderationDashboardHref(), moderationReportHref(), ModerationSearchState, parseModerationSearchState() (+2 more)

### Community 94 - "query-keys.ts"
Cohesion: 0.37
Nodes (9): useAdminAudit(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), apiFetchPaginated(), AdminSearchParams, AdminUserSearchParams (+1 more)

### Community 95 - "search-filters.tsx"
Cohesion: 0.11
Nodes (23): MobileFilterRow(), SearchFilters(), SearchFiltersProps, SheetOptions, FiliereFilters(), TypeFilterRow(), TypeChip(), UeTypeChips() (+15 more)

### Community 96 - "useAcademicTree"
Cohesion: 0.31
Nodes (8): EditDocumentPanel(), EditProfilePanel(), useAcademicTree(), usePublicProfileSummary(), usePublicUserProfile(), getAcademicTree(), getPublicUserProfile(), buildPublicProfileBadges()

### Community 97 - "profile-settings.tsx"
Cohesion: 0.28
Nodes (5): SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), changePassword(), deleteMyAccount()

### Community 99 - "(main)/layout.tsx"
Cohesion: 0.36
Nodes (3): Footer(), Header(), PlatformAvailability()

### Community 100 - "faq-section.tsx"
Cohesion: 0.36
Nodes (5): FAQ_ITEMS, FaqSection(), Accordion(), AccordionItem, SectionHeading()

### Community 101 - "pdf-toolbar.tsx"
Cohesion: 0.36
Nodes (6): PageStepper(), commit(), PdfToolbar(), PagePicker(), commit(), clampPage()

### Community 102 - "client.ts"
Cohesion: 0.32
Nodes (5): PublicProfileView(), usePublicUserDocuments(), listPublicUserDocuments(), ApiResponse, PaginatedResponse

### Community 103 - "use-favorite-document.ts"
Cohesion: 0.39
Nodes (7): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite()

### Community 106 - "react"
Cohesion: 0.13
Nodes (20): AdminAccountMenu(), AuthDialogProps, AuthMobileTopBar(), Step, STEP_CONTENT, STEPS, DocumentFavoriteRow(), DocumentOptionsSheet() (+12 more)

### Community 108 - "use-update-document.ts"
Cohesion: 0.67
Nodes (3): UpdateDocumentVariables, useUpdateDocument(), updateDocument()

## Knowledge Gaps
- **500 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+495 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 672 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `report-detail-content.tsx`, `admin-users-content.tsx`, `routes.ts`, `use-documents-search.ts`, `web/package.json`, `enums.ts`, `entity-dialog.tsx`, `categories-content.tsx`, `pdf-viewer.tsx`, `filiere-detail-content.tsx`, `button.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `academic-navigation.ts`, `use-admin-documents-search.ts`, `api/documents.ts`, `documents-content.tsx`, `admin-audit-content.tsx`, `document-card.tsx`, `use-new-document-flow.ts`, `profil/[id]/page.tsx`, `ue-documents-content.tsx`, `document-detail-page.tsx`, `app/layout.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `profil/page.tsx`, `user.ts`, `recherche/page.tsx`, `admin-evolution-chart.tsx`, `admin-documents-content.tsx`, `skeleton.tsx`, `admin/documents/[id]/modifier/page.tsx`, `moderation-content.tsx`, `admin-page-guard.tsx`, `cn`, `profile-document-grid.tsx`, `format.ts`, `moderation.ts`, `search-filters.tsx`, `profile-settings.tsx`, `(main)/layout.tsx`, `faq-section.tsx`, `pdf-toolbar.tsx`, `admin/moderation/[id]/page.tsx`, `(main)/documents/[id]/modifier/page.tsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `report-detail-content.tsx`, `routes.ts`, `use-download-document.ts`, `categories-content.tsx`, `pdf-viewer.tsx`, `filiere-detail-content.tsx`, `AuthSelect`, `button.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `document-card.tsx`, `use-admin-settings.ts`, `lib/document-upload.ts`, `ue-documents-content.tsx`, `document-detail-page.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `admin-evolution-chart.tsx`, `admin-documents-content.tsx`, `skeleton.tsx`, `document-detail.ts`, `profile-document-grid.tsx`, `format.ts`, `search-filters.tsx`, `faq-section.tsx`, `pdf-toolbar.tsx`, `PdfViewer`, `react`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Why does `routes` connect `routes.ts` to `report-detail-content.tsx`, `admin-users-content.tsx`, `use-download-document.ts`, `categories-content.tsx`, `pdf-viewer.tsx`, `document-top.tsx`, `filiere-detail-content.tsx`, `button.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `profile.test.ts`, `admin-audit-content.tsx`, `document-card.tsx`, `lib/profile.ts`, `use-new-document-flow.ts`, `ue-documents-content.tsx`, `document-detail-page.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `user.ts`, `admin-documents-content.tsx`, `document-detail.ts`, `cn`, `moderation.ts`, `profile-settings.tsx`, `use-favorite-document.ts`, `react`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _500 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1471861471861472 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09639953542392567 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13675213675213677 - nodes in this community are weakly interconnected._