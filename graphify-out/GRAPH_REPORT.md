# Graph Report - uldocs  (2026-12-05)

## Corpus Check
- 400 files · ~144,272 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2016 nodes · 6139 edges · 105 communities (93 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 57 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b7cc0241`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- report-detail-content.tsx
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
- api.ts
- lucide-react
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- admin-two-factor-setup.tsx
- useAcademicTree
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- cn
- uldocs
- format.ts
- Product Brief : UL Docs
- mocks/academic.ts
- scripts
- src/index.ts
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- admin-evolution-chart.tsx
- web/AGENTS.md
- onboarding-flow.tsx
- routes.ts
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- admin-tree-content.tsx
- edit-profile-content.tsx
- ue-documents-content.tsx
- mocks/admin.ts
- useNewDocumentFlow
- use-admin-documents-search.ts
- api/documents.ts
- container.tsx
- admin-audit-content.tsx
- academic-navigation.ts
- lib/profile.ts
- document-detail-page.tsx
- admin-settings-content.tsx
- use-admin-settings.ts
- lib/document-upload.ts
- use-new-document-flow.ts
- user.ts
- button.tsx
- action-menu.tsx
- app/layout.tsx
- edit-document-content.tsx
- @tanstack/react-query
- apiFetch
- api/reports.ts
- admin/profil/page.tsx
- contribute-link.tsx
- recherche/page.tsx
- moderation-report-card.tsx
- admin-shell.tsx
- documents-content.tsx
- document-detail.ts
- admin/documents/[id]/modifier/page.tsx
- api/auth.ts
- moderation-content.tsx
- next
- document-owner-menu.tsx
- use-profile-documents.ts
- skeleton.tsx
- moderation.ts
- query-keys.ts
- search-filters.tsx
- document-upload-schema.ts
- favorites-content.tsx
- server.ts
- matieres/[id]/page.tsx
- filieres/[id]/page.tsx
- moderation-filters.tsx
- use-academic-tree.ts
- use-favorite-document.ts
- react

## God Nodes (most connected - your core abstractions)
1. `cn()` - 156 edges
2. `react` - 112 edges
3. `lucide-react` - 91 edges
4. `routes` - 75 edges
5. `mockRequest()` - 74 edges
6. `apiFetch()` - 58 edges
7. `next` - 54 edges
8. `ApiError` - 53 edges
9. `useSession()` - 42 edges
10. `@tanstack/react-query` - 41 edges

## Surprising Connections (you probably didn't know these)
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts
- `TabLink()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/profil/components/profile-tabs.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (105 total, 3 thin omitted)

### Community 0 - "report-detail-content.tsx"
Cohesion: 0.16
Nodes (9): AdminModerationReportPageProps, metadata, ModerationAccess(), ReportDecisionSummary(), ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps (+1 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (49): refreshMockAcademic(), assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe() (+41 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.19
Nodes (16): ModerationDecisionForm(), useModerationForm(), getModerationReasonFieldCopy(), MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MAX_LENGTH, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput (+8 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (31): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+23 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.14
Nodes (19): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+11 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "useSession"
Cohesion: 0.25
Nodes (16): AdminAccountMenu(), AdminMobileMenu(), DocumentReportDialog(), getFocusableElements(), handleKeyDown(), DesktopAccountMenu(), MobileMenu(), UserAvatar() (+8 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.08
Nodes (24): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+16 more)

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

### Community 14 - "api.ts"
Cohesion: 0.12
Nodes (27): ADMIN_USERS_PAGE_SIZE, AdminAcademicCounts, AdminUserListItem, ApiResponse, DocumentCreatePayload, DocumentReactionPayload, PaginatedResponse, SignalementDocumentSummary (+19 more)

### Community 15 - "lucide-react"
Cohesion: 0.14
Nodes (17): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentReaction(), ReactionVariant, VOTES, DocumentShareButton() (+9 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.08
Nodes (54): request(), ApiError, getUeContext(), mockAcademic, updateMockAdminUser(), createMockDocument(), updateMockDocument(), delay() (+46 more)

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

### Community 24 - "useAcademicTree"
Cohesion: 0.18
Nodes (12): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+4 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.13
Nodes (31): getMockDocument(), MOCK_DOCUMENTS, resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at() (+23 more)

### Community 28 - "cn"
Cohesion: 0.10
Nodes (20): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PdfToolbar(), PAGE_WIDTH_CLASS, pageElementId(), PdfPage() (+12 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "format.ts"
Cohesion: 0.14
Nodes (17): AdminDashboard(), AdminDashboardSkeleton(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, ReportDetailView() (+9 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.09
Nodes (24): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), MockFiliere, MockNiveau, MockSemestre (+16 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "src/index.ts"
Cohesion: 0.10
Nodes (24): AdminDocumentsSkeleton(), SKELETON_KEYS, SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), FavoritesList(), SKELETON_KEYS, CardVariant (+16 more)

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

### Community 40 - "admin-evolution-chart.tsx"
Cohesion: 0.19
Nodes (19): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+11 more)

### Community 42 - "onboarding-flow.tsx"
Cohesion: 0.11
Nodes (22): Step, STEP_CONTENT, STEPS, ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), UploadStep() (+14 more)

### Community 43 - "routes.ts"
Cohesion: 0.16
Nodes (12): AdminHeaderSearch(), AuthMobileTopBar(), RegisterSuccess(), Footer(), Header(), HeaderSearch(), PRESERVED_KEYS, SearchBar() (+4 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.06
Nodes (31): AuthLink(), AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), OnboardingFlow(), handleContinue(), handleFinish() (+23 more)

### Community 49 - "admin-tree-content.tsx"
Cohesion: 0.07
Nodes (57): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), SKELETON_KEYS, AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow() (+49 more)

### Community 50 - "edit-profile-content.tsx"
Cohesion: 0.22
Nodes (6): EditProfileContent(), EditProfilePanel(), metadata, resolveAcademicSelection(), EditProfileFormValues, editProfileSchema

### Community 51 - "ue-documents-content.tsx"
Cohesion: 0.12
Nodes (22): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SKELETON_KEYS, UeFilters(), AcademicNotFound() (+14 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (27): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+19 more)

### Community 58 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): NewDocumentForm(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed() (+3 more)

### Community 60 - "use-admin-documents-search.ts"
Cohesion: 0.25
Nodes (8): AdminDocumentsContent(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS

### Community 61 - "api/documents.ts"
Cohesion: 0.16
Nodes (14): ReactionVariables, useDocumentReaction(), useDocument(), useReportDocument(), UpdateDocumentVariables, useUpdateDocument(), getDocument(), reportDocument() (+6 more)

### Community 62 - "container.tsx"
Cohesion: 0.17
Nodes (14): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentSection(), DocumentSectionProps, HeaderShell() (+6 more)

### Community 63 - "admin-audit-content.tsx"
Cohesion: 0.15
Nodes (21): AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, useAdminAuditSearch(), useAdminAudit(), ADMIN_AUDIT_PAGE_SIZE (+13 more)

### Community 64 - "academic-navigation.ts"
Cohesion: 0.18
Nodes (17): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), findUe() (+9 more)

### Community 65 - "lib/profile.ts"
Cohesion: 0.12
Nodes (23): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileTabs(), TabLink() (+15 more)

### Community 66 - "document-detail-page.tsx"
Cohesion: 0.24
Nodes (8): DocumentDetailPage(), DocumentMobileBar(), DocumentOptionsSheet(), copyWithTextarea(), useShareDocument(), share(), useSimilarDocuments(), documentPageCount()

### Community 67 - "admin-settings-content.tsx"
Cohesion: 0.13
Nodes (12): ConfigurationSection(), Section, SECTIONS, SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), MobileBackButton(), MobileBackButtonProps (+4 more)

### Community 68 - "use-admin-settings.ts"
Cohesion: 0.12
Nodes (15): AdminSettingsContent(), metadata, ReportPage(), PlatformAvailability(), ADMIN_SETTINGS_QUERY_KEY, useAdminSettings(), useUpdateAdminSettings(), getAdminSettings() (+7 more)

### Community 69 - "lib/document-upload.ts"
Cohesion: 0.14
Nodes (22): handleFilesAdd(), academicYearOptions(), ACCEPT_BY_FORMAT, addFilesToSelection(), currentAcademicYear(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+14 more)

### Community 70 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (11): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+3 more)

### Community 71 - "user.ts"
Cohesion: 0.27
Nodes (12): AdminSearchResults(), useAdminDocuments(), useAdminUsers(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS, STATUT_UTILISATEUR_OPTIONS (+4 more)

### Community 72 - "button.tsx"
Cohesion: 0.08
Nodes (28): AdminFloatingControls(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), AdminDocumentsToolbar(), SUGGESTIONS, DocumentsQuery (+20 more)

### Community 73 - "action-menu.tsx"
Cohesion: 0.17
Nodes (8): AdminDocumentMenu(), ActionMenu(), ActionMenuItem, ActionMenuProps, DesktopItem(), ItemIcon(), itemStyles(), MobileItem()

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.15
Nodes (15): DocumentEditContext, EditDocumentForm(), EditDocumentPanel(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions(), ProfileAcademicInfo (+7 more)

### Community 76 - "@tanstack/react-query"
Cohesion: 0.31
Nodes (7): useAdminDocumentBulkDelete(), useDeleteDocument(), BulkAction, useProfileDocumentBulkAction(), deleteDocument(), queryKeys, @tanstack/react-query

### Community 77 - "apiFetch"
Cohesion: 0.08
Nodes (54): AdminTreeContent(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre(), useCreateAdminUe() (+46 more)

### Community 78 - "api/reports.ts"
Cohesion: 0.18
Nodes (13): AdminNotifications(), ReportDetail(), ModerationDecisionInput, useModerationDecision(), useOpenReportsCount(), useReport(), applyModerationAction(), getReport() (+5 more)

### Community 79 - "admin/profil/page.tsx"
Cohesion: 0.13
Nodes (12): metadata, ProfileContent(), PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), ProfileTabContent(), PublicProfileContent(), PublicProfileRoute(), metadata (+4 more)

### Community 80 - "contribute-link.tsx"
Cohesion: 0.18
Nodes (10): CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+2 more)

### Community 81 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 82 - "moderation-report-card.tsx"
Cohesion: 0.28
Nodes (7): ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationContext, moderationReportHref(), MOTIF_SIGNALEMENT_LABELS, STATUT_SIGNALEMENT_LABELS

### Community 83 - "admin-shell.tsx"
Cohesion: 0.24
Nodes (7): AdminHeader(), AdminShell(), AdminSidebar(), instant, ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 84 - "documents-content.tsx"
Cohesion: 0.20
Nodes (6): DocumentsContent(), EmptyResults(), metadata, DocumentResults(), DocumentResultsSkeleton(), SearchResultsHeader()

### Community 85 - "document-detail.ts"
Cohesion: 0.14
Nodes (16): vote(), DocumentTop(), PageStepper(), commit(), PagePicker(), commit(), PdfViewer(), BreadcrumbItem (+8 more)

### Community 86 - "admin/documents/[id]/modifier/page.tsx"
Cohesion: 0.20
Nodes (5): AdminDocumentEditPageProps, metadata, EditDocumentContent(), EditDocumentSkeleton(), EditDocumentPageProps

### Community 87 - "api/auth.ts"
Cohesion: 0.22
Nodes (10): EditProfileForm(), useLogin(), useRegister(), useUpdateProfile(), getMe(), getSession(), login(), register() (+2 more)

### Community 88 - "moderation-content.tsx"
Cohesion: 0.18
Nodes (9): metadata, ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useReportsSearch(), useReports() (+1 more)

### Community 89 - "next"
Cohesion: 0.08
Nodes (19): metadata, metadata, metadata, metadata, AdminAccess(), AdminPageGuard(), NewDocumentFlow(), metadata (+11 more)

### Community 90 - "document-owner-menu.tsx"
Cohesion: 0.32
Nodes (4): DocumentCardAction(), DocumentOwnerMenu(), DocumentOwnerMenuProps, isDocumentOwner()

### Community 91 - "use-profile-documents.ts"
Cohesion: 0.22
Nodes (8): ProfileDocumentGrid(), useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), listFavoriteDocuments(), listMyDocuments()

### Community 92 - "skeleton.tsx"
Cohesion: 0.12
Nodes (10): metadata, SKELETON_KEYS, AdminShellSkeleton(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS (+2 more)

### Community 93 - "moderation.ts"
Cohesion: 0.31
Nodes (7): ReportDetailError(), FILTER_KEYS, moderationDashboardHref(), ModerationSearchState, parseModerationSearchState(), readMotifSignalement(), readStatutSignalement()

### Community 94 - "query-keys.ts"
Cohesion: 0.24
Nodes (13): UpdateAdminUserVariables, useAdminUserUpdate(), getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser() (+5 more)

### Community 95 - "search-filters.tsx"
Cohesion: 0.14
Nodes (16): MobileFilterRow(), SearchFiltersProps, SheetOptions, TypeFilterRow(), TypeChip(), UeTypeChips(), FilterField(), FilterSheet() (+8 more)

### Community 96 - "document-upload-schema.ts"
Cohesion: 0.29
Nodes (5): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT, zod

### Community 99 - "matieres/[id]/page.tsx"
Cohesion: 0.29
Nodes (4): UeDocumentsContent(), UeDocumentsSkeleton(), MatierePageProps, metadata

### Community 100 - "filieres/[id]/page.tsx"
Cohesion: 0.33
Nodes (3): FiliereDetailSkeleton(), FilierePageProps, metadata

### Community 101 - "moderation-filters.tsx"
Cohesion: 0.40
Nodes (4): ModerationFilters(), ModerationFiltersProps, MOTIF_SIGNALEMENT_OPTIONS, STATUT_SIGNALEMENT_OPTIONS

### Community 102 - "use-academic-tree.ts"
Cohesion: 0.29
Nodes (6): usePublicUserProfile(), usePublicUserDocuments(), getAcademicTree(), endpoints, getPublicUserProfile(), listPublicUserDocuments()

### Community 103 - "use-favorite-document.ts"
Cohesion: 0.39
Nodes (7): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite()

### Community 106 - "react"
Cohesion: 0.19
Nodes (14): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps (+6 more)

## Knowledge Gaps
- **507 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+502 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 689 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `report-detail-content.tsx`, `admin-users-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `api.ts`, `lucide-react`, `admin-two-factor-setup.tsx`, `useAcademicTree`, `cn`, `format.ts`, `src/index.ts`, `admin-evolution-chart.tsx`, `onboarding-flow.tsx`, `routes.ts`, `register-screen.tsx`, `admin-tree-content.tsx`, `ue-documents-content.tsx`, `use-admin-documents-search.ts`, `api/documents.ts`, `container.tsx`, `admin-audit-content.tsx`, `academic-navigation.ts`, `lib/profile.ts`, `document-detail-page.tsx`, `admin-settings-content.tsx`, `use-admin-settings.ts`, `use-new-document-flow.ts`, `button.tsx`, `action-menu.tsx`, `app/layout.tsx`, `edit-document-content.tsx`, `admin/profil/page.tsx`, `contribute-link.tsx`, `recherche/page.tsx`, `admin-shell.tsx`, `documents-content.tsx`, `admin/documents/[id]/modifier/page.tsx`, `moderation-content.tsx`, `next`, `document-owner-menu.tsx`, `use-profile-documents.ts`, `skeleton.tsx`, `moderation.ts`, `search-filters.tsx`, `matieres/[id]/page.tsx`, `filieres/[id]/page.tsx`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `useSession`, `lucide-react`, `useAcademicTree`, `format.ts`, `src/index.ts`, `admin-evolution-chart.tsx`, `onboarding-flow.tsx`, `routes.ts`, `register-screen.tsx`, `admin-tree-content.tsx`, `ue-documents-content.tsx`, `container.tsx`, `lib/profile.ts`, `document-detail-page.tsx`, `admin-settings-content.tsx`, `use-admin-settings.ts`, `button.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `apiFetch`, `moderation-report-card.tsx`, `admin-shell.tsx`, `document-detail.ts`, `skeleton.tsx`, `search-filters.tsx`, `react`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `report-detail-content.tsx`, `use-documents-search.ts`, `web/package.json`, `useAcademicTree`, `cn`, `routes.ts`, `register-screen.tsx`, `admin-tree-content.tsx`, `edit-profile-content.tsx`, `ue-documents-content.tsx`, `admin-audit-content.tsx`, `academic-navigation.ts`, `lib/profile.ts`, `admin-settings-content.tsx`, `use-admin-settings.ts`, `button.tsx`, `action-menu.tsx`, `app/layout.tsx`, `admin/profil/page.tsx`, `contribute-link.tsx`, `recherche/page.tsx`, `admin-shell.tsx`, `documents-content.tsx`, `document-detail.ts`, `admin/documents/[id]/modifier/page.tsx`, `moderation-content.tsx`, `skeleton.tsx`, `moderation.ts`, `favorites-content.tsx`, `matieres/[id]/page.tsx`, `filieres/[id]/page.tsx`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _507 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/admin-academic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09411764705882353 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13666666666666666 - nodes in this community are weakly interconnected._