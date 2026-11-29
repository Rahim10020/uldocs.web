# Graph Report - uldocs  (2026-11-29)

## Corpus Check
- 347 files · ~124,520 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1660 nodes · 4673 edges · 105 communities (92 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e4d83bee`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- search-filters.tsx
- filiere-detail-content.tsx
- container.tsx
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- lucide-react
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- profile-content.tsx
- cn
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- category-section.tsx
- categories-content.tsx
- devDependencies
- routes/documents.ts
- auth-schemas.ts
- query-keys.ts
- uldocs
- mocks/users.ts
- Product Brief : UL Docs
- admin-recent-activity.tsx
- scripts
- ue-filters.tsx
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
- react
- register-screen.tsx
- api/documents.ts
- ue-documents-content.tsx
- mocks/admin.ts
- button.tsx
- mocks/reports.ts
- document-detail-page.tsx
- lib/document-upload.ts
- admin-evolution-chart.tsx
- auth-select.tsx
- useSession
- edit-profile-content.tsx
- pdf-viewer.tsx
- useAcademicTree
- academic-content.test.ts
- next
- edit-document-content.tsx
- useNewDocumentFlow
- lib/profile.ts
- profile-skeleton.tsx
- auth-modal.tsx
- RegisterScreen
- profil/page.tsx
- new-document-form.tsx
- withNextPath
- charter-content.tsx
- profile-document-grid.tsx
- documents-content.tsx
- format.ts
- useBodyScrollLock
- api.ts
- public-profile-content.tsx
- src/index.ts
- header.tsx
- apiFetch
- use-new-document-flow.ts
- admin-dashboard.tsx
- @tanstack/react-query
- document-card.tsx
- favorites-content.tsx
- confirm-dialog.tsx
- admin-mobile-menu.tsx
- document-upload-schema.ts
- new-document-flow.tsx
- footer.tsx
- OnboardingFlow
- [id]/modifier/page.tsx
- DocumentOwnerMenu
- use-download-document.ts
- profile-header.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 119 edges
2. `react` - 92 edges
3. `lucide-react` - 81 edges
4. `routes` - 64 edges
5. `mockRequest()` - 51 edges
6. `next` - 46 edges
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

## Communities (105 total, 4 thin omitted)

### Community 0 - "search-filters.tsx"
Cohesion: 0.19
Nodes (10): SearchFilters(), SearchFiltersProps, SheetOptions, FiliereFilters(), FilterButton(), ResetFiltersButton(), formatNiveau(), formatSemestre() (+2 more)

### Community 1 - "filiere-detail-content.tsx"
Cohesion: 0.13
Nodes (20): FiliereDetailContent(), FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps, metadata, useFiliereFilters(), AcademicFiliere, AcademicNiveau (+12 more)

### Community 2 - "container.tsx"
Cohesion: 0.17
Nodes (11): FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentSection(), DocumentSectionProps, HeaderShell(), Accordion() (+3 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (33): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+25 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.10
Nodes (35): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+27 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "lucide-react"
Cohesion: 0.20
Nodes (9): AdminHeaderSearch(), AdminNotifications(), DocumentOptionsSheet(), DocumentOwnerMenuProps, PRESERVED_KEYS, SearchBar(), SearchBarProps, routes (+1 more)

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

### Community 14 - "profile-content.tsx"
Cohesion: 0.23
Nodes (10): ProfileBackButton(), BADGE_ICONS, ProfileBadges(), ProfileDetails(), useProfileSummary(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge (+2 more)

### Community 15 - "cn"
Cohesion: 0.18
Nodes (16): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentShareButton(), ShareVariant, DownloadButton() (+8 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.19
Nodes (27): request(), ApiError, getUeContext(), updateMockAdminUser(), createMockDocument(), updateMockDocument(), delay(), mockRequest() (+19 more)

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

### Community 23 - "category-section.tsx"
Cohesion: 0.29
Nodes (6): CategoryCard(), CategoryCardSkeleton(), ICONS, FEATURED_FACULTY_CODES, Carousel(), SectionHeading()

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
Cohesion: 0.27
Nodes (8): emailSchema, ForgotPasswordFormValues, forgotPasswordSchema, LoginFormValues, loginSchema, passwordSchema, RegisterFormValues, registerSchema

### Community 28 - "query-keys.ts"
Cohesion: 0.25
Nodes (13): UpdateAdminUserVariables, getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser(), apiFetchPaginated() (+5 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "mocks/users.ts"
Cohesion: 0.11
Nodes (16): analyses, anglais, CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser(), informatique (+8 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "admin-recent-activity.tsx"
Cohesion: 0.36
Nodes (7): AdminRecentActivity(), useAdminAudit(), AUDIT_ACTION_ICONS, AUDIT_ACTION_LABELS, AUDIT_TARGET_LABELS, getAuditTargetHref(), AuditEntry

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "ue-filters.tsx"
Cohesion: 0.18
Nodes (11): TypeFilterRow(), UeFilters(), TypeChip(), UeTypeChips(), DocumentStatusBadge(), STATUS_STYLES, UploadedDocumentCard(), STATUT_DOCUMENT_LABELS (+3 more)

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
Cohesion: 0.21
Nodes (13): DocumentReaction(), vote(), ReactionVariant, VOTES, useDocumentReaction(), applyReaction(), BreadcrumbItem, canPreviewDocument() (+5 more)

### Community 43 - "mocks/academic.ts"
Cohesion: 0.08
Nodes (25): AcademicBuild, buildAcademicData(), built, contextsByUeName, createSemestres(), mockAcademic, MockFiliere, MockNiveau (+17 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "react"
Cohesion: 0.38
Nodes (8): AuthLink(), FloatingInput, FloatingInputProps, PasswordInput, PasswordInputProps, AuthMode, react, react-hook-form

### Community 49 - "register-screen.tsx"
Cohesion: 0.17
Nodes (16): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), Step, STEP_CONTENT, STEPS (+8 more)

### Community 50 - "api/documents.ts"
Cohesion: 0.13
Nodes (20): ReactionVariables, DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), useReportDocument(), useSimilarDocuments() (+12 more)

### Community 51 - "ue-documents-content.tsx"
Cohesion: 0.14
Nodes (13): UeDocumentsContent(), UeDocumentsSkeleton(), MatierePageProps, metadata, AcademicNotFound(), ErrorPanel(), AcademicPageHeader(), AcademicPageHeaderSkeleton() (+5 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (29): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+21 more)

### Community 58 - "button.tsx"
Cohesion: 0.06
Nodes (58): ModerationAccess(), ModerationDashboard(), ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationDecisionForm() (+50 more)

### Community 60 - "mocks/reports.ts"
Cohesion: 0.16
Nodes (24): getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), createMockReport(), ensureActionable() (+16 more)

### Community 61 - "document-detail-page.tsx"
Cohesion: 0.25
Nodes (9): DocumentDetailPage(), useDeleteDocument(), useDocument(), copyWithTextarea(), useShareDocument(), share(), deleteDocument(), getDocument() (+1 more)

### Community 62 - "lib/document-upload.ts"
Cohesion: 0.15
Nodes (20): UploadStep(), handleFilesAdd(), addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, fileSizeInKiloOctets(), getDocumentFormat() (+12 more)

### Community 63 - "admin-evolution-chart.tsx"
Cohesion: 0.20
Nodes (18): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+10 more)

### Community 64 - "auth-select.tsx"
Cohesion: 0.27
Nodes (9): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), AuthSelectOption, AuthSelectProps (+1 more)

### Community 65 - "useSession"
Cohesion: 0.21
Nodes (12): AdminAccountMenu(), AdminHeader(), AdminShell(), instant, DesktopAccountMenu(), MobileMenu(), UserAvatar(), useLogout() (+4 more)

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.17
Nodes (9): EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, ProfileLocked(), useUpdateProfile(), resolveAcademicSelection(), EditProfileFormValues (+1 more)

### Community 67 - "pdf-viewer.tsx"
Cohesion: 0.09
Nodes (18): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PageStepper(), commit(), PdfToolbar(), PAGE_WIDTH_CLASS (+10 more)

### Community 68 - "useAcademicTree"
Cohesion: 0.18
Nodes (11): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, AcademicLinkCard(), AcademicLinkCardSkeleton(), CategorySection() (+3 more)

### Community 69 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 70 - "next"
Cohesion: 0.05
Nodes (28): metadata, metadata, metadata, AdminModerationReportPageProps, metadata, metadata, metadata, AdminSearchContent() (+20 more)

### Community 71 - "edit-document-content.tsx"
Cohesion: 0.17
Nodes (14): EditDocumentForm(), EditDocumentPanel(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions(), ProfileAcademicInfo, resolveAcademicSelectionByUe() (+6 more)

### Community 72 - "useNewDocumentFlow"
Cohesion: 0.13
Nodes (10): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+2 more)

### Community 73 - "lib/profile.ts"
Cohesion: 0.19
Nodes (9): ProfileSettings(), ProfileTabs(), TabLink(), MyDocumentsPage(), filterProfileDocuments(), normalizeProfileSearch(), PROFILE_TABS, ProfileTab (+1 more)

### Community 74 - "profile-skeleton.tsx"
Cohesion: 0.28
Nodes (5): PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 75 - "auth-modal.tsx"
Cohesion: 0.23
Nodes (3): AuthModal(), ForgotPasswordScreen(), useAppShellInert()

### Community 77 - "profil/page.tsx"
Cohesion: 0.22
Nodes (6): ProfileContent(), ProfileTabContent(), metadata, ProfilePageProps, metadata, parseProfileTab()

### Community 78 - "new-document-form.tsx"
Cohesion: 0.25
Nodes (8): ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), LoadingDots(), NewDocumentFlowController, academicYearOptions(), currentAcademicYear()

### Community 79 - "withNextPath"
Cohesion: 0.22
Nodes (6): LoginForm(), LoginScreen(), useNextPath(), AUTH_PATHS, getSafeNextPath(), withNextPath()

### Community 80 - "charter-content.tsx"
Cohesion: 0.33
Nodes (4): CharterContent(), COMMITMENTS, SANCTIONS, metadata

### Community 81 - "profile-document-grid.tsx"
Cohesion: 0.10
Nodes (14): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), DocumentCard(), getPageItems(), PageItem (+6 more)

### Community 82 - "documents-content.tsx"
Cohesion: 0.10
Nodes (14): DocumentsContent(), EmptyResults(), SUGGESTIONS, DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS (+6 more)

### Community 83 - "format.ts"
Cohesion: 0.17
Nodes (13): DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ProfileStats(), ProfileStatsProps, RatingMeta(), buildDocumentBreadcrumb() (+5 more)

### Community 84 - "useBodyScrollLock"
Cohesion: 0.31
Nodes (6): DocumentReportDialog(), getFocusableElements(), handleKeyDown(), FilterField(), FilterSheet(), useBodyScrollLock()

### Community 85 - "api.ts"
Cohesion: 0.12
Nodes (26): ApiResponse, DocumentCreatePayload, DocumentReactionPayload, PaginatedResponse, RejectReportPayload, ReportDocumentPayload, SignalementDocumentSummary, Document (+18 more)

### Community 86 - "public-profile-content.tsx"
Cohesion: 0.20
Nodes (11): PublicProfileContent(), PublicProfileView(), usePublicProfileSummary(), usePublicUserProfile(), usePublicUserDocuments(), endpoints, getPublicUserProfile(), listPublicUserDocuments() (+3 more)

### Community 87 - "src/index.ts"
Cohesion: 0.20
Nodes (12): useForgotPassword(), useLogin(), useRegister(), forgotPassword(), getMe(), getSession(), login(), register() (+4 more)

### Community 88 - "header.tsx"
Cohesion: 0.19
Nodes (9): ContributeSection(), UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, Header(), HeaderSearch() (+1 more)

### Community 89 - "apiFetch"
Cohesion: 0.27
Nodes (9): ModerationDecisionInput, useModerationDecision(), apiFetch(), applyModerationAction(), getReport(), listReports(), rejectReport(), ModerationActionPayload (+1 more)

### Community 90 - "use-new-document-flow.ts"
Cohesion: 0.31
Nodes (10): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult, UploadFailure (+2 more)

### Community 91 - "admin-dashboard.tsx"
Cohesion: 0.29
Nodes (9): AdminDashboard(), AdminDashboardSkeleton(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, useAdminStats(), formatNumber() (+1 more)

### Community 92 - "@tanstack/react-query"
Cohesion: 0.36
Nodes (8): useFavoriteDocuments(), useMyDocuments(), BulkAction, useProfileDocuments(), listFavoriteDocuments(), listMyDocuments(), queryKeys, @tanstack/react-query

### Community 93 - "document-card.tsx"
Cohesion: 0.22
Nodes (7): DocumentCardAction(), CardVariant, DocumentCardProps, DownloadsMeta(), GridContent(), SearchListContent(), isDocumentOwner()

### Community 94 - "favorites-content.tsx"
Cohesion: 0.24
Nodes (4): FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata

### Community 95 - "confirm-dialog.tsx"
Cohesion: 0.28
Nodes (6): INITIAL_NOTIFICATIONS, ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps, TONE_STYLES

### Community 96 - "admin-mobile-menu.tsx"
Cohesion: 0.46
Nodes (5): AdminMobileMenu(), AdminSidebar(), ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 97 - "document-upload-schema.ts"
Cohesion: 0.29
Nodes (5): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT, zod

### Community 98 - "new-document-flow.tsx"
Cohesion: 0.33
Nodes (3): NewDocumentFlow(), NewDocumentForm(), metadata

### Community 99 - "footer.tsx"
Cohesion: 0.38
Nodes (3): Footer(), FOOTER_LINKS, MOBILE_NAV_LINKS

### Community 100 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 101 - "[id]/modifier/page.tsx"
Cohesion: 0.33
Nodes (3): EditDocumentContent(), EditDocumentSkeleton(), EditDocumentPageProps

### Community 103 - "use-download-document.ts"
Cohesion: 0.60
Nodes (4): DownloadVariables, saveFile(), useDownloadDocument(), downloadDocument()

### Community 104 - "profile-header.tsx"
Cohesion: 0.50
Nodes (3): ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser

## Knowledge Gaps
- **465 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+460 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 609 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `search-filters.tsx`, `filiere-detail-content.tsx`, `container.tsx`, `admin-users-content.tsx`, `lucide-react`, `use-documents-search.ts`, `web/package.json`, `cn`, `category-section.tsx`, `categories-content.tsx`, `ue-filters.tsx`, `register-screen.tsx`, `api/documents.ts`, `ue-documents-content.tsx`, `button.tsx`, `document-detail-page.tsx`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `auth-select.tsx`, `useSession`, `pdf-viewer.tsx`, `useAcademicTree`, `next`, `edit-document-content.tsx`, `profile-skeleton.tsx`, `auth-modal.tsx`, `profil/page.tsx`, `new-document-form.tsx`, `withNextPath`, `profile-document-grid.tsx`, `documents-content.tsx`, `useBodyScrollLock`, `public-profile-content.tsx`, `header.tsx`, `use-new-document-flow.ts`, `admin-dashboard.tsx`, `@tanstack/react-query`, `confirm-dialog.tsx`, `admin-mobile-menu.tsx`, `new-document-flow.tsx`, `footer.tsx`, `[id]/modifier/page.tsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `filiere-detail-content.tsx`, `lucide-react`, `use-documents-search.ts`, `web/package.json`, `categories-content.tsx`, `admin-recent-activity.tsx`, `document-detail.ts`, `react`, `register-screen.tsx`, `ue-documents-content.tsx`, `button.tsx`, `edit-profile-content.tsx`, `useAcademicTree`, `lib/profile.ts`, `profile-skeleton.tsx`, `profil/page.tsx`, `withNextPath`, `charter-content.tsx`, `profile-document-grid.tsx`, `documents-content.tsx`, `header.tsx`, `favorites-content.tsx`, `admin-mobile-menu.tsx`, `new-document-flow.tsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `search-filters.tsx`, `container.tsx`, `lucide-react`, `category-section.tsx`, `categories-content.tsx`, `ue-filters.tsx`, `document-detail.ts`, `react`, `register-screen.tsx`, `ue-documents-content.tsx`, `button.tsx`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `auth-select.tsx`, `useSession`, `pdf-viewer.tsx`, `useAcademicTree`, `edit-document-content.tsx`, `lib/profile.ts`, `new-document-form.tsx`, `profile-document-grid.tsx`, `documents-content.tsx`, `useBodyScrollLock`, `admin-dashboard.tsx`, `document-card.tsx`, `confirm-dialog.tsx`, `admin-mobile-menu.tsx`, `OnboardingFlow`, `DocumentOwnerMenu`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _465 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `filiere-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1330049261083744 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0945945945945946 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09758454106280193 - nodes in this community are weakly interconnected._