# Graph Report - uldocs  (2026-12-13)

## Corpus Check
- 483 files · ~154,682 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2425 nodes · 7486 edges · 109 communities (96 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 106 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3805fa0b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- client.ts
- mocks/admin-academic.ts
- handlers.ts
- mocks/documents.ts
- admin-two-factor-setup.tsx
- biome.json
- mocks/reports.ts
- compilerOptions
- 4. DTO publiques
- src/index.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- use-new-document-flow.test.tsx
- admin-evolution-chart.tsx
- tasks
- mocks/users.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- profile-preferences.tsx
- login-form.tsx
- devDependencies
- routes/documents.ts
- utils.ts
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
- forgot-password-screen.tsx
- filiere-detail-content.tsx
- Backlog MVP — ce qu'il reste à faire
- isSentryEnabled
- register-screen.tsx
- admin-users-content.tsx
- document-card.tsx
- user.ts
- mocks/admin.ts
- lib/document-upload.ts
- admin-page-guard.tsx
- admin-academic-tree.ts
- profile-document-grid.tsx
- api/documents.ts
- @tanstack/react-query
- entity-dialog.tsx
- api.ts
- use-new-document-flow.ts
- admin-settings-content.tsx
- useNewDocumentFlow
- documents-content.tsx
- enums.ts
- mocks/copyright.ts
- lucide-react
- useAcademicTree
- auth-modal.tsx
- login-screen.tsx
- next
- dependencies
- edit-document-content.tsx
- query-keys.ts
- button.tsx
- mocks/preferences.ts
- lib/reports.ts
- use-download-document.ts
- react
- ue-type-chips.tsx
- moderation-decision-form.tsx
- admin-audit-content.tsx
- routes.ts
- fixtures.ts
- admin-user-detail-content.tsx
- use-admin-settings.ts
- document-detail-page.test.tsx
- profil/[id]/page.tsx
- devDependencies
- admin-documents-content.tsx
- OnboardingFlow
- app/layout.tsx
- scripts
- AdminDocumentsContent
- RegisterScreen
- cn
- use-profile-documents.ts
- avatar-upload.tsx
- use-public-profile.ts
- report-detail-content.tsx
- server.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 173 edges
2. `react` - 133 edges
3. `lucide-react` - 102 edges
4. `mockRequest()` - 91 edges
5. `routes` - 83 edges
6. `apiFetch()` - 69 edges
7. `ApiError` - 69 edges
8. `useSession()` - 59 edges
9. `next` - 58 edges
10. `Button()` - 49 edges

## Surprising Connections (you probably didn't know these)
- `loginAs()` --calls--> `loginMock()`  [EXTRACTED]
  apps/web/__tests__/lib/mocks/admin-copyright-reports.test.ts → apps/web/lib/mocks/users.ts
- `updatePreferences()` --calls--> `mockRequest()`  [EXTRACTED]
  apps/web/__tests__/lib/mocks/preferences.test.ts → apps/web/lib/mocks/handlers.ts
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (109 total, 4 thin omitted)

### Community 0 - "client.ts"
Cohesion: 0.13
Nodes (18): AdminCopyrightReportDetail(), useAdminCopyrightReport(), useAdminCopyrightReports(), useDecideAdminCopyrightReport(), useSubmitCopyrightReport(), decideAdminCopyrightReport(), getAdminCopyrightReport(), listAdminCopyrightReports() (+10 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (49): refreshMockAcademic(), assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe() (+41 more)

### Community 2 - "handlers.ts"
Cohesion: 0.11
Nodes (45): ApiError, getDocumentFormat(), getUeContext(), listMockAudit(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), updateMockAdminUser() (+37 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (36): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+28 more)

### Community 4 - "admin-two-factor-setup.tsx"
Cohesion: 0.09
Nodes (23): AdminTwoFactorSetup(), OtpCodeInput(), SetupStep, TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus(), cancelAdminTwoFactorSetup(), createAdminTwoFactorSetup() (+15 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "mocks/reports.ts"
Cohesion: 0.15
Nodes (24): getMockDocument(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), ensureActionable(), getMockReport(), getReportOrThrow() (+16 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (29): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+21 more)

### Community 9 - "src/index.ts"
Cohesion: 0.21
Nodes (19): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+11 more)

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

### Community 14 - "use-new-document-flow.test.tsx"
Cohesion: 0.05
Nodes (33): useModerationForm(), facultyTreeFixture(), params, resetNavigation(), routerBack, routerPrefetch, routerPush, routerRefresh (+25 more)

### Community 15 - "admin-evolution-chart.tsx"
Cohesion: 0.19
Nodes (19): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+11 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "mocks/users.ts"
Cohesion: 0.09
Nodes (27): resetMockAdminState(), resetMockUserPreferences(), analyses, anglais, clearStoredSessionUserId(), droitPrive, economie, genieLogiciel (+19 more)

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
Cohesion: 0.38
Nodes (7): ProfilePreferences(), useUpdateUserPreferences(), useUserPreferences(), getMyPreferences(), updateMyPreferences(), UpdateUserPreferencesPayload, UserPreferences

### Community 24 - "login-form.tsx"
Cohesion: 0.24
Nodes (10): AuthLink(), RegisterForm(), ProfileSettings(), FloatingInput, FloatingInputProps, PasswordInput, PasswordInputProps, deleteMyAccount() (+2 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "utils.ts"
Cohesion: 0.10
Nodes (31): AdminAccountMenu(), AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, COPYRIGHT_MOTIF, DocumentReportDialog() (+23 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.06
Nodes (38): PdfViewer, DocumentReaction(), vote(), ReactionVariant, VOTES, PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton() (+30 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "mocks/academic.ts"
Cohesion: 0.13
Nodes (17): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+9 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "copyright-report-flow.tsx"
Cohesion: 0.09
Nodes (24): CopyrightReportPageContent(), CopyrightReportFlow(), handleProofChange(), CopyrightReportFlowProps, CopyrightReportStep, buildCopyrightReportFormData(), COPYRIGHT_EMAIL_MAX_LENGTH, COPYRIGHT_MESSAGE_MAX_LENGTH (+16 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "apiFetch"
Cohesion: 0.11
Nodes (37): AdminTreeContent(), SKELETON_KEYS, useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre() (+29 more)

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
Cohesion: 0.13
Nodes (20): ProblemReportForm(), ProblemReportFormProps, formControlClass, useSubmitProblemReport(), submitProblemReport(), getMockProblemReports(), problemReports, resetMockProblemReports() (+12 more)

### Community 42 - "forgot-password-screen.tsx"
Cohesion: 0.24
Nodes (9): useForgotPassword(), forgotPassword(), emailSchema, ForgotPasswordFormValues, forgotPasswordSchema, LoginFormValues, loginSchema, passwordSchema (+1 more)

### Community 43 - "filiere-detail-content.tsx"
Cohesion: 0.07
Nodes (36): CategoryDetailContent(), CategoryDetailSkeleton(), CategoryPageProps, metadata, FiliereDetailContent(), FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps (+28 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 45 - "isSentryEnabled"
Cohesion: 0.37
Nodes (7): ErrorPage(), onRequestError(), register(), isSentryEnabled(), sanitizeSentryEvent(), sentryOptions, @sentry/nextjs

### Community 48 - "register-screen.tsx"
Cohesion: 0.19
Nodes (14): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), Step, STEP_CONTENT, STEPS (+6 more)

### Community 49 - "admin-users-content.tsx"
Cohesion: 0.11
Nodes (22): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), PendingAction, UserAccountBadges(), AdminUsersFilters(), AdminUsersSkeleton(), metadata (+14 more)

### Community 50 - "document-card.tsx"
Cohesion: 0.08
Nodes (32): AdminDashboardSkeleton(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, DocumentTop(), SIMILAR_SKELETON_KEYS (+24 more)

### Community 51 - "user.ts"
Cohesion: 0.16
Nodes (17): AdminUserDetailIdentity(), AdminUserPrivateInformation(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), getInitial(), isLangue(), LANGUE_LABELS, LANGUE_OPTIONS (+9 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.12
Nodes (26): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+18 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.12
Nodes (26): ContributeSection(), UploadStep(), NewDocumentFlowController, handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS (+18 more)

### Community 60 - "admin-page-guard.tsx"
Cohesion: 0.05
Nodes (20): metadata, SKELETON_KEYS, AdminDashboard(), metadata, metadata, AdminModerationReportPageProps, metadata, metadata (+12 more)

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.12
Nodes (36): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+28 more)

### Community 62 - "profile-document-grid.tsx"
Cohesion: 0.08
Nodes (20): UeDocumentsContent(), UeDocumentsSkeleton(), UeDocumentsEmpty(), MatierePageProps, metadata, DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid() (+12 more)

### Community 63 - "api/documents.ts"
Cohesion: 0.17
Nodes (14): useAdminDocumentBulkDelete(), DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), BulkAction, useProfileDocumentBulkAction() (+6 more)

### Community 64 - "@tanstack/react-query"
Cohesion: 0.15
Nodes (20): AdminSearchResults(), useAdminAudit(), useAdminDocuments(), useAdminUsers(), useAdminStats(), UpdateAdminUserVariables, useAdminUserUpdate(), useAdminUser() (+12 more)

### Community 65 - "entity-dialog.tsx"
Cohesion: 0.11
Nodes (23): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+15 more)

### Community 66 - "api.ts"
Cohesion: 0.10
Nodes (29): useAdminAcademicTree(), getAdminAcademicTree(), AdminAcademicCounts, AdminFaculteBulkDeletePayload, AdminFaculteBulkDeleteResult, AdminFaculteCreatePayload, AdminFaculteTree, AdminFaculteUpdatePayload (+21 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.16
Nodes (16): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), readPdfPageCount(), metadata (+8 more)

### Community 68 - "admin-settings-content.tsx"
Cohesion: 0.18
Nodes (8): ConfigurationSection(), Section, SECTIONS, SecuritySection(), TEXT_FIELD_FOCUS_CLASS, Toggle(), ToggleProps, changePassword()

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.11
Nodes (13): EditProfilePanel(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed() (+5 more)

### Community 70 - "documents-content.tsx"
Cohesion: 0.13
Nodes (15): Hero(), HomeContent(), DocumentsContent(), EmptyResults(), SUGGESTIONS, CategorySection(), DocumentSection(), DocumentSectionProps (+7 more)

### Community 71 - "enums.ts"
Cohesion: 0.18
Nodes (10): ActionDemandeRetrait, ACTIONS_AUDIT, ACTIONS_DEMANDE_RETRAIT, AuditTargetType, Langue, StatutDemandeRetrait, STATUTS_DEMANDE_RETRAIT, STATUTS_DOCUMENT (+2 more)

### Community 72 - "mocks/copyright.ts"
Cohesion: 0.16
Nodes (18): validateCopyrightProof(), copyrightReports, decideMockCopyrightReport(), getInternalDocumentId(), getMockCopyrightReport(), getMockCopyrightReports(), getProofUrl(), listMockCopyrightReports() (+10 more)

### Community 73 - "lucide-react"
Cohesion: 0.06
Nodes (40): DocumentActionBar(), DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar() (+32 more)

### Community 74 - "useAcademicTree"
Cohesion: 0.15
Nodes (13): AdminUsersContent(), AdminUserDetailContent(), confirmAction(), useAcademicTree(), useAdminUsersSearch(), getAdminUserUpdatePayload(), getAcademicTree(), mockedSearch (+5 more)

### Community 75 - "auth-modal.tsx"
Cohesion: 0.23
Nodes (3): AuthModal(), ForgotPasswordScreen(), useAppShellInert()

### Community 76 - "login-screen.tsx"
Cohesion: 0.27
Nodes (4): LoginForm(), LoginScreen(), useNextPath(), getSafeNextPath()

### Community 77 - "next"
Cohesion: 0.09
Nodes (27): metadata, ProfileBadges(), ProfileContent(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton() (+19 more)

### Community 78 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, clsx, @hookform/resolvers, lucide-react, next, posthog-js, react, react-dom (+7 more)

### Community 79 - "edit-document-content.tsx"
Cohesion: 0.05
Nodes (37): AdminDocumentEditPageProps, metadata, DocumentEditContext, EditDocumentContent(), EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps (+29 more)

### Community 80 - "query-keys.ts"
Cohesion: 0.10
Nodes (28): ReportDetail(), EditProfileForm(), useLogin(), ModerationDecisionInput, useModerationDecision(), useRegister(), useReport(), useReports() (+20 more)

### Community 81 - "button.tsx"
Cohesion: 0.09
Nodes (20): AdminFloatingControls(), ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), NewDocumentForm(), SuccessStep(), FavoritesContent(), FavoritesList() (+12 more)

### Community 82 - "mocks/preferences.ts"
Cohesion: 0.33
Nodes (10): DEFAULT_USER_PREFERENCES, getMockUserPreferences(), isLangue(), memoryStore, normalizePreferences(), PreferenceStore, readStore(), updateMockUserPreferences() (+2 more)

### Community 83 - "lib/reports.ts"
Cohesion: 0.13
Nodes (21): ModerationFilters(), ModerationFiltersProps, parseModerationSearchState(), MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema (+13 more)

### Community 84 - "use-download-document.ts"
Cohesion: 0.19
Nodes (14): DownloadButton(), trackSearch(), DownloadVariables, saveFile(), useDownloadAction(), download(), useDownloadDocument(), AnalyticsEvent (+6 more)

### Community 85 - "react"
Cohesion: 0.08
Nodes (34): AdminTreeToolbar(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS (+26 more)

### Community 86 - "ue-type-chips.tsx"
Cohesion: 0.36
Nodes (6): MobileFilterRow(), TypeChip(), UeTypeChips(), Carousel(), ScrollArrowButton(), useHorizontalScroll()

### Community 87 - "moderation-decision-form.tsx"
Cohesion: 0.27
Nodes (6): ModerationDecisionForm(), ReportDetailError(), moderationDashboardHref(), getModerationReasonFieldCopy(), mockedDecision, mutateAsync

### Community 88 - "admin-audit-content.tsx"
Cohesion: 0.15
Nodes (20): AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, AdminUserModerationHistory(), useAdminAuditSearch(), ADMIN_AUDIT_PAGE_SIZE (+12 more)

### Community 89 - "routes.ts"
Cohesion: 0.06
Nodes (31): AdminAccess(), AdminHeaderSearch(), CharterContent(), COMMITMENTS, SANCTIONS, metadata, NewDocumentFlow(), metadata (+23 more)

### Community 90 - "fixtures.ts"
Cohesion: 0.09
Nodes (18): ModerationDashboard(), useReportsSearch(), SEARCH_SUGGESTION_LIMIT, SEARCH_SUGGESTION_MIN_LENGTH, useSearchSuggestions(), download, mockedUseDownloadAction, mockedOpenCount (+10 more)

### Community 91 - "admin-user-detail-content.tsx"
Cohesion: 0.15
Nodes (13): actionColor(), AdminUserActionIconButton(), AdminUserActionTextButton(), AdminUserPublicProfileIconLink(), AdminUserDesktopActionBar(), AdminUserDetailSkeleton(), AdminUserDetailStatistics(), AdminUserMobileActionRail() (+5 more)

### Community 92 - "use-admin-settings.ts"
Cohesion: 0.12
Nodes (15): AdminSettingsContent(), metadata, AdminNotifications(), Footer(), Header(), PlatformAvailability(), usePendingAdminCopyrightReports(), ADMIN_SETTINGS_QUERY_KEY (+7 more)

### Community 93 - "document-detail-page.test.tsx"
Cohesion: 0.15
Nodes (13): useDocument(), copyWithTextarea(), useShareDocument(), share(), getDocument(), mockedDelete, mockedDownloadAction, mockedShare (+5 more)

### Community 94 - "profil/[id]/page.tsx"
Cohesion: 0.33
Nodes (4): PublicProfileContent(), PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 95 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, jsdom, tailwindcss, @tailwindcss/turbopack, @testing-library/dom, @testing-library/jest-dom, @testing-library/react, @testing-library/user-event (+5 more)

### Community 96 - "admin-documents-content.tsx"
Cohesion: 0.18
Nodes (14): AdminDocumentMenu(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), SelectionCheckbox(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState (+6 more)

### Community 97 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, prebuild, predev, start, test, test:watch

### Community 102 - "cn"
Cohesion: 0.08
Nodes (32): StatusFilterButton(), SKELETON_KEYS, FAQ_ITEMS, FaqSection(), DocumentPreview(), PreviewFallback(), VIEWER_THUMBNAIL_SKELETON_KEYS, ImagePreview() (+24 more)

### Community 103 - "use-profile-documents.ts"
Cohesion: 0.12
Nodes (19): BADGE_ICONS, ProfileDetails(), useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), useProfileSummary() (+11 more)

### Community 105 - "avatar-upload.tsx"
Cohesion: 0.29
Nodes (8): AvatarUpload(), handleFileChange(), AVATAR_ACCEPT, AVATAR_ACCEPTED_TYPES, AVATAR_MAX_SIZE_BYTES, AVATAR_MAX_SIZE_MB, AVATAR_TYPE_OPTIONS, validateAvatarFile()

### Community 107 - "use-public-profile.ts"
Cohesion: 0.43
Nodes (5): usePublicUserProfile(), usePublicUserDocuments(), apiFetchPaginated(), getPublicUserProfile(), listPublicUserDocuments()

### Community 110 - "report-detail-content.tsx"
Cohesion: 0.11
Nodes (16): metadata, ModerationContent(), ModerationReportCard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), ReportStatus(), STATUS_TONES, ReportDecisionSummary() (+8 more)

## Knowledge Gaps
- **617 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+612 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 849 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin-two-factor-setup.tsx`, `src/index.ts`, `web/package.json`, `use-new-document-flow.test.tsx`, `admin-evolution-chart.tsx`, `login-form.tsx`, `utils.ts`, `pdf-viewer.tsx`, `copyright-report-flow.tsx`, `apiFetch`, `problem-report-form.tsx`, `forgot-password-screen.tsx`, `filiere-detail-content.tsx`, `isSentryEnabled`, `register-screen.tsx`, `admin-users-content.tsx`, `document-card.tsx`, `lib/document-upload.ts`, `admin-page-guard.tsx`, `admin-academic-tree.ts`, `profile-document-grid.tsx`, `entity-dialog.tsx`, `use-new-document-flow.ts`, `admin-settings-content.tsx`, `documents-content.tsx`, `lucide-react`, `auth-modal.tsx`, `login-screen.tsx`, `next`, `edit-document-content.tsx`, `button.tsx`, `ue-type-chips.tsx`, `admin-audit-content.tsx`, `routes.ts`, `fixtures.ts`, `admin-user-detail-content.tsx`, `use-admin-settings.ts`, `document-detail-page.test.tsx`, `profil/[id]/page.tsx`, `admin-documents-content.tsx`, `app/layout.tsx`, `cn`, `use-profile-documents.ts`, `avatar-upload.tsx`, `report-detail-content.tsx`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `admin-evolution-chart.tsx`, `profile-preferences.tsx`, `login-form.tsx`, `utils.ts`, `pdf-viewer.tsx`, `copyright-report-flow.tsx`, `apiFetch`, `problem-report-form.tsx`, `register-screen.tsx`, `admin-users-content.tsx`, `document-card.tsx`, `lib/document-upload.ts`, `admin-academic-tree.ts`, `profile-document-grid.tsx`, `admin-settings-content.tsx`, `lucide-react`, `auth-modal.tsx`, `next`, `edit-document-content.tsx`, `button.tsx`, `use-download-document.ts`, `react`, `ue-type-chips.tsx`, `routes.ts`, `use-admin-settings.ts`, `admin-documents-content.tsx`, `OnboardingFlow`, `report-detail-content.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `src/index.ts`, `web/package.json`, `login-form.tsx`, `utils.ts`, `pdf-viewer.tsx`, `filiere-detail-content.tsx`, `isSentryEnabled`, `register-screen.tsx`, `admin-users-content.tsx`, `admin-page-guard.tsx`, `admin-academic-tree.ts`, `profile-document-grid.tsx`, `lucide-react`, `login-screen.tsx`, `edit-document-content.tsx`, `button.tsx`, `react`, `admin-audit-content.tsx`, `routes.ts`, `admin-user-detail-content.tsx`, `use-admin-settings.ts`, `profil/[id]/page.tsx`, `app/layout.tsx`, `cn`, `report-detail-content.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _617 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `client.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12615384615384614 - nodes in this community are weakly interconnected._
- **Should `mocks/admin-academic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `handlers.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11139455782312925 - nodes in this community are weakly interconnected._