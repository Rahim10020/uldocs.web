# Graph Report - uldocs  (2026-12-13)

## Corpus Check
- 482 files · ~153,825 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2415 nodes · 7449 edges · 118 communities (103 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 102 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3805fa0b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- use-admin-copyright-reports.ts
- mocks/admin-academic.ts
- handlers.ts
- mocks/documents.ts
- admin-two-factor-setup.tsx
- biome.json
- ApiError
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- fixtures.ts
- admin-evolution-chart.tsx
- tasks
- mocks/users.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- profile-preferences.tsx
- api/auth.ts
- devDependencies
- routes/documents.ts
- react
- pdf-viewer.tsx
- uldocs
- mocks/academic.ts
- Product Brief : UL Docs
- copyright-report-flow.tsx
- scripts
- apiFetch
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- problem-report-form.tsx
- web/AGENTS.md
- formatNumber
- academic-navigation.ts
- Backlog MVP — ce qu'il reste à faire
- isSentryEnabled
- register-screen.tsx
- admin-users-content.tsx
- lucide-react
- user.ts
- mocks/admin.ts
- lib/document-upload.ts
- admin-page-guard.tsx
- admin-academic-tree.ts
- container.tsx
- src/index.ts
- api/admin.ts
- entity-dialog.tsx
- api.ts
- use-new-document-flow.ts
- admin-settings-content.tsx
- useNewDocumentFlow
- useAcademicTree
- enums.ts
- mocks/copyright.ts
- confirm-dialog.tsx
- admin-users-content.test.tsx
- document-action-bar.tsx
- upload-step.tsx
- next
- dependencies
- edit-document-content.tsx
- api/reports.ts
- routes.ts
- mocks/preferences.ts
- lib/reports.ts
- use-download-document.ts
- search-filters.tsx
- document-detail.ts
- recherche/page.tsx
- admin-audit-content.tsx
- edit-profile-content.tsx
- search-bar.tsx
- admin-user-detail-content.tsx
- use-admin-settings.ts
- document-detail-page.test.tsx
- admin/moderation/[id]/page.tsx
- devDependencies
- admin-documents-content.tsx
- admin-shell.tsx
- app/layout.tsx
- scripts
- DocumentDetail
- academic-content.test.ts
- cn
- moderation-content.test.tsx
- use-favorite-document.ts
- avatar-upload.tsx
- document-preview.tsx
- academic-selection.ts
- document-download-button.tsx
- charter-content.tsx
- report-detail-content.tsx
- PdfViewer
- arborescence/page.tsx
- retraits-auteur/[id]/page.tsx
- clampPage
- DocumentOwnerMenu
- server.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 173 edges
2. `react` - 133 edges
3. `lucide-react` - 102 edges
4. `mockRequest()` - 91 edges
5. `routes` - 82 edges
6. `apiFetch()` - 69 edges
7. `ApiError` - 69 edges
8. `useSession()` - 59 edges
9. `next` - 58 edges
10. `Button()` - 49 edges

## Surprising Connections (you probably didn't know these)
- `updatePreferences()` --calls--> `mockRequest()`  [EXTRACTED]
  apps/web/__tests__/lib/mocks/preferences.test.ts → apps/web/lib/mocks/handlers.ts
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (118 total, 6 thin omitted)

### Community 0 - "use-admin-copyright-reports.ts"
Cohesion: 0.23
Nodes (12): AdminCopyrightReportDetail(), useAdminCopyrightReport(), useAdminCopyrightReports(), useDecideAdminCopyrightReport(), usePendingAdminCopyrightReports(), decideAdminCopyrightReport(), getAdminCopyrightReport(), listAdminCopyrightReports() (+4 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (49): refreshMockAcademic(), assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe() (+41 more)

### Community 2 - "handlers.ts"
Cohesion: 0.13
Nodes (30): getUeContext(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), createMockDocument(), updateMockDocument(), delay(), mockRequest() (+22 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (36): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+28 more)

### Community 4 - "admin-two-factor-setup.tsx"
Cohesion: 0.09
Nodes (23): AdminTwoFactorSetup(), OtpCodeInput(), SetupStep, TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus(), cancelAdminTwoFactorSetup(), createAdminTwoFactorSetup() (+15 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "ApiError"
Cohesion: 0.14
Nodes (30): ApiError, getMockAdminUser(), decideMockCopyrightReport(), getMockCopyrightReport(), getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction() (+22 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (29): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+21 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.11
Nodes (28): AdminDocumentsContent(), useAdminDocumentsSearch(), DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres() (+20 more)

### Community 10 - "web/package.json"
Cohesion: 0.11
Nodes (18): shared, @types/node, typescript, vitest, name, packageManager, private, version (+10 more)

### Community 11 - "package.json"
Cohesion: 0.10
Nodes (19): description, devDependencies, @biomejs/biome, prettier, turbo, engines, node, name (+11 more)

### Community 12 - "Règles du projet UL Docs"
Cohesion: 0.10
Nodes (19): 📐 Architecture frontend (`apps/web`), 🤖 Astuces de workflow IA, ⚙️ Commandes, 🎯 Contexte, 🧱 Conventions de nommage, 🖱️ Curseur des éléments interactifs, 📚 Documentation de référence (À LIRE OBLIGATOIREMENT), 🧩 Décomposition des écrans & composants (+11 more)

### Community 13 - "shared/package.json"
Cohesion: 0.12
Nodes (15): devDependencies, typescript, vitest, exports, typescript, vitest, main, name (+7 more)

### Community 14 - "fixtures.ts"
Cohesion: 0.06
Nodes (30): mockedDocuments, mockedSearch, refetch, mockedUseSession, mockedListDocuments, mockedTrackEvent, documentFixture(), documentListItemFixture() (+22 more)

### Community 15 - "admin-evolution-chart.tsx"
Cohesion: 0.20
Nodes (18): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+10 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "mocks/users.ts"
Cohesion: 0.08
Nodes (31): mockAcademic, analyses, anglais, changeMockPassword(), clearStoredSessionUserId(), deleteMockAccount(), droitPrive, economie (+23 more)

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

### Community 23 - "profile-preferences.tsx"
Cohesion: 0.18
Nodes (15): ProfilePreferences(), AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp() (+7 more)

### Community 24 - "api/auth.ts"
Cohesion: 0.21
Nodes (11): EditProfileForm(), useLogin(), useUpdateProfile(), useUploadAvatar(), getMe(), getSession(), login(), updateProfile() (+3 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "react"
Cohesion: 0.11
Nodes (29): AdminAccountMenu(), AdminMobileMenu(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, CopyrightReportDialog(), DesktopAccountMenu() (+21 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.14
Nodes (11): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PAGE_WIDTH_CLASS, pageElementId(), PdfPage(), PdfPageSkeleton() (+3 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "mocks/academic.ts"
Cohesion: 0.11
Nodes (20): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), MockFiliere, MockNiveau, MockSemestre (+12 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "copyright-report-flow.tsx"
Cohesion: 0.09
Nodes (25): CopyrightReportPageContent(), CopyrightReportFlow(), handleProofChange(), CopyrightReportFlowProps, CopyrightReportStep, buildCopyrightReportFormData(), COPYRIGHT_EMAIL_MAX_LENGTH, COPYRIGHT_MESSAGE_MAX_LENGTH (+17 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "apiFetch"
Cohesion: 0.11
Nodes (38): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+30 more)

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
Cohesion: 0.29
Nodes (6): Backend (`apps/api`), Dépendances autorisées du projet, Frontend (`apps/web`), Outils de qualité de code, Règle stricte, Tests frontend (`apps/web`)

### Community 39 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, cors, express, shared

### Community 40 - "problem-report-form.tsx"
Cohesion: 0.17
Nodes (15): ProblemReportForm(), ProblemReportFormProps, formControlClass, useSubmitProblemReport(), submitProblemReport(), PROBLEM_DETAILS_MAX_LENGTH, PROBLEM_DETAILS_MIN_LENGTH, PROBLEM_DOCUMENT_URL_MAX_LENGTH (+7 more)

### Community 42 - "formatNumber"
Cohesion: 0.22
Nodes (10): AdminDashboard(), AdminDashboardSkeleton(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, metadata, useAdminStats() (+2 more)

### Community 43 - "academic-navigation.ts"
Cohesion: 0.12
Nodes (20): FiliereDetailContent(), FiliereDetailSkeleton(), FilierePageProps, metadata, useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre (+12 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 45 - "isSentryEnabled"
Cohesion: 0.37
Nodes (7): ErrorPage(), onRequestError(), register(), isSentryEnabled(), sanitizeSentryEvent(), sentryOptions, @sentry/nextjs

### Community 48 - "register-screen.tsx"
Cohesion: 0.06
Nodes (38): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthLink(), AuthMobileTopBar(), AuthModal(), ForgotPasswordScreen() (+30 more)

### Community 49 - "admin-users-content.tsx"
Cohesion: 0.14
Nodes (18): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), PendingAction, UserAccountBadges(), AdminUsersFilters(), AdminUsersSkeleton(), ADMIN_USER_ACTION_LABELS (+10 more)

### Community 50 - "lucide-react"
Cohesion: 0.09
Nodes (28): AdminRecentActivity(), DocumentDetailSkeleton(), DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), DocumentPageProps, ReportDetailView() (+20 more)

### Community 51 - "user.ts"
Cohesion: 0.18
Nodes (15): AdminUserDetailIdentity(), AdminUserPrivateInformation(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), LANGUE_LABELS, LANGUE_OPTIONS, ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS (+7 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (28): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+20 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.16
Nodes (17): handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, getDocumentFormat(), getFileExtension() (+9 more)

### Community 60 - "admin-page-guard.tsx"
Cohesion: 0.14
Nodes (7): metadata, metadata, AdminCopyrightReportsContent(), metadata, metadata, AdminPageGuard(), AdminShellSkeleton()

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.14
Nodes (32): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+24 more)

### Community 62 - "container.tsx"
Cohesion: 0.09
Nodes (23): Hero(), HomeContent(), DocumentsContent(), SIMILAR_SKELETON_KEYS, metadata, UeDocumentsContent(), UeDocumentsSkeleton(), MatierePageProps (+15 more)

### Community 63 - "src/index.ts"
Cohesion: 0.15
Nodes (21): useAdminDocumentBulkDelete(), useDocument(), useFavoriteDocuments(), useMyDocuments(), BulkAction, useProfileDocuments(), useReportDocument(), UpdateDocumentVariables (+13 more)

### Community 64 - "api/admin.ts"
Cohesion: 0.26
Nodes (13): AdminSearchResults(), useAdminAudit(), useAdminDocuments(), useAdminUsers(), getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit() (+5 more)

### Community 65 - "entity-dialog.tsx"
Cohesion: 0.11
Nodes (25): EntityDialog(), dismiss(), SearchFilters(), FiliereFilters(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, formatNiveau(), formatSemestre() (+17 more)

### Community 66 - "api.ts"
Cohesion: 0.11
Nodes (27): useAdminAcademicTree(), getAdminAcademicTree(), request(), AdminAcademicCounts, AdminFaculteBulkDeletePayload, AdminFaculteBulkDeleteResult, AdminFaculteCreatePayload, AdminFaculteTree (+19 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.18
Nodes (14): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues (+6 more)

### Community 68 - "admin-settings-content.tsx"
Cohesion: 0.09
Nodes (16): AdminSettingsContent(), ConfigurationSection(), Section, SECTIONS, SecuritySection(), metadata, ProfileSettings(), MobileBackButton() (+8 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 70 - "useAcademicTree"
Cohesion: 0.08
Nodes (28): Step, STEP_CONTENT, STEPS, CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, CategoryDetailContent() (+20 more)

### Community 71 - "enums.ts"
Cohesion: 0.10
Nodes (20): Document, Enseignant, Faculte, Filiere, ModerationAction, Niveau, Semestre, Signalement (+12 more)

### Community 72 - "mocks/copyright.ts"
Cohesion: 0.17
Nodes (15): copyrightReports, getInternalDocumentId(), getMockCopyrightReports(), getProofUrl(), listMockCopyrightReports(), MockCopyrightReport, proofFiles, proofUrls (+7 more)

### Community 73 - "confirm-dialog.tsx"
Cohesion: 0.08
Nodes (24): AdminDocumentMenu(), ConfirmCancelDialog(), NewDocumentForm(), SuccessStep(), ConfirmDialog(), ConfirmDialogProps, TONE_STYLES, ActionMenu() (+16 more)

### Community 74 - "admin-users-content.test.tsx"
Cohesion: 0.16
Nodes (12): AdminUsersContent(), UpdateAdminUserVariables, useAdminUserUpdate(), useAdminUsersSearch(), updateAdminUser(), mockedSearch, mockedTree, mockedUpdate (+4 more)

### Community 75 - "document-action-bar.tsx"
Cohesion: 0.23
Nodes (9): DocumentActionBar(), DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant, FavoriteButton(), useFavoriteToggle() (+1 more)

### Community 76 - "upload-step.tsx"
Cohesion: 0.24
Nodes (10): ContributeSection(), UploadStep(), fileSizeInKiloOctets(), MAX_UPLOAD_FILES, uploadAccept(), uploadFormatsLabel(), uploadSizeLabel(), formatFileSize() (+2 more)

### Community 77 - "next"
Cohesion: 0.05
Nodes (44): metadata, BADGE_ICONS, ProfileBadges(), ProfileContent(), ProfileDetails(), DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid() (+36 more)

### Community 78 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, clsx, @hookform/resolvers, lucide-react, next, posthog-js, react, react-dom (+7 more)

### Community 79 - "edit-document-content.tsx"
Cohesion: 0.11
Nodes (17): AdminDocumentEditPageProps, metadata, DocumentEditContext, EditDocumentContent(), EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps (+9 more)

### Community 80 - "api/reports.ts"
Cohesion: 0.11
Nodes (19): ReportDetail(), ModerationDecisionInput, useModerationDecision(), useModerationForm(), useReport(), useReports(), applyModerationAction(), getReport() (+11 more)

### Community 81 - "routes.ts"
Cohesion: 0.08
Nodes (22): AdminHeaderSearch(), AdminNotifications(), EmptyResults(), SUGGESTIONS, PreviewFallback(), ImageStatus, FavoritesContent(), FavoritesList() (+14 more)

### Community 82 - "mocks/preferences.ts"
Cohesion: 0.22
Nodes (13): DEFAULT_USER_PREFERENCES, getMockUserPreferences(), isLangue(), memoryStore, normalizePreferences(), PreferenceStore, readStore(), resetMockUserPreferences() (+5 more)

### Community 83 - "lib/reports.ts"
Cohesion: 0.13
Nodes (21): ModerationFilters(), ModerationFiltersProps, STATUS_TONES, MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput, ModerationDecisionFormValues (+13 more)

### Community 84 - "use-download-document.ts"
Cohesion: 0.15
Nodes (18): DownloadVariables, saveFile(), useDownloadDocument(), useRegister(), ANALYTICS_EVENTS, AnalyticsEvent, getPosthog(), isAnalyticsEnabled() (+10 more)

### Community 85 - "search-filters.tsx"
Cohesion: 0.11
Nodes (25): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), SearchFiltersProps, SheetOptions, TypeFilterRow(), UeFilters() (+17 more)

### Community 86 - "document-detail.ts"
Cohesion: 0.21
Nodes (11): vote(), DocumentCardAction(), BreadcrumbItem, buildDocumentBreadcrumb(), canPreviewDocument(), documentPageCount(), documentsHref(), isDocumentOwner() (+3 more)

### Community 87 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 88 - "admin-audit-content.tsx"
Cohesion: 0.14
Nodes (22): AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, AdminUserModerationHistory(), useAdminAuditSearch(), ADMIN_AUDIT_PAGE_SIZE (+14 more)

### Community 89 - "edit-profile-content.tsx"
Cohesion: 0.12
Nodes (11): AdminAccess(), NewDocumentFlow(), metadata, EditProfileContent(), metadata, ProfileLocked(), AUTH_PATHS, withNextPath() (+3 more)

### Community 90 - "search-bar.tsx"
Cohesion: 0.21
Nodes (8): SearchBar(), trackSearch(), SearchBarProps, SEARCH_SUGGESTION_LIMIT, SEARCH_SUGGESTION_MIN_LENGTH, useSearchSuggestions(), listDocuments(), mockedListDocuments

### Community 91 - "admin-user-detail-content.tsx"
Cohesion: 0.12
Nodes (18): actionColor(), AdminUserActionIconButton(), AdminUserActionTextButton(), AdminUserPublicProfileIconLink(), AdminUserDesktopActionBar(), AdminUserDetailContent(), confirmAction(), AdminUserDetailSkeleton() (+10 more)

### Community 92 - "use-admin-settings.ts"
Cohesion: 0.19
Nodes (10): Footer(), Header(), PlatformAvailability(), ADMIN_SETTINGS_QUERY_KEY, useAdminSettings(), useUpdateAdminSettings(), getAdminSettings(), updateAdminSettings() (+2 more)

### Community 93 - "document-detail-page.test.tsx"
Cohesion: 0.16
Nodes (13): DocumentDetailPage(), copyWithTextarea(), useShareDocument(), share(), useSimilarDocuments(), mockedDelete, mockedDownloadAction, mockedShare (+5 more)

### Community 94 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.18
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 95 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, jsdom, tailwindcss, @tailwindcss/turbopack, @testing-library/dom, @testing-library/jest-dom, @testing-library/react, @testing-library/user-event (+5 more)

### Community 96 - "admin-documents-content.tsx"
Cohesion: 0.28
Nodes (7): AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), SelectionCheckbox(), ViewButton(), ViewToggle(), SearchView

### Community 97 - "admin-shell.tsx"
Cohesion: 0.24
Nodes (7): AdminHeader(), AdminShell(), AdminSidebar(), instant, ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, prebuild, predev, start, test, test:watch

### Community 100 - "DocumentDetail"
Cohesion: 0.27
Nodes (10): DocumentReaction(), ReactionVariant, VOTES, ReactionVariables, useDocumentReaction(), setDocumentReaction(), applyReaction(), usefulPercentage() (+2 more)

### Community 101 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 102 - "cn"
Cohesion: 0.10
Nodes (26): AdminFloatingControls(), StatusFilterButton(), FAQ_ITEMS, FaqSection(), MobileFilterRow(), COPYRIGHT_MOTIF, DocumentReportDialog(), PdfToolbar() (+18 more)

### Community 103 - "moderation-content.test.tsx"
Cohesion: 0.11
Nodes (14): listAllPages(), useAllProfileDocuments(), mockedOpenCount, mockedReports, mockedSearch, mockedUseSession, mockSession(), refetch (+6 more)

### Community 104 - "use-favorite-document.ts"
Cohesion: 0.39
Nodes (7): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite()

### Community 105 - "avatar-upload.tsx"
Cohesion: 0.29
Nodes (8): AvatarUpload(), handleFileChange(), AVATAR_ACCEPT, AVATAR_ACCEPTED_TYPES, AVATAR_MAX_SIZE_BYTES, AVATAR_MAX_SIZE_MB, AVATAR_TYPE_OPTIONS, validateAvatarFile()

### Community 106 - "document-preview.tsx"
Cohesion: 0.29
Nodes (5): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, ImagePreview(), getPreviewKind()

### Community 107 - "academic-selection.ts"
Cohesion: 0.16
Nodes (11): PublicProfileView(), useSubmitCopyrightReport(), usePublicUserDocuments(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, ProfileAcademicInfo, endpoints (+3 more)

### Community 108 - "document-download-button.tsx"
Cohesion: 0.23
Nodes (8): DocumentDownloadButton(), DownloadVariant, DownloadButton(), useDownloadAction(), download(), toDownloadFileName(), download, mockedUseDownloadAction

### Community 109 - "charter-content.tsx"
Cohesion: 0.33
Nodes (4): CharterContent(), COMMITMENTS, SANCTIONS, metadata

### Community 110 - "report-detail-content.tsx"
Cohesion: 0.09
Nodes (28): metadata, ModerationAccess(), ModerationContent(), ModerationDashboard(), ModerationReportCard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), ReportStatus() (+20 more)

### Community 114 - "clampPage"
Cohesion: 0.60
Nodes (5): PageStepper(), commit(), PagePicker(), commit(), clampPage()

## Knowledge Gaps
- **610 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+605 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 841 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin-two-factor-setup.tsx`, `use-documents-search.ts`, `web/package.json`, `fixtures.ts`, `admin-evolution-chart.tsx`, `pdf-viewer.tsx`, `copyright-report-flow.tsx`, `apiFetch`, `problem-report-form.tsx`, `formatNumber`, `academic-navigation.ts`, `isSentryEnabled`, `register-screen.tsx`, `admin-users-content.tsx`, `lucide-react`, `admin-page-guard.tsx`, `admin-academic-tree.ts`, `container.tsx`, `src/index.ts`, `entity-dialog.tsx`, `use-new-document-flow.ts`, `admin-settings-content.tsx`, `useAcademicTree`, `confirm-dialog.tsx`, `document-action-bar.tsx`, `upload-step.tsx`, `next`, `edit-document-content.tsx`, `routes.ts`, `search-filters.tsx`, `recherche/page.tsx`, `admin-audit-content.tsx`, `search-bar.tsx`, `admin-user-detail-content.tsx`, `use-admin-settings.ts`, `document-detail-page.test.tsx`, `admin/moderation/[id]/page.tsx`, `admin-documents-content.tsx`, `admin-shell.tsx`, `app/layout.tsx`, `cn`, `avatar-upload.tsx`, `report-detail-content.tsx`, `arborescence/page.tsx`, `retraits-auteur/[id]/page.tsx`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `admin-evolution-chart.tsx`, `profile-preferences.tsx`, `react`, `pdf-viewer.tsx`, `copyright-report-flow.tsx`, `apiFetch`, `problem-report-form.tsx`, `formatNumber`, `register-screen.tsx`, `admin-users-content.tsx`, `lucide-react`, `admin-academic-tree.ts`, `container.tsx`, `admin-settings-content.tsx`, `useAcademicTree`, `confirm-dialog.tsx`, `document-action-bar.tsx`, `upload-step.tsx`, `next`, `edit-document-content.tsx`, `routes.ts`, `lib/reports.ts`, `search-filters.tsx`, `search-bar.tsx`, `admin-documents-content.tsx`, `admin-shell.tsx`, `DocumentDetail`, `document-preview.tsx`, `document-download-button.tsx`, `report-detail-content.tsx`, `PdfViewer`, `clampPage`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `admin-two-factor-setup.tsx`, `web/package.json`, `react`, `pdf-viewer.tsx`, `copyright-report-flow.tsx`, `problem-report-form.tsx`, `formatNumber`, `register-screen.tsx`, `admin-users-content.tsx`, `user.ts`, `admin-academic-tree.ts`, `container.tsx`, `admin-settings-content.tsx`, `useAcademicTree`, `confirm-dialog.tsx`, `document-action-bar.tsx`, `upload-step.tsx`, `next`, `edit-document-content.tsx`, `routes.ts`, `search-filters.tsx`, `admin-audit-content.tsx`, `edit-profile-content.tsx`, `search-bar.tsx`, `admin-user-detail-content.tsx`, `admin-documents-content.tsx`, `admin-shell.tsx`, `DocumentDetail`, `cn`, `avatar-upload.tsx`, `document-download-button.tsx`, `charter-content.tsx`, `report-detail-content.tsx`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _610 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/admin-academic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `handlers.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13109243697478992 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08780487804878048 - nodes in this community are weakly interconnected._