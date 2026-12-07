# Graph Report - uldocs  (2026-12-07)

## Corpus Check
- 422 files · ~136,408 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2110 nodes · 6384 edges · 106 communities (93 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6789addf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminTreeContent
- mocks/admin-academic.ts
- moderation-content.tsx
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
- button.tsx
- document-options-sheet.tsx
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- admin-two-factor-setup.tsx
- report-detail-content.tsx
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- pdf-viewer.tsx
- uldocs
- problem-report-form.tsx
- Product Brief : UL Docs
- mocks/academic.ts
- scripts
- document-detail-page.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- copyright-report-flow.tsx
- web/AGENTS.md
- document-detail.ts
- lucide-react
- Backlog MVP — ce qu'il reste à faire
- login-form.tsx
- admin-academic-tree.ts
- admin-settings-content.tsx
- filiere-detail-content.tsx
- mocks/admin.ts
- lib/document-upload.ts
- container.tsx
- admin-dashboard.tsx
- useAcademicTree
- api.ts
- login-screen.tsx
- next
- document-card.tsx
- use-new-document-flow.ts
- AuthSelect
- useNewDocumentFlow
- auth-schemas.ts
- mocks/copyright.ts
- forgot-password-screen.tsx
- react
- edit-profile-content.tsx
- edit-document-content.tsx
- entity-dialog.tsx
- apiFetch
- mocks/users.ts
- admin/profil/page.tsx
- contribute-link.tsx
- admin-documents-content.tsx
- @tanstack/react-query
- use-download-document.ts
- admin-audit-content.tsx
- cn
- src/index.ts
- admin-evolution-chart.tsx
- api/admin.ts
- admin-page-guard.tsx
- public-profile-content.tsx
- use-profile-documents.ts
- admin-tree-content.tsx
- CopyrightReportFlow
- use-admin-settings.ts
- admin-documents-filters.tsx
- skeleton.tsx
- api/support.ts
- app/layout.tsx
- mocks/support.ts
- server.ts
- recherche/page.tsx
- OnboardingFlow
- api/documents.ts
- RegisterScreen
- use-report.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 160 edges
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

## Communities (106 total, 4 thin omitted)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "moderation-content.tsx"
Cohesion: 0.07
Nodes (42): metadata, COPYRIGHT_MOTIF, ModerationContent(), ModerationDashboard(), ModerationFilters(), ModerationFiltersProps, ModerationCardsSkeleton(), ModerationPageSkeleton() (+34 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (33): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+25 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.05
Nodes (62): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+54 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "register-screen.tsx"
Cohesion: 0.20
Nodes (13): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), Step, STEP_CONTENT, STEPS (+5 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (27): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+19 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.22
Nodes (19): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+11 more)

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

### Community 14 - "button.tsx"
Cohesion: 0.09
Nodes (27): EmptyResults(), SUGGESTIONS, ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), UploadStep(), ConfirmDialog() (+19 more)

