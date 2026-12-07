# Graph Report - uldocs  (2026-12-07)

## Corpus Check
- 422 files · ~136,444 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2111 nodes · 6416 edges · 92 communities (81 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6eb55070`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- mocks/admin-academic.ts
- report-detail-content.tsx
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- register-screen.tsx
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- cn
- document-options-sheet.tsx
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- admin-two-factor-setup.tsx
- admin-tree-mobile.tsx
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- pdf-viewer.tsx
- uldocs
- problem-report-form.tsx
- Product Brief : UL Docs
- PdfViewer
- scripts
- useSession
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- copyright-report-flow.tsx
- web/AGENTS.md
- document-detail.ts
- routes.ts
- Backlog MVP — ce qu'il reste à faire
- forgot-password-screen.tsx
- admin-academic-tree.ts
- favorites-content.tsx
- academic-navigation.ts
- mocks/admin.ts
- lib/document-upload.ts
- format.ts
- container.tsx
- api.ts
- login-screen.tsx
- admin-audit-content.tsx
- use-new-document-flow.ts
- auth-select.tsx
- useNewDocumentFlow
- mocks/copyright.ts
- action-menu.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- entity-dialog.tsx
- admin-tree-content.tsx
- mocks/users.ts
- profil/[id]/page.tsx
- admin-documents-content.tsx
- use-download-document.ts
- ue-documents-content.tsx
- search-filters.tsx
- apiFetch
- admin-evolution-chart.tsx
- src/index.ts
- next
- lib/profile.ts
- queryKeys
- lucide-react
- document-detail-page.tsx
- app/layout.tsx
- server.ts
- @tanstack/react-query
- moderation-content.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 164 edges
2. `react` - 121 edges
3. `lucide-react` - 94 edges
4. `mockRequest()` - 78 edges
5. `routes` - 75 edges
6. `apiFetch()` - 61 edges
7. `ApiError` - 59 edges
8. `next` - 54 edges
9. `useSession()` - 46 edges
10. `@tanstack/react-query` - 43 edges

## Surprising Connections (you probably didn't know these)
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (92 total, 2 thin omitted)

### Community 0 - "react"
Cohesion: 0.13
Nodes (18): AdminSidebar(), ConfirmDialogProps, TONE_STYLES, BottomSheet(), BottomSheetBreakpoint, BottomSheetProps, BottomSheetSize, BREAKPOINTS (+10 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (49): refreshMockAcademic(), assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe() (+41 more)

### Community 2 - "report-detail-content.tsx"
Cohesion: 0.06
Nodes (52): AdminModerationReportPageProps, metadata, COPYRIGHT_MOTIF, ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), ReportStatus(), STATUS_TONES (+44 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.08
Nodes (36): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+28 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.08
Nodes (36): AdminSearchContent(), AdminSearchResults(), AdminSearchSkeleton(), metadata, ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent() (+28 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "register-screen.tsx"
Cohesion: 0.13
Nodes (17): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), OnboardingFlow(), handleContinue(), handleFinish() (+9 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (27): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+19 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.23
Nodes (14): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+6 more)

### Community 10 - "web/package.json"
Cohesion: 0.04
Nodes (44): dependencies, clsx, @hookform/resolvers, lucide-react, next, react, react-dom, react-hook-form (+36 more)

### Community 11 - "package.json"
Cohesion: 0.10
Nodes (19): description, devDependencies, @biomejs/biome, prettier, turbo, engines, node, name (+11 more)

### Community 12 - "Règles du projet UL Docs"
Cohesion: 0.10
Nodes (19): 📐 Architecture frontend (`apps/web`), 🤖 Astuces de workflow IA, ⚙️ Commandes, 🎯 Contexte, 🧱 Conventions de nommage, 🖱️ Curseur des éléments interactifs, 📚 Documentation de référence (À LIRE OBLIGATOIREMENT), 🧩 Décomposition des écrans & composants (+11 more)

### Community 13 - "shared/package.json"
Cohesion: 0.12
Nodes (15): devDependencies, typescript, vitest, exports, typescript, vitest, main, name (+7 more)

### Community 14 - "cn"
Cohesion: 0.06
Nodes (46): AdminFloatingControls(), ConfigurationSection(), Section, SECTIONS, PdfToolbar(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), ClassificationStep() (+38 more)

### Community 15 - "document-options-sheet.tsx"
Cohesion: 0.19
Nodes (11): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant (+3 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.11
Nodes (43): ApiError, getUeContext(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), updateMockAdminUser(), createMockDocument(), updateMockDocument() (+35 more)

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

### Community 23 - "admin-two-factor-setup.tsx"
Cohesion: 0.09
Nodes (22): AdminTwoFactorSetup(), OtpCodeInput(), SetupStep, TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus(), cancelAdminTwoFactorSetup(), createAdminTwoFactorSetup() (+14 more)

### Community 24 - "admin-tree-mobile.tsx"
Cohesion: 0.24
Nodes (11): AcademicNodeActions(), AdminTreeRow(), CHECKBOX_CENTER_LEFT, EMPTY_PADDING, ROW_PADDING, getNodeKindLabel(), NODE_KIND_ADD_LABELS, AcademicNode (+3 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.16
Nodes (24): getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), ensureActionable(), getMockReport() (+16 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.13
Nodes (12): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PAGE_WIDTH_CLASS, pageElementId(), PdfPage(), PdfPageSkeleton() (+4 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "problem-report-form.tsx"
Cohesion: 0.07
Nodes (23): AdminSettingsContent(), metadata, Footer(), FooterLinks(), Header(), PlatformAvailability(), ProblemReportDialog(), ProblemReportForm() (+15 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "PdfViewer"
Cohesion: 0.24
Nodes (6): PageStepper(), commit(), PagePicker(), commit(), PdfViewer(), clampPage()

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "useSession"
Cohesion: 0.20
Nodes (15): AdminAccountMenu(), AdminHeader(), AdminMobileMenu(), AdminShell(), instant, DesktopAccountMenu(), DocumentCardAction(), MobileMenu() (+7 more)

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

### Community 40 - "copyright-report-flow.tsx"
Cohesion: 0.09
Nodes (24): CopyrightReportDialog(), CopyrightReportFlow(), CopyrightReportFlowProps, CopyrightReportStep, formControlClass, useSubmitCopyrightReport(), submitCopyrightReport(), buildCopyrightReportFormData() (+16 more)

### Community 42 - "document-detail.ts"
Cohesion: 0.17
Nodes (18): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), ReactionVariables, useDocumentReaction(), setDocumentReaction() (+10 more)

### Community 43 - "routes.ts"
Cohesion: 0.12
Nodes (18): AdminHeaderSearch(), AdminNotifications(), CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink() (+10 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.14
Nodes (19): AuthLink(), ForgotPasswordScreen(), FloatingInput, FloatingInputProps, LoadingDots(), PasswordInput, PasswordInputProps, useForgotPassword() (+11 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.26
Nodes (15): AdminTreeDesktop(), buildVisibleRows(), walk(), findNode(), FlatAcademicNode, flattenTree(), getChildren(), getExpandableKeys() (+7 more)

### Community 50 - "favorites-content.tsx"
Cohesion: 0.29
Nodes (3): FavoritesContent(), FavoritesList(), metadata

### Community 51 - "academic-navigation.ts"
Cohesion: 0.08
Nodes (30): FiliereDetailContent(), FiliereDetailSkeleton(), FilierePageProps, metadata, useFiliereFilters(), FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS (+22 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (31): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+23 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.13
Nodes (27): ContributeSection(), UploadStep(), handleFilesAdd(), academicYearOptions(), ACCEPT_BY_FORMAT, addFilesToSelection(), currentAcademicYear(), DocumentFormDataInput (+19 more)

### Community 61 - "format.ts"
Cohesion: 0.19
Nodes (15): AcademicDocBadge(), AcademicNodeCard(), AdminSearchResults(), AdminTreeMobile(), AdminDashboard(), AdminDashboardSkeleton(), AdminStatCard(), DETAIL_TONES (+7 more)

### Community 62 - "container.tsx"
Cohesion: 0.11
Nodes (16): FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), EmptyResults(), SUGGESTIONS, metadata (+8 more)

### Community 63 - "api.ts"
Cohesion: 0.05
Nodes (58): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+50 more)

### Community 64 - "login-screen.tsx"
Cohesion: 0.13
Nodes (6): AuthModal(), LoginForm(), LoginScreen(), RegisterScreen(), useAppShellInert(), useNextPath()

### Community 66 - "admin-audit-content.tsx"
Cohesion: 0.15
Nodes (21): AdminRecentActivity(), AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, useAdminAuditSearch(), useAdminAudit() (+13 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.18
Nodes (14): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues, validValues (+6 more)

### Community 68 - "auth-select.tsx"
Cohesion: 0.27
Nodes (9): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), AuthSelectOption, AuthSelectProps (+1 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.13
Nodes (10): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+2 more)

### Community 71 - "mocks/copyright.ts"
Cohesion: 0.23
Nodes (10): handleProofChange(), copyrightReportSchema, validateCopyrightProof(), copyrightReports, getMockCopyrightReports(), MockCopyrightReport, resetMockCopyrightReports(), submitMockCopyrightReport() (+2 more)

### Community 73 - "action-menu.tsx"
Cohesion: 0.12
Nodes (12): AdminDocumentMenu(), DocumentOwnerMenu(), DocumentOwnerMenuProps, ActionMenu(), ActionMenuItem, ActionMenuProps, DesktopItem(), ItemIcon() (+4 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.17
Nodes (9): EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, ProfileLocked(), ButtonLink(), useUpdateProfile(), EditProfileFormValues (+1 more)

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.08
Nodes (23): AdminDocumentEditPageProps, metadata, DocumentEditContext, EditDocumentContent(), EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps (+15 more)

### Community 76 - "entity-dialog.tsx"
Cohesion: 0.13
Nodes (20): EntityDialog(), dismiss(), Modal(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS (+12 more)

### Community 77 - "admin-tree-content.tsx"
Cohesion: 0.08
Nodes (50): AdminTreeContent(), SKELETON_KEYS, useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre() (+42 more)

### Community 78 - "mocks/users.ts"
Cohesion: 0.10
Nodes (21): analyses, anglais, clearStoredSessionUserId(), CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser() (+13 more)

### Community 79 - "profil/[id]/page.tsx"
Cohesion: 0.33
Nodes (4): PublicProfileContent(), PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 81 - "admin-documents-content.tsx"
Cohesion: 0.10
Nodes (23): AdminDocumentsContent(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, getPageItems(), PageItem (+15 more)

### Community 83 - "use-download-document.ts"
Cohesion: 0.53
Nodes (5): DownloadVariables, saveFile(), useDownloadAction(), useDownloadDocument(), downloadDocument()

### Community 84 - "ue-documents-content.tsx"
Cohesion: 0.09
Nodes (28): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SKELETON_KEYS, UeDocumentsContent(), UeDocumentsSkeleton() (+20 more)

### Community 85 - "search-filters.tsx"
Cohesion: 0.10
Nodes (29): AdminTreeToolbar(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), MobileFilterRow(), SearchFilters(), SearchFiltersProps (+21 more)

### Community 86 - "apiFetch"
Cohesion: 0.11
Nodes (24): SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), ADMIN_SETTINGS_QUERY_KEY, useUpdateAdminSettings(), useLogin(), usePublicUserProfile(), useRegister() (+16 more)

### Community 87 - "admin-evolution-chart.tsx"
Cohesion: 0.20
Nodes (18): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+10 more)

### Community 88 - "src/index.ts"
Cohesion: 0.20
Nodes (15): UpdateAdminUserVariables, useAdminUserUpdate(), usePublicUserDocuments(), getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery() (+7 more)

### Community 89 - "next"
Cohesion: 0.07
Nodes (21): metadata, SKELETON_KEYS, metadata, metadata, metadata, metadata, metadata, AdminAccess() (+13 more)

### Community 90 - "lib/profile.ts"
Cohesion: 0.07
Nodes (35): metadata, BADGE_ICONS, ProfileBadges(), ProfileContent(), ProfileDetails(), DocumentsQuery, ProfileHeader(), ProfileHeaderProps (+27 more)

### Community 91 - "queryKeys"
Cohesion: 0.17
Nodes (11): ProfileDocumentGrid(), ProfileTabs(), TabLink(), useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments() (+3 more)

### Community 95 - "lucide-react"
Cohesion: 0.16
Nodes (10): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+2 more)

### Community 96 - "document-detail-page.tsx"
Cohesion: 0.13
Nodes (13): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, SimilarDocuments(), DocumentPageProps (+5 more)

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 103 - "@tanstack/react-query"
Cohesion: 0.12
Nodes (22): DocumentReportDialog(), useAdminDocumentBulkDelete(), DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), BulkAction (+14 more)

### Community 105 - "moderation-content.tsx"
Cohesion: 0.12
Nodes (17): ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, ModerationDecisionInput, useModerationDecision(), useOpenReportsCount() (+9 more)

## Knowledge Gaps
- **531 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+526 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 719 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `report-detail-content.tsx`, `admin-users-content.tsx`, `register-screen.tsx`, `use-documents-search.ts`, `web/package.json`, `cn`, `document-options-sheet.tsx`, `admin-two-factor-setup.tsx`, `admin-tree-mobile.tsx`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `useSession`, `copyright-report-flow.tsx`, `routes.ts`, `forgot-password-screen.tsx`, `admin-academic-tree.ts`, `academic-navigation.ts`, `lib/document-upload.ts`, `format.ts`, `container.tsx`, `login-screen.tsx`, `admin-audit-content.tsx`, `use-new-document-flow.ts`, `auth-select.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `entity-dialog.tsx`, `admin-tree-content.tsx`, `profil/[id]/page.tsx`, `admin-documents-content.tsx`, `ue-documents-content.tsx`, `search-filters.tsx`, `apiFetch`, `admin-evolution-chart.tsx`, `next`, `lib/profile.ts`, `queryKeys`, `lucide-react`, `document-detail-page.tsx`, `app/layout.tsx`, `@tanstack/react-query`, `moderation-content.tsx`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `react`, `report-detail-content.tsx`, `admin-users-content.tsx`, `register-screen.tsx`, `document-options-sheet.tsx`, `admin-tree-mobile.tsx`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `PdfViewer`, `useSession`, `copyright-report-flow.tsx`, `document-detail.ts`, `routes.ts`, `forgot-password-screen.tsx`, `lib/document-upload.ts`, `format.ts`, `container.tsx`, `login-screen.tsx`, `auth-select.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `entity-dialog.tsx`, `admin-tree-content.tsx`, `admin-documents-content.tsx`, `ue-documents-content.tsx`, `search-filters.tsx`, `admin-evolution-chart.tsx`, `queryKeys`, `lucide-react`, `@tanstack/react-query`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `ApiError` connect `handlers.ts` to `document-detail-page.tsx`, `mocks/admin-academic.ts`, `report-detail-content.tsx`, `use-new-document-flow.ts`, `admin-users-content.tsx`, `register-screen.tsx`, `mocks/copyright.ts`, `edit-document-content.tsx`, `mocks/users.ts`, `forgot-password-screen.tsx`, `apiFetch`, `admin-two-factor-setup.tsx`, `mocks/admin.ts`, `lib/profile.ts`, `mocks/reports.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _531 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.12698412698412698 - nodes in this community are weakly interconnected._
- **Should `mocks/admin-academic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.057902973395931145 - nodes in this community are weakly interconnected._