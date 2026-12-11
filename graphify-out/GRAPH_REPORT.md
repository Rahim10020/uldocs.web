# Graph Report - uldocs  (2026-12-11)

## Corpus Check
- 438 files · ~140,040 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2171 nodes · 6654 edges · 95 communities (85 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9a5a11f7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- CopyrightReportFlow
- mocks/admin-academic.ts
- format.ts
- mocks/documents.ts
- mocks/two-factor.ts
- biome.json
- mocks/reports.ts
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- document-card.tsx
- document-detail-page.tsx
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- apiFetch
- problem-report-form.tsx
- devDependencies
- routes/documents.ts
- react
- pdf-viewer.tsx
- uldocs
- api.ts
- Product Brief : UL Docs
- cn
- scripts
- admin-tree-content.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- copyright-report-flow.tsx
- web/AGENTS.md
- categories-content.tsx
- filiere-detail-content.tsx
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- withNextPath
- admin-settings-content.tsx
- academic-navigation.ts
- mocks/admin.ts
- lib/document-upload.ts
- next
- admin-academic-tree.ts
- container.tsx
- use-documents.ts
- query-keys.ts
- enums.ts
- admin-evolution-chart.tsx
- use-new-document-flow.ts
- next-path.ts
- useNewDocumentFlow
- recherche/page.tsx
- utilisateurs/[id]/page.tsx
- ue-documents-content.tsx
- confirm-dialog.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- OnboardingFlow
- avatar-upload.tsx
- skeleton.tsx
- api/reports.ts
- report-detail-content.tsx
- admin-documents-content.tsx
- @tanstack/react-query
- admin-audit-content.tsx
- use-download-document.ts
- useAcademicTree
- admin-users-content.tsx
- useAdminSettings
- admin-user-detail-content.tsx
- use-admin-documents-search.ts
- app/layout.tsx
- moderation-content.tsx
- routes.ts
- api/documents.ts
- src/index.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 164 edges
2. `react` - 127 edges
3. `lucide-react` - 99 edges
4. `mockRequest()` - 81 edges
5. `routes` - 77 edges
6. `apiFetch()` - 63 edges
7. `ApiError` - 63 edges
8. `next` - 55 edges
9. `useSession()` - 52 edges
10. `Button()` - 46 edges

## Surprising Connections (you probably didn't know these)
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts

## Import Cycles
- None detected.

## Communities (95 total, 1 thin omitted)

### Community 0 - "CopyrightReportFlow"
Cohesion: 0.20
Nodes (6): CopyrightReportPageContent(), CopyrightReportFlow(), handleProofChange(), CopyrightReportStep, useSubmitCopyrightReport(), submitCopyrightReport()

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (49): refreshMockAcademic(), assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe() (+41 more)

### Community 2 - "format.ts"
Cohesion: 0.18
Nodes (12): AdminDashboard(), AdminDashboardSkeleton(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, AdminUserDetailStatistics(), useAdminStats() (+4 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (34): getUeContextByName(), resetMockAdminState(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec (+26 more)

### Community 4 - "mocks/two-factor.ts"
Cohesion: 0.23
Nodes (12): cancelMockTwoFactorSetup(), createMockTwoFactorSetup(), DEMO_RECOVERY_CODES, getMockTwoFactorStatus(), pendingSetups, readEnabledAdminIds(), verifyMockTwoFactorSetup(), writeEnabledAdminIds() (+4 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "mocks/reports.ts"
Cohesion: 0.18
Nodes (22): getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), ensureActionable(), getMockReport() (+14 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (28): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+20 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.21
Nodes (20): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+12 more)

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

### Community 14 - "document-card.tsx"
Cohesion: 0.08
Nodes (26): AdminDocumentsSkeleton(), SKELETON_KEYS, AdminUserRecentDocuments(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ProfileStats(), ProfileStatsProps (+18 more)

### Community 15 - "document-detail-page.tsx"
Cohesion: 0.10
Nodes (21): DocumentActionBar(), DocumentDetailPage(), DocumentDetailSkeleton(), DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentPreview(), DocumentShareButton() (+13 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.06
Nodes (67): ApiError, getUeContext(), getMockAdminUser(), listMockAudit(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), updateMockAdminUser() (+59 more)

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

### Community 23 - "apiFetch"
Cohesion: 0.09
Nodes (22): AdminTwoFactorSetup(), OtpCodeInput(), SetupStep, ADMIN_SETTINGS_QUERY_KEY, useUpdateAdminSettings(), TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus() (+14 more)

### Community 24 - "problem-report-form.tsx"
Cohesion: 0.19
Nodes (14): ProblemReportForm(), ProblemReportFormProps, formControlClass, useSubmitProblemReport(), submitProblemReport(), PROBLEM_DETAILS_MAX_LENGTH, PROBLEM_DOCUMENT_URL_MAX_LENGTH, PROBLEM_EMAIL_MAX_LENGTH (+6 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, resetReactions(), setReaction(), VOTES_DOCUMENT

### Community 27 - "react"
Cohesion: 0.11
Nodes (30): AdminAccountMenu(), AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, DocumentReportDialog(), CopyrightReportDialog() (+22 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.06
Nodes (40): DocumentDownloadButton(), DownloadVariant, PdfViewer, DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop() (+32 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "api.ts"
Cohesion: 0.05
Nodes (48): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+40 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "cn"
Cohesion: 0.08
Nodes (28): AdminFloatingControls(), MobileFilterRow(), COPYRIGHT_MOTIF, DetailsStep(), SuccessStep(), TypeChip(), UeTypeChips(), HeaderSearch() (+20 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "admin-tree-content.tsx"
Cohesion: 0.07
Nodes (54): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+46 more)

### Community 35 - "copy-pdf-worker.mjs"
Cohesion: 0.33
Nodes (5): appRoot, reactPdfPackage, require, workerSource, workerTarget

### Community 36 - "Données Académiques de l'Université de Lomé (UL)"
Cohesion: 0.33
Nodes (5): 1. Structure de la Base, 2. Données détaillées (Filières & UE), Données Académiques de l'Université de Lomé (UL), Liste des entités (15), 🎯 Objectif

### Community 37 - "__tests__/documents.test.ts"
Cohesion: 0.32
Nodes (4): app, nodeEnv, port, supertest

### Community 38 - "Dépendances autorisées du projet"
Cohesion: 0.33
Nodes (5): Backend (`apps/api`), Dépendances autorisées du projet, Frontend (`apps/web`), Outils de qualité de code, Règle stricte

### Community 39 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, cors, express, shared

### Community 40 - "copyright-report-flow.tsx"
Cohesion: 0.10
Nodes (27): CopyrightReportFlowProps, buildCopyrightReportFormData(), COPYRIGHT_EMAIL_MAX_LENGTH, COPYRIGHT_MESSAGE_MAX_LENGTH, COPYRIGHT_MESSAGE_MIN_LENGTH, COPYRIGHT_NAME_MAX_LENGTH, COPYRIGHT_NAME_MIN_LENGTH, COPYRIGHT_PROOF_ACCEPT (+19 more)

### Community 42 - "categories-content.tsx"
Cohesion: 0.19
Nodes (9): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+1 more)

### Community 43 - "filiere-detail-content.tsx"
Cohesion: 0.09
Nodes (24): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailContent(), FiliereDetailSkeleton(), SKELETON_KEYS (+16 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (34): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+26 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.11
Nodes (26): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthLink(), AuthMobileTopBar(), LoginForm(), Step (+18 more)

### Community 49 - "withNextPath"
Cohesion: 0.13
Nodes (15): AdminAccess(), CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ModerationAccess(), ContributeButtonLink() (+7 more)

### Community 50 - "admin-settings-content.tsx"
Cohesion: 0.11
Nodes (14): ConfigurationSection(), Section, SECTIONS, SecuritySection(), metadata, INITIAL_NOTIFICATIONS, ProfileSettings(), FloatingInput (+6 more)

### Community 51 - "academic-navigation.ts"
Cohesion: 0.19
Nodes (15): SearchFilters(), FiliereFilters(), useFiliereFilters(), formatNiveau(), formatSemestre(), AcademicFiliere, AcademicNiveau, AcademicSemestre (+7 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (25): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+17 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.14
Nodes (25): ContributeSection(), UploadStep(), handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+17 more)

### Community 60 - "next"
Cohesion: 0.08
Nodes (17): metadata, SKELETON_KEYS, AdminDocumentEditPageProps, metadata, metadata, metadata, metadata, metadata (+9 more)

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.07
Nodes (56): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+48 more)

### Community 62 - "container.tsx"
Cohesion: 0.11
Nodes (16): FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), EmptyResults(), SUGGESTIONS, metadata (+8 more)

### Community 63 - "use-documents.ts"
Cohesion: 0.31
Nodes (6): SEARCH_SUGGESTION_LIMIT, SEARCH_SUGGESTION_MIN_LENGTH, useSearchSuggestions(), useSimilarDocuments(), listDocuments(), DocumentSearchParams

### Community 64 - "query-keys.ts"
Cohesion: 0.19
Nodes (16): AdminUserDetailContent(), UpdateAdminUserVariables, useAdminUserUpdate(), useAdminUser(), getAdminStats(), getAdminUser(), listAdminDocuments(), listAdminUsers() (+8 more)

### Community 65 - "enums.ts"
Cohesion: 0.22
Nodes (8): ACTIONS_AUDIT, AdminStatsPeriod, AuditTargetType, PERIODES_STATS_ADMIN, STATUTS_DOCUMENT, SujetProblemeSupport, SUJETS_PROBLEME_SUPPORT, TYPES_CIBLE_AUDIT

### Community 66 - "admin-evolution-chart.tsx"
Cohesion: 0.22
Nodes (17): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+9 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.18
Nodes (15): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues, validValues (+7 more)

### Community 68 - "next-path.ts"
Cohesion: 0.10
Nodes (9): AuthModal(), ForgotPasswordScreen(), LoginScreen(), RegisterScreen(), useAppShellInert(), useNextPath(), useRegister(), AUTH_PATHS (+1 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 70 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 71 - "utilisateurs/[id]/page.tsx"
Cohesion: 0.33
Nodes (3): AdminUserDetailSkeleton(), AdminUserPageProps, metadata

### Community 72 - "ue-documents-content.tsx"
Cohesion: 0.13
Nodes (17): UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, DocumentResults(), DocumentResultsSkeleton(), SearchResultsHeader() (+9 more)

### Community 73 - "confirm-dialog.tsx"
Cohesion: 0.09
Nodes (20): AdminDocumentMenu(), ConfirmDialog(), ConfirmDialogProps, TONE_STYLES, DocumentOwnerMenuProps, ActionMenu(), ActionMenuItem, ActionMenuProps (+12 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.17
Nodes (9): EditProfileContent(), EditProfileForm(), metadata, useUpdateProfile(), AcademicSelection, EditProfileFormValues, editProfileSchema, FaculteTree (+1 more)

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.12
Nodes (15): DocumentEditContext, EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions() (+7 more)

### Community 76 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 78 - "avatar-upload.tsx"
Cohesion: 0.24
Nodes (9): AvatarUpload(), handleFileChange(), AVATAR_ACCEPT, AVATAR_ACCEPTED_TYPES, AVATAR_MAX_SIZE_BYTES, AVATAR_MAX_SIZE_MB, AVATAR_TYPE_OPTIONS, validateAvatarFile() (+1 more)

### Community 79 - "skeleton.tsx"
Cohesion: 0.14
Nodes (8): AdminShellSkeleton(), SIMILAR_SKELETON_KEYS, VIEWER_THUMBNAIL_SKELETON_KEYS, ConfirmCancelDialog(), NewDocumentFlow(), NewDocumentForm(), metadata, Skeleton()

### Community 80 - "api/reports.ts"
Cohesion: 0.27
Nodes (8): AdminNotifications(), ModerationDashboard(), useOpenReportsCount(), useReports(), getReport(), listReports(), RejectReportPayload, ReportSearchParams

### Community 83 - "report-detail-content.tsx"
Cohesion: 0.05
Nodes (56): AdminModerationReportPageProps, metadata, ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationDecisionForm() (+48 more)

### Community 85 - "admin-documents-content.tsx"
Cohesion: 0.14
Nodes (18): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), AdminDocumentsToolbar(), SearchFiltersProps, SheetOptions, TypeFilterRow() (+10 more)

### Community 87 - "@tanstack/react-query"
Cohesion: 0.12
Nodes (22): useAdminDocumentBulkDelete(), useDeleteDocument(), useForgotPassword(), useUploadAvatar(), deleteMyAccount(), forgotPassword(), getMe(), getSession() (+14 more)

### Community 88 - "admin-audit-content.tsx"
Cohesion: 0.14
Nodes (22): AdminRecentActivity(), AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, AdminUserModerationHistory(), useAdminAuditSearch() (+14 more)

### Community 89 - "use-download-document.ts"
Cohesion: 0.28
Nodes (7): DownloadVariables, saveFile(), useDownloadDocument(), UpdateDocumentVariables, useUpdateDocument(), downloadDocument(), updateDocument()

### Community 90 - "useAcademicTree"
Cohesion: 0.12
Nodes (24): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileHeader(), ProfileTabs(), TabLink(), EditProfilePanel(), useAcademicTree() (+16 more)

### Community 91 - "admin-users-content.tsx"
Cohesion: 0.11
Nodes (28): AdminSearchResults(), AdminUsersContent(), PendingAction, UserAccountBadges(), AdminUsersFilters(), AdminUsersSkeleton(), confirmAction(), AdminUserPrivateInformation() (+20 more)

### Community 92 - "useAdminSettings"
Cohesion: 0.20
Nodes (6): AdminSettingsContent(), Footer(), FooterLinks(), Header(), PlatformAvailability(), useAdminSettings()

### Community 94 - "admin-user-detail-content.tsx"
Cohesion: 0.16
Nodes (18): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), actionColor(), AdminUserActionIconButton(), AdminUserActionTextButton(), AdminUserPublicProfileIconLink(), AdminUserDesktopActionBar() (+10 more)

### Community 96 - "use-admin-documents-search.ts"
Cohesion: 0.25
Nodes (8): AdminDocumentsContent(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "moderation-content.tsx"
Cohesion: 0.16
Nodes (8): metadata, ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, getPageItems(), PageItem, SearchPagination()

### Community 102 - "routes.ts"
Cohesion: 0.10
Nodes (23): AdminHeaderSearch(), RegisterSuccess(), ClassificationStep(), FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata, ProfileHeaderProps (+15 more)

### Community 103 - "api/documents.ts"
Cohesion: 0.09
Nodes (27): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), DocumentsCache, FavoriteVariables, patchCache() (+19 more)

### Community 105 - "src/index.ts"
Cohesion: 0.18
Nodes (11): ProfileSkeleton(), PublicProfileContent(), PublicProfileView(), PublicProfileRoute(), metadata, PublicProfilePageProps, usePublicUserProfile(), usePublicUserDocuments() (+3 more)

## Knowledge Gaps
- **535 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+530 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 728 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `CopyrightReportFlow`, `format.ts`, `use-documents-search.ts`, `web/package.json`, `document-card.tsx`, `document-detail-page.tsx`, `apiFetch`, `problem-report-form.tsx`, `pdf-viewer.tsx`, `cn`, `admin-tree-content.tsx`, `copyright-report-flow.tsx`, `categories-content.tsx`, `filiere-detail-content.tsx`, `register-screen.tsx`, `withNextPath`, `admin-settings-content.tsx`, `academic-navigation.ts`, `lib/document-upload.ts`, `next`, `admin-academic-tree.ts`, `container.tsx`, `use-documents.ts`, `admin-evolution-chart.tsx`, `use-new-document-flow.ts`, `next-path.ts`, `recherche/page.tsx`, `utilisateurs/[id]/page.tsx`, `ue-documents-content.tsx`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `avatar-upload.tsx`, `skeleton.tsx`, `report-detail-content.tsx`, `admin-documents-content.tsx`, `admin-audit-content.tsx`, `admin-users-content.tsx`, `useAdminSettings`, `admin-user-detail-content.tsx`, `use-admin-documents-search.ts`, `app/layout.tsx`, `moderation-content.tsx`, `routes.ts`, `api/documents.ts`, `src/index.ts`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `CopyrightReportFlow`, `format.ts`, `document-card.tsx`, `document-detail-page.tsx`, `problem-report-form.tsx`, `react`, `pdf-viewer.tsx`, `admin-tree-content.tsx`, `copyright-report-flow.tsx`, `categories-content.tsx`, `filiere-detail-content.tsx`, `register-screen.tsx`, `admin-settings-content.tsx`, `lib/document-upload.ts`, `admin-academic-tree.ts`, `container.tsx`, `admin-evolution-chart.tsx`, `next-path.ts`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `OnboardingFlow`, `skeleton.tsx`, `report-detail-content.tsx`, `admin-documents-content.tsx`, `useAcademicTree`, `useAdminSettings`, `admin-user-detail-content.tsx`, `moderation-content.tsx`, `routes.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Why does `ApiError` connect `handlers.ts` to `mocks/admin-academic.ts`, `use-new-document-flow.ts`, `mocks/two-factor.ts`, `mocks/reports.ts`, `copyright-report-flow.tsx`, `src/index.ts`, `edit-document-content.tsx`, `document-detail-page.tsx`, `register-screen.tsx`, `admin-settings-content.tsx`, `report-detail-content.tsx`, `apiFetch`, `@tanstack/react-query`, `mocks/admin.ts`, `admin-users-content.tsx`, `admin-user-detail-content.tsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _535 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/admin-academic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `biome.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._