### Community 15 - "document-options-sheet.tsx"
Cohesion: 0.18
Nodes (12): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant (+4 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.12
Nodes (42): request(), ApiError, getUeContext(), listMockAudit(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), updateMockAdminUser() (+34 more)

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
Nodes (23): AdminTwoFactorSetup(), OtpCodeInput(), SetupStep, TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus(), cancelAdminTwoFactorSetup(), createAdminTwoFactorSetup() (+15 more)

### Community 24 - "report-detail-content.tsx"
Cohesion: 0.13
Nodes (12): AdminModerationReportPageProps, metadata, ModerationAccess(), ReportStatus(), STATUS_TONES, ReportDecisionSummary(), ReportDetailContent(), ReportDetailSkeleton() (+4 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.15
Nodes (26): resetMockAdminState(), getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), ensureActionable() (+18 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.09
Nodes (18): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PageStepper(), commit(), PAGE_WIDTH_CLASS, pageElementId() (+10 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "problem-report-form.tsx"
Cohesion: 0.24
Nodes (11): ProblemReportForm(), ProblemReportFormProps, PROBLEM_DETAILS_MAX_LENGTH, PROBLEM_DOCUMENT_URL_MAX_LENGTH, PROBLEM_EMAIL_MAX_LENGTH, ProblemReportFormOutput, ProblemReportFormValues, problemReportSchema (+3 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.12
Nodes (18): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+10 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-detail-page.tsx"
Cohesion: 0.14
Nodes (13): AdminDocumentMenu(), DocumentDetailPage(), SimilarDocuments(), DocumentCardAction(), DocumentOwnerMenu(), useDeleteDocument(), useDocument(), copyWithTextarea() (+5 more)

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
Cohesion: 0.13
Nodes (20): CopyrightReportFlowProps, formControlClass, buildCopyrightReportFormData(), COPYRIGHT_EMAIL_MAX_LENGTH, COPYRIGHT_MESSAGE_MAX_LENGTH, COPYRIGHT_MESSAGE_MIN_LENGTH, COPYRIGHT_NAME_MAX_LENGTH, COPYRIGHT_NAME_MIN_LENGTH (+12 more)

### Community 42 - "document-detail.ts"
Cohesion: 0.20
Nodes (14): DocumentReaction(), vote(), ReactionVariant, VOTES, useDocumentReaction(), applyReaction(), BreadcrumbItem, buildDocumentBreadcrumb() (+6 more)

### Community 43 - "lucide-react"
Cohesion: 0.11
Nodes (19): AdminHeader(), AdminHeaderSearch(), AdminNotifications(), FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata, DocumentOwnerMenuProps (+11 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "login-form.tsx"
Cohesion: 0.24
Nodes (10): AuthLink(), LoginForm(), RegisterForm(), FloatingInput, FloatingInputProps, LoadingDots(), PasswordInput, PasswordInputProps (+2 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (31): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+23 more)

### Community 50 - "admin-settings-content.tsx"
Cohesion: 0.12
Nodes (10): AdminSettingsContent(), ConfigurationSection(), Section, SECTIONS, SecuritySection(), metadata, Toggle(), ToggleProps (+2 more)

### Community 51 - "filiere-detail-content.tsx"
Cohesion: 0.06
Nodes (45): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SearchFilters(), FiliereDetailContent(), FiliereDetailSkeleton() (+37 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.12
Nodes (24): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+16 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.14
Nodes (21): ContributeSection(), handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, getDocumentFormat() (+13 more)

### Community 60 - "container.tsx"
Cohesion: 0.15
Nodes (7): Hero(), metadata, Footer(), FooterLinks(), Header(), HeaderShell(), Container()

### Community 61 - "admin-dashboard.tsx"
Cohesion: 0.28
Nodes (10): AdminDashboard(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, useAdminStats(), getAdminStats(), formatNumber() (+2 more)

### Community 62 - "useAcademicTree"
Cohesion: 0.11
Nodes (21): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, FAQ_ITEMS, FaqSection(), HomeContent() (+13 more)

### Community 63 - "api.ts"
Cohesion: 0.06
Nodes (53): AuditCard(), AuditTableRow(), ADMIN_AUDIT_PAGE_SIZE, AUDIT_ACTION_ICONS, AUDIT_ACTION_LABELS, AUDIT_ACTION_OPTIONS, AUDIT_PERIOD_LABELS, AUDIT_PERIOD_OPTIONS (+45 more)

### Community 64 - "login-screen.tsx"
Cohesion: 0.22
Nodes (3): AuthModal(), LoginScreen(), useAppShellInert()

### Community 65 - "next"
Cohesion: 0.08
Nodes (22): BADGE_ICONS, ProfileBadges(), ProfileDocumentGrid(), INITIAL_NOTIFICATIONS, ProfileSettings(), ProfileTabs(), TabLink(), MobileBackButton() (+14 more)

### Community 66 - "document-card.tsx"
Cohesion: 0.12
Nodes (23): AdminRecentActivity(), DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), ModerationReportCard(), ReportDetailView(), CardVariant, DocumentCardProps (+15 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.17
Nodes (15): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues (+7 more)

### Community 68 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 70 - "auth-schemas.ts"
Cohesion: 0.27
Nodes (8): emailSchema, ForgotPasswordFormValues, forgotPasswordSchema, LoginFormValues, loginSchema, passwordSchema, RegisterFormValues, registerSchema

### Community 71 - "mocks/copyright.ts"
Cohesion: 0.29
Nodes (8): validateCopyrightProof(), copyrightReports, getMockCopyrightReports(), MockCopyrightReport, resetMockCopyrightReports(), submitMockCopyrightReport(), validReport, CopyrightReportPayload

### Community 72 - "forgot-password-screen.tsx"
Cohesion: 0.26
Nodes (7): ForgotPasswordScreen(), useForgotPassword(), useNextPath(), forgotPassword(), AUTH_PATHS, getSafeNextPath(), withNextPath()

### Community 73 - "react"
Cohesion: 0.10
Nodes (16): AdminShell(), AdminSidebar(), instant, ActionMenu(), ActionMenuProps, DesktopItem(), ItemIcon(), itemStyles() (+8 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.17
Nodes (10): EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, useUpdateProfile(), resolveAcademicSelection(), EditProfileFormValues, editProfileSchema (+2 more)

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.09
Nodes (19): AdminDocumentEditPageProps, metadata, DocumentEditContext, EditDocumentContent(), EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps (+11 more)

### Community 76 - "entity-dialog.tsx"
Cohesion: 0.14
Nodes (19): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS (+11 more)

### Community 77 - "apiFetch"
Cohesion: 0.11
Nodes (46): useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre(), useCreateAdminUe(), useDeleteAdminFaculte() (+38 more)

### Community 78 - "mocks/users.ts"
Cohesion: 0.10
Nodes (20): analyses, anglais, clearStoredSessionUserId(), droitPrive, economie, genieLogiciel, getMockSessionUser(), getSessionStorage() (+12 more)

### Community 79 - "admin/profil/page.tsx"
Cohesion: 0.14
Nodes (11): metadata, ProfileContent(), PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), ProfileTabContent(), PublicProfileRoute(), metadata, PublicProfilePageProps (+3 more)

### Community 80 - "contribute-link.tsx"
Cohesion: 0.17
Nodes (10): CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+2 more)

### Community 81 - "admin-documents-content.tsx"
Cohesion: 0.11
Nodes (19): AdminDocumentsContent(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, DocumentCardSkeleton(), SearchResultsHeader() (+11 more)

### Community 82 - "@tanstack/react-query"
Cohesion: 0.21
Nodes (12): PublicProfileView(), useAdminDocumentBulkDelete(), ReactionVariables, BulkAction, usePublicUserDocuments(), deleteDocument(), listDocuments(), setDocumentReaction() (+4 more)

### Community 83 - "use-download-document.ts"
Cohesion: 0.39
Nodes (7): DownloadButton(), DownloadVariables, saveFile(), useDownloadAction(), download(), useDownloadDocument(), downloadDocument()

### Community 84 - "admin-audit-content.tsx"
Cohesion: 0.12
Nodes (14): AdminAuditContent(), AUDIT_SKELETON_COLUMNS, SKELETON_ROWS, UeDocumentsContent(), UeDocumentsSkeleton(), MatierePageProps, metadata, DocumentResults() (+6 more)

### Community 85 - "cn"
Cohesion: 0.10
Nodes (26): AdminFloatingControls(), MobileFilterRow(), SearchFiltersProps, SheetOptions, PdfToolbar(), TypeFilterRow(), UeFilters(), TypeChip() (+18 more)

### Community 86 - "src/index.ts"
Cohesion: 0.14
Nodes (17): ModerationDecisionInput, useModerationDecision(), useRegister(), getMe(), getSession(), login(), register(), updateProfile() (+9 more)

### Community 87 - "admin-evolution-chart.tsx"
Cohesion: 0.20
Nodes (18): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+10 more)

### Community 88 - "api/admin.ts"
Cohesion: 0.25
Nodes (12): UpdateAdminUserVariables, useAdminUserUpdate(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser(), apiFetchPaginated() (+4 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.12
Nodes (9): metadata, SKELETON_KEYS, metadata, metadata, metadata, metadata, AdminAccess(), AdminPageGuard() (+1 more)

### Community 90 - "public-profile-content.tsx"
Cohesion: 0.15
Nodes (13): DocumentsQuery, ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileStats(), ProfileStatsProps, PublicProfileContent(), PublicProfileDocuments() (+5 more)

### Community 91 - "use-profile-documents.ts"
Cohesion: 0.29
Nodes (9): ProfileDetails(), useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), useProfileSummary(), listFavoriteDocuments() (+1 more)

### Community 92 - "admin-tree-content.tsx"
Cohesion: 0.32
Nodes (5): SKELETON_KEYS, AdminTreeToolbar(), useAdminAcademicTree(), PARENT_KIND, getAdminAcademicTree()

### Community 93 - "CopyrightReportFlow"
Cohesion: 0.29
Nodes (3): CopyrightReportPageContent(), CopyrightReportFlow(), handleProofChange()

### Community 94 - "use-admin-settings.ts"
Cohesion: 0.29
Nodes (7): PlatformAvailability(), ADMIN_SETTINGS_QUERY_KEY, useAdminSettings(), useUpdateAdminSettings(), getAdminSettings(), updateAdminSettings(), AdminSettingsUpdatePayload

### Community 95 - "admin-documents-filters.tsx"
Cohesion: 0.20
Nodes (12): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), FilterField(), FilterSheet(), SearchInput(), SearchInputProps (+4 more)

### Community 96 - "skeleton.tsx"
Cohesion: 0.15
Nodes (8): AdminDashboardSkeleton(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentPageProps, Skeleton()

### Community 97 - "api/support.ts"
Cohesion: 0.39
Nodes (5): useSubmitCopyrightReport(), useSubmitProblemReport(), submitCopyrightReport(), submitProblemReport(), ProblemReportPayload

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "mocks/support.ts"
Cohesion: 0.36
Nodes (6): getMockProblemReports(), problemReports, resetMockProblemReports(), submitMockProblemReport(), PROBLEM_DETAILS_MIN_LENGTH, SUJETS_PROBLEME_SUPPORT

### Community 101 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 102 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 103 - "api/documents.ts"
Cohesion: 0.17
Nodes (15): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), useReportDocument(), UpdateDocumentVariables, useUpdateDocument() (+7 more)

### Community 105 - "use-report.ts"
Cohesion: 0.67
Nodes (3): ReportDetail(), useReport(), getReport()

## Knowledge Gaps
- **531 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+526 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 719 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `moderation-content.tsx`, `admin-users-content.tsx`, `register-screen.tsx`, `use-documents-search.ts`, `web/package.json`, `button.tsx`, `document-options-sheet.tsx`, `admin-two-factor-setup.tsx`, `report-detail-content.tsx`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `document-detail-page.tsx`, `copyright-report-flow.tsx`, `lucide-react`, `login-form.tsx`, `admin-academic-tree.ts`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `container.tsx`, `admin-dashboard.tsx`, `useAcademicTree`, `api.ts`, `login-screen.tsx`, `next`, `document-card.tsx`, `use-new-document-flow.ts`, `forgot-password-screen.tsx`, `edit-document-content.tsx`, `entity-dialog.tsx`, `admin/profil/page.tsx`, `contribute-link.tsx`, `admin-documents-content.tsx`, `@tanstack/react-query`, `admin-audit-content.tsx`, `cn`, `admin-evolution-chart.tsx`, `admin-page-guard.tsx`, `public-profile-content.tsx`, `use-profile-documents.ts`, `admin-tree-content.tsx`, `CopyrightReportFlow`, `use-admin-settings.ts`, `admin-documents-filters.tsx`, `skeleton.tsx`, `app/layout.tsx`, `recherche/page.tsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `AdminTreeContent`, `moderation-content.tsx`, `admin-users-content.tsx`, `register-screen.tsx`, `button.tsx`, `document-options-sheet.tsx`, `report-detail-content.tsx`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `copyright-report-flow.tsx`, `document-detail.ts`, `lucide-react`, `login-form.tsx`, `admin-academic-tree.ts`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `container.tsx`, `admin-dashboard.tsx`, `useAcademicTree`, `login-screen.tsx`, `next`, `document-card.tsx`, `AuthSelect`, `react`, `edit-document-content.tsx`, `admin-documents-content.tsx`, `use-download-document.ts`, `admin-audit-content.tsx`, `admin-evolution-chart.tsx`, `admin-tree-content.tsx`, `CopyrightReportFlow`, `admin-documents-filters.tsx`, `skeleton.tsx`, `OnboardingFlow`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Why does `ApiError` connect `handlers.ts` to `next`, `document-detail-page.tsx`, `use-new-document-flow.ts`, `admin-users-content.tsx`, `mocks/admin-academic.ts`, `register-screen.tsx`, `mocks/copyright.ts`, `mocks/support.ts`, `edit-document-content.tsx`, `mocks/users.ts`, `login-form.tsx`, `src/index.ts`, `admin-two-factor-setup.tsx`, `report-detail-content.tsx`, `mocks/admin.ts`, `public-profile-content.tsx`, `mocks/reports.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _531 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `moderation-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09581646423751687 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.054706163401815576 - nodes in this community are weakly interconnected._