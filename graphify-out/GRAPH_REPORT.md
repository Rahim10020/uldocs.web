# Graph Report - uldocs  (2026-12-11)

## Corpus Check
- 445 files · ~142,215 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2209 nodes · 6816 edges · 111 communities (98 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e0f44ee5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-evolution-chart.tsx
- mocks/admin-academic.ts
- handlers.ts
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
- lucide-react
- tasks
- mocks/users.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- src/index.ts
- problem-report-form.tsx
- devDependencies
- routes/documents.ts
- useSession
- pdf-viewer.tsx
- uldocs
- mocks/academic.ts
- Product Brief : UL Docs
- cn
- scripts
- use-admin-academic-mutations.ts
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- copyright-report-flow.tsx
- web/AGENTS.md
- format.ts
- filiere-detail-content.tsx
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- contribute-link.tsx
- recherche/components/admin-search-results.tsx
- academic-navigation.ts
- mocks/admin.ts
- lib/document-upload.ts
- admin-page-guard.tsx
- admin-academic-tree.ts
- container.tsx
- api/documents.ts
- query-keys.ts
- entity-dialog.tsx
- document-detail.ts
- use-new-document-flow.ts
- login-screen.tsx
- useNewDocumentFlow
- skeleton.tsx
- api.ts
- ue-documents-content.tsx
- action-menu.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- OnboardingFlow
- routes.ts
- avatar-upload.tsx
- next
- @tanstack/react-query
- button.tsx
- react
- lib/reports.ts
- admin/profil/page.tsx
- search-filters.tsx
- documents-content.tsx
- apiFetch
- admin-audit-content.tsx
- queryKeys
- lib/profile.ts
- admin-users-content.tsx
- useAdminSettings
- document-detail-page.tsx
- report-detail-content.tsx
- admin-shell.tsx
- TypeDocument
- moderation-decision-form.tsx
- app/layout.tsx
- moderation-content.tsx
- errors.ts
- onboarding-flow.tsx
- admin-tree-content.tsx
- ProfileDocumentGrid
- mocks/admin-settings.ts
- public-profile-content.tsx
- AdminDocumentsContent
- moderation.ts
- moderation-report-card.tsx
- filiere-filters.tsx
- server.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 171 edges
2. `react` - 128 edges
3. `lucide-react` - 101 edges
4. `mockRequest()` - 85 edges
5. `routes` - 78 edges
6. `apiFetch()` - 66 edges
7. `ApiError` - 65 edges
8. `next` - 55 edges
9. `useSession()` - 52 edges
10. `Button()` - 47 edges

## Surprising Connections (you probably didn't know these)
- `updatePreferences()` --calls--> `mockRequest()`  [EXTRACTED]
  apps/web/__tests__/lib/mocks/preferences.test.ts → apps/web/lib/mocks/handlers.ts
- `SecuritySection()` --indirect_call--> `changePassword()`  [INFERRED]
  apps/web/app/(admin)/admin/parametres/components/admin-settings-content.tsx → apps/web/lib/api/auth.ts
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts

## Import Cycles
- None detected.

## Communities (111 total, 4 thin omitted)

### Community 0 - "admin-evolution-chart.tsx"
Cohesion: 0.22
Nodes (17): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+9 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "handlers.ts"
Cohesion: 0.14
Nodes (39): ApiError, getUeContext(), listMockAudit(), updateMockAdminUser(), createMockDocument(), deleteMockDocument(), listMockFavoriteDocuments(), recordMockDownload() (+31 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.11
Nodes (27): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+19 more)

### Community 4 - "mocks/two-factor.ts"
Cohesion: 0.11
Nodes (21): AdminTwoFactorSetup(), TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus(), cancelAdminTwoFactorSetup(), createAdminTwoFactorSetup(), getAdminTwoFactorStatus(), verifyAdminTwoFactorSetup() (+13 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "mocks/reports.ts"
Cohesion: 0.12
Nodes (32): resetMockAdminState(), getMockDocument(), MOCK_DOCUMENTS, resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction() (+24 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (29): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+21 more)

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
Cohesion: 0.15
Nodes (14): CardVariant, DocumentCardProps, GridContent(), DocumentStatusBadge(), STATUS_STYLES, DownloadButton(), UploadedDocumentCard(), FormatBadge() (+6 more)

### Community 15 - "lucide-react"
Cohesion: 0.18
Nodes (13): SUGGESTIONS, DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), PreviewFallback(), DocumentShareButton(), ShareVariant, ImageStatus (+5 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "mocks/users.ts"
Cohesion: 0.11
Nodes (20): resetMockUserPreferences(), analyses, anglais, clearStoredSessionUserId(), droitPrive, economie, genieLogiciel, getMockSessionUser() (+12 more)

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

### Community 23 - "src/index.ts"
Cohesion: 0.13
Nodes (20): ProfilePreferences(), ADMIN_SETTINGS_QUERY_KEY, useUpdateAdminSettings(), usePublicUserProfile(), useUpdateUserPreferences(), useUserPreferences(), getAdminSettings(), updateAdminSettings() (+12 more)

### Community 24 - "problem-report-form.tsx"
Cohesion: 0.12
Nodes (21): ProblemReportForm(), ProblemReportFormProps, useSubmitProblemReport(), submitProblemReport(), getMockProblemReports(), problemReports, resetMockProblemReports(), submitMockProblemReport() (+13 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "useSession"
Cohesion: 0.18
Nodes (20): dismiss(), SecuritySection(), AdminAccountMenu(), AdminMobileMenu(), DocumentReportDialog(), DesktopAccountMenu(), MobileMenu(), UserAvatar() (+12 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.07
Nodes (25): DocumentActionBar(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, ImagePreview(), PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton() (+17 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "mocks/academic.ts"
Cohesion: 0.11
Nodes (19): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+11 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "cn"
Cohesion: 0.11
Nodes (18): AdminFloatingControls(), AdminSettingsContent(), ConfigurationSection(), Section, SECTIONS, metadata, AcademicPageHeaderSkeleton(), Breadcrumb() (+10 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "use-admin-academic-mutations.ts"
Cohesion: 0.08
Nodes (47): AdminTreeContent(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre(), useCreateAdminUe() (+39 more)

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
Cohesion: 0.07
Nodes (34): CopyrightReportPageContent(), CopyrightReportFlow(), handleProofChange(), CopyrightReportFlowProps, CopyrightReportStep, formControlClass, useSubmitCopyrightReport(), submitCopyrightReport() (+26 more)

### Community 42 - "format.ts"
Cohesion: 0.21
Nodes (11): AdminDashboard(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, AdminUserDetailStatistics(), useAdminStats(), formatNumber() (+3 more)

### Community 43 - "filiere-detail-content.tsx"
Cohesion: 0.12
Nodes (16): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps (+8 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (34): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+26 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.09
Nodes (29): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthLink(), AuthMobileTopBar(), ForgotPasswordScreen(), LoginForm() (+21 more)

### Community 49 - "contribute-link.tsx"
Cohesion: 0.18
Nodes (10): CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+2 more)

### Community 50 - "recherche/components/admin-search-results.tsx"
Cohesion: 0.17
Nodes (11): AdminSearchContent(), AdminSearchResults(), AdminSearchSkeleton(), metadata, ProfileStats(), ProfileStatsProps, DownloadsMeta(), useAdminDocuments() (+3 more)

### Community 51 - "academic-navigation.ts"
Cohesion: 0.17
Nodes (17): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+9 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (26): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+18 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.14
Nodes (25): ContributeSection(), UploadStep(), handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+17 more)

### Community 60 - "admin-page-guard.tsx"
Cohesion: 0.12
Nodes (9): AdminDocumentEditPageProps, metadata, metadata, metadata, metadata, metadata, AdminAccess(), AdminPageGuard() (+1 more)

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (31): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+23 more)

### Community 62 - "container.tsx"
Cohesion: 0.11
Nodes (24): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, FAQ_ITEMS, FaqSection(), Hero() (+16 more)

### Community 63 - "api/documents.ts"
Cohesion: 0.13
Nodes (20): useAdminDocumentBulkDelete(), DownloadVariables, saveFile(), useDownloadDocument(), DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites() (+12 more)

### Community 64 - "query-keys.ts"
Cohesion: 0.22
Nodes (14): UpdateAdminUserVariables, getAdminStats(), getAdminUser(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser() (+6 more)

### Community 65 - "entity-dialog.tsx"
Cohesion: 0.15
Nodes (17): EntityDialog(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS, NODE_KIND_PLURAL_LABELS (+9 more)

### Community 66 - "document-detail.ts"
Cohesion: 0.10
Nodes (25): AdminDocumentMenu(), DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), DocumentCardAction(), DocumentOwnerMenu() (+17 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.16
Nodes (15): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues (+7 more)

### Community 68 - "login-screen.tsx"
Cohesion: 0.15
Nodes (5): AuthModal(), LoginScreen(), RegisterScreen(), useAppShellInert(), useNextPath()

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 70 - "skeleton.tsx"
Cohesion: 0.15
Nodes (10): metadata, SKELETON_KEYS, AdminDashboardSkeleton(), AdminUsersSkeleton(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), RatingMeta() (+2 more)

### Community 71 - "api.ts"
Cohesion: 0.08
Nodes (27): AdminAcademicCounts, AdminFaculteTree, AdminFiliereNode, AdminNiveauNode, AdminSemestreNode, AdminUeNode, ApiResponse, ChangePasswordPayload (+19 more)

### Community 72 - "ue-documents-content.tsx"
Cohesion: 0.16
Nodes (14): UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS (+6 more)

### Community 73 - "action-menu.tsx"
Cohesion: 0.13
Nodes (12): ActionMenu(), ActionMenuProps, DesktopItem(), ItemIcon(), itemStyles(), MobileItem(), BottomSheet(), BottomSheetBreakpoint (+4 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.13
Nodes (14): EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, useUpdateProfile(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection (+6 more)

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.14
Nodes (14): DocumentEditContext, EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps, useUpdateDocument(), getAcademicCascadeOptions(), resolveAcademicSelectionByUe() (+6 more)

### Community 76 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 77 - "routes.ts"
Cohesion: 0.12
Nodes (15): AdminHeaderSearch(), AdminNotifications(), FavoritesList(), SKELETON_KEYS, ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, HeaderSearch() (+7 more)

### Community 78 - "avatar-upload.tsx"
Cohesion: 0.29
Nodes (8): AvatarUpload(), handleFileChange(), AVATAR_ACCEPT, AVATAR_ACCEPTED_TYPES, AVATAR_MAX_SIZE_BYTES, AVATAR_MAX_SIZE_MB, AVATAR_TYPE_OPTIONS, validateAvatarFile()

### Community 79 - "next"
Cohesion: 0.13
Nodes (11): NewDocumentFlow(), NewDocumentForm(), metadata, FavoritesContent(), metadata, toggle(), AUTH_PATHS, getSafeNextPath() (+3 more)

### Community 80 - "@tanstack/react-query"
Cohesion: 0.27
Nodes (9): ModerationDecisionInput, useModerationDecision(), applyModerationAction(), getReport(), listReports(), rejectReport(), ModerationActionPayload, ReportSearchParams (+1 more)

### Community 81 - "button.tsx"
Cohesion: 0.09
Nodes (22): AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, ConfirmDialog(), ConfirmDialogProps, TONE_STYLES (+14 more)

### Community 82 - "react"
Cohesion: 0.15
Nodes (7): OtpCodeInput(), SetupStep, PdfToolbar(), FloatingInputProps, FormField(), TEXT_FIELD_FOCUS_CLASS, react

### Community 83 - "lib/reports.ts"
Cohesion: 0.17
Nodes (17): COPYRIGHT_MOTIF, ModerationFilters(), ModerationFiltersProps, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema (+9 more)

### Community 84 - "admin/profil/page.tsx"
Cohesion: 0.21
Nodes (8): metadata, ProfileContent(), PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 85 - "search-filters.tsx"
Cohesion: 0.11
Nodes (25): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), MobileFilterRow(), SearchFiltersProps, SheetOptions, TypeFilterRow() (+17 more)

### Community 86 - "documents-content.tsx"
Cohesion: 0.21
Nodes (6): DocumentsContent(), EmptyResults(), metadata, DocumentResults(), DocumentResultsSkeleton(), SearchResultsHeader()

### Community 87 - "apiFetch"
Cohesion: 0.17
Nodes (16): ProfileSettings(), useRegister(), useUploadAvatar(), changePassword(), deleteMyAccount(), getMe(), getSession(), login() (+8 more)

### Community 88 - "admin-audit-content.tsx"
Cohesion: 0.12
Nodes (25): AdminRecentActivity(), AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, AdminUserModerationHistory(), useAdminAuditSearch() (+17 more)

### Community 89 - "queryKeys"
Cohesion: 0.29
Nodes (9): useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), SEARCH_SUGGESTION_LIMIT, listFavoriteDocuments(), listMyDocuments() (+1 more)

### Community 90 - "lib/profile.ts"
Cohesion: 0.15
Nodes (17): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileTabs(), TabLink(), ProfileLocked(), useProfileSummary(), PROFILE_BADGES (+9 more)

### Community 91 - "admin-users-content.tsx"
Cohesion: 0.06
Nodes (54): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), PendingAction, UserAccountBadges(), AdminUsersFilters(), actionColor() (+46 more)

### Community 92 - "useAdminSettings"
Cohesion: 0.14
Nodes (10): CopyrightReportDialog(), Footer(), FooterLinks(), Header(), PlatformAvailability(), ProblemReportDialog(), Modal(), useAdminSettings() (+2 more)

### Community 93 - "document-detail-page.tsx"
Cohesion: 0.12
Nodes (16): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentMobileBar(), DocumentOptionsSheet(), EditDocumentContent(), DocumentPageProps, useDocument() (+8 more)

### Community 94 - "report-detail-content.tsx"
Cohesion: 0.15
Nodes (13): AdminModerationReportPageProps, metadata, ReportDetail(), ReportDetailContent(), ReportDetailError(), ReportDetailView(), ReportDetailSkeleton(), metadata (+5 more)

### Community 95 - "admin-shell.tsx"
Cohesion: 0.24
Nodes (7): AdminHeader(), AdminShell(), AdminSidebar(), instant, ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 96 - "TypeDocument"
Cohesion: 0.42
Nodes (8): useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS, TypeDocument

### Community 97 - "moderation-decision-form.tsx"
Cohesion: 0.27
Nodes (8): ModerationDecisionForm(), ReportDecisionSummary(), useModerationForm(), ModerationContext, getModerationReasonFieldCopy(), MODERATION_DECISION_LABELS, MODERATION_REASON_MAX_LENGTH, SignalementDetail

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "moderation-content.tsx"
Cohesion: 0.16
Nodes (10): metadata, ModerationAccess(), ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useOpenReportsCount() (+2 more)

### Community 100 - "errors.ts"
Cohesion: 0.29
Nodes (10): DEFAULT_USER_PREFERENCES, getMockUserPreferences(), isLangue(), memoryStore, normalizePreferences(), PreferenceStore, readStore(), updateMockUserPreferences() (+2 more)

### Community 101 - "onboarding-flow.tsx"
Cohesion: 0.12
Nodes (19): Step, STEP_CONTENT, STEPS, ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), DocumentCard() (+11 more)

### Community 102 - "admin-tree-content.tsx"
Cohesion: 0.32
Nodes (5): SKELETON_KEYS, AdminTreeToolbar(), useAdminAcademicTree(), PARENT_KIND, getAdminAcademicTree()

### Community 104 - "mocks/admin-settings.ts"
Cohesion: 0.40
Nodes (5): DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), AdminSettings, FORMATS_DOCUMENT

### Community 105 - "public-profile-content.tsx"
Cohesion: 0.17
Nodes (10): DocumentsQuery, PublicProfileContent(), PublicProfileView(), PublicProfileDocuments(), PublicProfileRoute(), metadata, PublicProfilePageProps, usePublicProfileSummary() (+2 more)

### Community 110 - "moderation.ts"
Cohesion: 0.33
Nodes (7): FILTER_KEYS, useReportsSearch(), moderationDashboardHref(), ModerationSearchState, parseModerationSearchState(), readMotifSignalement(), readStatutSignalement()

### Community 112 - "moderation-report-card.tsx"
Cohesion: 0.28
Nodes (7): ModerationReportCard(), ReportStatus(), STATUS_TONES, moderationReportHref(), MOTIF_SIGNALEMENT_LABELS, STATUT_SIGNALEMENT_LABELS, StatutSignalement

### Community 115 - "filiere-filters.tsx"
Cohesion: 0.70
Nodes (4): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre()

## Knowledge Gaps
- **541 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+536 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 736 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin-evolution-chart.tsx`, `use-documents-search.ts`, `web/package.json`, `document-card.tsx`, `lucide-react`, `problem-report-form.tsx`, `useSession`, `pdf-viewer.tsx`, `cn`, `copyright-report-flow.tsx`, `format.ts`, `filiere-detail-content.tsx`, `register-screen.tsx`, `contribute-link.tsx`, `recherche/components/admin-search-results.tsx`, `academic-navigation.ts`, `lib/document-upload.ts`, `admin-page-guard.tsx`, `admin-academic-tree.ts`, `container.tsx`, `entity-dialog.tsx`, `document-detail.ts`, `use-new-document-flow.ts`, `login-screen.tsx`, `skeleton.tsx`, `ue-documents-content.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `routes.ts`, `avatar-upload.tsx`, `next`, `button.tsx`, `lib/reports.ts`, `admin/profil/page.tsx`, `search-filters.tsx`, `documents-content.tsx`, `apiFetch`, `admin-audit-content.tsx`, `queryKeys`, `admin-users-content.tsx`, `useAdminSettings`, `document-detail-page.tsx`, `report-detail-content.tsx`, `admin-shell.tsx`, `TypeDocument`, `app/layout.tsx`, `moderation-content.tsx`, `onboarding-flow.tsx`, `admin-tree-content.tsx`, `public-profile-content.tsx`, `moderation.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `admin-evolution-chart.tsx`, `document-card.tsx`, `lucide-react`, `src/index.ts`, `problem-report-form.tsx`, `useSession`, `pdf-viewer.tsx`, `use-admin-academic-mutations.ts`, `copyright-report-flow.tsx`, `format.ts`, `filiere-detail-content.tsx`, `register-screen.tsx`, `lib/document-upload.ts`, `admin-academic-tree.ts`, `container.tsx`, `document-detail.ts`, `login-screen.tsx`, `skeleton.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `OnboardingFlow`, `routes.ts`, `button.tsx`, `react`, `lib/reports.ts`, `search-filters.tsx`, `lib/profile.ts`, `admin-users-content.tsx`, `useAdminSettings`, `admin-shell.tsx`, `onboarding-flow.tsx`, `admin-tree-content.tsx`, `moderation-report-card.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `use-documents-search.ts`, `web/package.json`, `cn`, `filiere-detail-content.tsx`, `register-screen.tsx`, `contribute-link.tsx`, `recherche/components/admin-search-results.tsx`, `academic-navigation.ts`, `admin-page-guard.tsx`, `admin-academic-tree.ts`, `container.tsx`, `document-detail.ts`, `skeleton.tsx`, `ue-documents-content.tsx`, `action-menu.tsx`, `edit-profile-content.tsx`, `routes.ts`, `button.tsx`, `admin/profil/page.tsx`, `documents-content.tsx`, `admin-audit-content.tsx`, `lib/profile.ts`, `admin-users-content.tsx`, `report-detail-content.tsx`, `admin-shell.tsx`, `app/layout.tsx`, `moderation-content.tsx`, `public-profile-content.tsx`, `moderation.ts`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _541 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `handlers.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13658536585365855 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10752688172043011 - nodes in this community are weakly interconnected._
- **Should `mocks/two-factor.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11264367816091954 - nodes in this community are weakly interconnected._