# Graph Report - uldocs  (2026-12-08)

## Corpus Check
- 425 files · ~138,259 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2132 nodes · 6500 edges · 108 communities (96 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `287bea9e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-account-menu.tsx
- mocks/admin-academic.ts
- lib/reports.ts
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- ApiError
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
- react
- pdf-viewer.tsx
- uldocs
- enums.ts
- Product Brief : UL Docs
- button.tsx
- scripts
- admin-tree-content.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- copyright-report-flow.tsx
- web/AGENTS.md
- formatNumber
- routes.ts
- Backlog MVP — ce qu'il reste à faire
- forgot-password-screen.tsx
- useSession
- cn
- academic-navigation.ts
- mocks/admin.ts
- lib/document-upload.ts
- admin-page-guard.tsx
- admin-academic-tree.ts
- container.tsx
- mocks/academic.ts
- auth-modal.tsx
- filiere-detail-content.tsx
- admin-evolution-chart.tsx
- use-new-document-flow.ts
- api/auth.ts
- useNewDocumentFlow
- useAcademicTree
- register-screen.tsx
- ue-documents-content.tsx
- action-menu.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- category-detail-content.tsx
- api.ts
- mocks/users.ts
- admin-mobile-menu.tsx
- moderation-content.tsx
- Button
- next
- admin/moderation/[id]/page.tsx
- lib/profile.ts
- search-filters.tsx
- login-screen.tsx
- src/index.ts
- admin-audit-content.tsx
- admin/documents/[id]/modifier/page.tsx
- use-profile-summary.ts
- user.ts
- use-admin-settings.ts
- OnboardingFlow
- admin-user-detail-content.tsx
- academic-labels.ts
- TypeDocument
- server.ts
- app/layout.tsx
- admin/moderation/page.tsx
- public-profile-content.tsx
- RegisterScreen
- profile-content.tsx
- ProfileDocumentGrid
- charter-content.tsx
- profile-skeleton.tsx
- document-detail-skeleton.tsx
- document-upload-schema.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 164 edges
2. `react` - 123 edges
3. `lucide-react` - 95 edges
4. `mockRequest()` - 79 edges
5. `routes` - 76 edges
6. `apiFetch()` - 62 edges
7. `ApiError` - 61 edges
8. `next` - 55 edges
9. `useSession()` - 48 edges
10. `@tanstack/react-query` - 44 edges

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

## Communities (108 total, 3 thin omitted)

### Community 0 - "admin-account-menu.tsx"
Cohesion: 0.23
Nodes (9): AdminAccountMenu(), DocumentReportDialog(), UserAvatar(), useDialog(), UseDialogOptions, usePresence(), getFirstName(), getInitial() (+1 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.15
Nodes (20): COPYRIGHT_MOTIF, ReportStatus(), STATUS_TONES, useModerationForm(), MODERATION_DECISION_LABELS, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput, ModerationDecisionFormValues (+12 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (32): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+24 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.14
Nodes (19): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+11 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "ApiError"
Cohesion: 0.12
Nodes (34): request(), ApiError, getMockAdminUser(), getMockDocument(), resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS (+26 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (27): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+19 more)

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
Cohesion: 0.11
Nodes (24): AdminRecentActivity(), DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), ModerationReportCard(), ReportDetailView(), CardVariant, DocumentCardProps (+16 more)

### Community 15 - "lucide-react"
Cohesion: 0.14
Nodes (18): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant (+10 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.12
Nodes (31): fileSizeInKiloOctets(), getUeContext(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), createMockDocument(), updateMockDocument(), delay() (+23 more)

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
Cohesion: 0.21
Nodes (14): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetailError(), ModerationContext, moderationDashboardHref(), moderationReportHref(), ModerationSearchState, parseModerationSearchState() (+6 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "react"
Cohesion: 0.12
Nodes (12): AuthDialogProps, AuthMobileTopBar(), CopyrightReportDialog(), Footer(), FooterLinks(), Header(), ProblemReportDialog(), Modal() (+4 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.06
Nodes (39): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentReaction(), vote(), ReactionVariant, VOTES, PageThumbnail() (+31 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "enums.ts"
Cohesion: 0.12
Nodes (18): STATUS_STYLES, STATUT_DOCUMENT_LABELS, Document, Enseignant, Filiere, ModerationAction, Niveau, Semestre (+10 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "button.tsx"
Cohesion: 0.10
Nodes (21): AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, ConfirmDialog(), ConfirmDialogProps, TONE_STYLES (+13 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "admin-tree-content.tsx"
Cohesion: 0.12
Nodes (24): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+16 more)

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
Cohesion: 0.05
Nodes (47): CopyrightReportPageContent(), CopyrightReportFlow(), handleProofChange(), CopyrightReportFlowProps, CopyrightReportStep, ProblemReportForm(), ProblemReportFormProps, formControlClass (+39 more)

### Community 42 - "formatNumber"
Cohesion: 0.23
Nodes (10): AdminDashboard(), AdminDashboardSkeleton(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, metadata, useAdminStats() (+2 more)

### Community 43 - "routes.ts"
Cohesion: 0.12
Nodes (13): AdminAccess(), NewDocumentFlow(), metadata, FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata, ModerationAccess() (+5 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.19
Nodes (16): AuthLink(), FloatingInput, FloatingInputProps, LoadingDots(), PasswordInput, PasswordInputProps, emailSchema, ForgotPasswordFormValues (+8 more)

### Community 49 - "useSession"
Cohesion: 0.23
Nodes (13): ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, DesktopAccountMenu(), HeaderSearch(), PRESERVED_KEYS, MobileMenu() (+5 more)

### Community 50 - "cn"
Cohesion: 0.12
Nodes (20): AdminFloatingControls(), ConfigurationSection(), Section, SECTIONS, MobileFilterRow(), TypeFilterRow(), TypeChip(), UeTypeChips() (+12 more)

### Community 51 - "academic-navigation.ts"
Cohesion: 0.16
Nodes (18): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+10 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (28): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+20 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.14
Nodes (21): handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), currentAcademicYear(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, getDocumentFormat() (+13 more)

### Community 60 - "admin-page-guard.tsx"
Cohesion: 0.10
Nodes (10): metadata, SKELETON_KEYS, metadata, metadata, AdminSearchContent(), AdminSearchSkeleton(), metadata, AdminUserPageProps (+2 more)

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (31): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+23 more)

### Community 62 - "container.tsx"
Cohesion: 0.16
Nodes (15): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), CategorySection(), DocumentSection(), DocumentSectionProps (+7 more)

### Community 63 - "mocks/academic.ts"
Cohesion: 0.12
Nodes (18): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+10 more)

### Community 64 - "auth-modal.tsx"
Cohesion: 0.23
Nodes (3): AuthModal(), ForgotPasswordScreen(), useAppShellInert()

### Community 65 - "filiere-detail-content.tsx"
Cohesion: 0.16
Nodes (12): SearchFilters(), FiliereDetailSkeleton(), SKELETON_KEYS, FiliereFilters(), FilierePageProps, metadata, AcademicNotFound(), ErrorPanel() (+4 more)

### Community 66 - "admin-evolution-chart.tsx"
Cohesion: 0.19
Nodes (19): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+11 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (11): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+3 more)

### Community 68 - "api/auth.ts"
Cohesion: 0.18
Nodes (10): SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), useForgotPassword(), changePassword(), deleteMyAccount(), forgotPassword(), getMe() (+2 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): NewDocumentForm(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed() (+3 more)

### Community 70 - "useAcademicTree"
Cohesion: 0.18
Nodes (12): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+4 more)

### Community 71 - "register-screen.tsx"
Cohesion: 0.23
Nodes (12): AuthDialog(), getFocusableElements(), handleKeyDown(), Step, STEP_CONTENT, STEPS, RegisterForm(), EMPTY_DRAFT (+4 more)

### Community 72 - "ue-documents-content.tsx"
Cohesion: 0.09
Nodes (20): AdminUsersSkeleton(), AdminShellSkeleton(), DocumentsContent(), EmptyResults(), metadata, UeDocumentsContent(), UeDocumentsSkeleton(), UeDocumentsEmpty() (+12 more)

### Community 73 - "action-menu.tsx"
Cohesion: 0.09
Nodes (17): AdminDocumentMenu(), DocumentOwnerMenu(), DocumentOwnerMenuProps, ActionMenu(), ActionMenuItem, ActionMenuProps, DesktopItem(), ItemIcon() (+9 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.17
Nodes (9): EditProfileContent(), EditProfileForm(), metadata, useUpdateProfile(), updateProfile(), EditProfileFormValues, editProfileSchema, UpdateProfilePayload (+1 more)

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.14
Nodes (16): DocumentEditContext, EditDocumentForm(), EditDocumentPanel(), EditProfilePanel(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions() (+8 more)

### Community 76 - "category-detail-content.tsx"
Cohesion: 0.15
Nodes (15): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS (+7 more)

### Community 77 - "api.ts"
Cohesion: 0.12
Nodes (39): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+31 more)

### Community 78 - "mocks/users.ts"
Cohesion: 0.09
Nodes (29): analyses, anglais, changeMockPassword(), clearStoredSessionUserId(), CURRENT_USER, deleteMockAccount(), droitPrive, economie (+21 more)

### Community 79 - "admin-mobile-menu.tsx"
Cohesion: 0.20
Nodes (10): AdminHeader(), AdminHeaderSearch(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, SearchBar(), ADMIN_NAV_ITEMS (+2 more)

### Community 80 - "moderation-content.tsx"
Cohesion: 0.23
Nodes (7): ModerationDashboard(), ModerationFilters(), ModerationFiltersProps, FILTER_KEYS, useReportsSearch(), useReports(), MODERATION_PAGE_SIZE

### Community 81 - "Button"
Cohesion: 0.11
Nodes (22): SUGGESTIONS, ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), UploadStep(), DocumentCard(), AuthSelect() (+14 more)

### Community 82 - "next"
Cohesion: 0.24
Nodes (7): ProfileContent(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab(), nextConfig, next

### Community 83 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 84 - "lib/profile.ts"
Cohesion: 0.24
Nodes (10): ProfileTabs(), TabLink(), usePublicProfileSummary(), buildPublicProfileBadges(), filterProfileDocuments(), formatProfileAcademic(), normalizeProfileSearch(), PROFILE_TABS (+2 more)

### Community 85 - "search-filters.tsx"
Cohesion: 0.13
Nodes (20): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), SearchFiltersProps, SheetOptions, FilterButton(), FilterField() (+12 more)

### Community 86 - "login-screen.tsx"
Cohesion: 0.22
Nodes (6): LoginForm(), LoginScreen(), useLogin(), useNextPath(), login(), getSafeNextPath()

### Community 87 - "src/index.ts"
Cohesion: 0.05
Nodes (74): AdminNotifications(), DocumentDetailPage(), ReportDetail(), useAdminDocumentBulkDelete(), UpdateAdminUserVariables, ReactionVariables, useDocument(), DownloadVariables (+66 more)

### Community 88 - "admin-audit-content.tsx"
Cohesion: 0.13
Nodes (21): AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, metadata, useAdminAuditSearch(), ADMIN_AUDIT_PAGE_SIZE (+13 more)

### Community 89 - "admin/documents/[id]/modifier/page.tsx"
Cohesion: 0.20
Nodes (5): AdminDocumentEditPageProps, metadata, EditDocumentContent(), EditDocumentSkeleton(), EditDocumentPageProps

### Community 90 - "use-profile-summary.ts"
Cohesion: 0.33
Nodes (6): BADGE_ICONS, ProfileBadges(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge, ProfileBadgeIcon

### Community 91 - "user.ts"
Cohesion: 0.15
Nodes (15): AdminDocumentsContent(), AdminSearchResults(), useAdminDocuments(), useAdminUsers(), CATEGORIE_CONTRIBUTION_LABELS, CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS (+7 more)

### Community 92 - "use-admin-settings.ts"
Cohesion: 0.19
Nodes (9): AdminSettingsContent(), metadata, PlatformAvailability(), ADMIN_SETTINGS_QUERY_KEY, useAdminSettings(), useUpdateAdminSettings(), getAdminSettings(), updateAdminSettings() (+1 more)

### Community 93 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 94 - "admin-user-detail-content.tsx"
Cohesion: 0.23
Nodes (8): actionColor(), actionLabel(), AdminUserDetailContent(), MobileActionButton(), useAdminUserUpdate(), useAdminUser(), getAdminUser(), AUDIT_ACTION_LABELS

### Community 95 - "academic-labels.ts"
Cohesion: 0.09
Nodes (23): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS, NODE_KIND_PLURAL_LABELS (+15 more)

### Community 96 - "TypeDocument"
Cohesion: 0.42
Nodes (8): useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS, TypeDocument

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "admin/moderation/page.tsx"
Cohesion: 0.27
Nodes (5): metadata, ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata

### Community 100 - "public-profile-content.tsx"
Cohesion: 0.24
Nodes (7): DocumentsQuery, ProfileStats(), ProfileStatsProps, PublicProfileView(), PublicProfileDocuments(), usePublicUserDocuments(), PROFILE_PAGE_SIZE

### Community 101 - "RegisterScreen"
Cohesion: 0.29
Nodes (3): RegisterScreen(), useRegister(), register()

### Community 102 - "profile-content.tsx"
Cohesion: 0.38
Nodes (5): ProfileDetails(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, useProfileSummary()

### Community 104 - "charter-content.tsx"
Cohesion: 0.33
Nodes (4): CharterContent(), COMMITMENTS, SANCTIONS, metadata

### Community 105 - "profile-skeleton.tsx"
Cohesion: 0.24
Nodes (6): PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), PublicProfileContent(), PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 106 - "document-detail-skeleton.tsx"
Cohesion: 0.33
Nodes (3): DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps

### Community 107 - "document-upload-schema.ts"
Cohesion: 0.33
Nodes (4): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT

## Knowledge Gaps
- **533 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+528 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 728 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin-account-menu.tsx`, `lib/reports.ts`, `admin-users-content.tsx`, `use-documents-search.ts`, `web/package.json`, `document-card.tsx`, `lucide-react`, `admin-two-factor-setup.tsx`, `pdf-viewer.tsx`, `enums.ts`, `button.tsx`, `admin-tree-content.tsx`, `copyright-report-flow.tsx`, `formatNumber`, `routes.ts`, `forgot-password-screen.tsx`, `useSession`, `cn`, `academic-navigation.ts`, `admin-page-guard.tsx`, `admin-academic-tree.ts`, `container.tsx`, `auth-modal.tsx`, `filiere-detail-content.tsx`, `admin-evolution-chart.tsx`, `use-new-document-flow.ts`, `api/auth.ts`, `useAcademicTree`, `register-screen.tsx`, `ue-documents-content.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `category-detail-content.tsx`, `admin-mobile-menu.tsx`, `moderation-content.tsx`, `Button`, `next`, `admin/moderation/[id]/page.tsx`, `search-filters.tsx`, `login-screen.tsx`, `src/index.ts`, `admin-audit-content.tsx`, `admin/documents/[id]/modifier/page.tsx`, `use-admin-settings.ts`, `admin-user-detail-content.tsx`, `TypeDocument`, `app/layout.tsx`, `admin/moderation/page.tsx`, `public-profile-content.tsx`, `profile-skeleton.tsx`, `document-detail-skeleton.tsx`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `admin-account-menu.tsx`, `lib/reports.ts`, `admin-users-content.tsx`, `document-card.tsx`, `lucide-react`, `react`, `pdf-viewer.tsx`, `enums.ts`, `button.tsx`, `admin-tree-content.tsx`, `copyright-report-flow.tsx`, `formatNumber`, `forgot-password-screen.tsx`, `useSession`, `admin-academic-tree.ts`, `container.tsx`, `auth-modal.tsx`, `filiere-detail-content.tsx`, `admin-evolution-chart.tsx`, `useAcademicTree`, `register-screen.tsx`, `ue-documents-content.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `admin-mobile-menu.tsx`, `Button`, `lib/profile.ts`, `search-filters.tsx`, `use-admin-settings.ts`, `OnboardingFlow`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Why does `ApiError` connect `ApiError` to `mocks/admin-academic.ts`, `use-new-document-flow.ts`, `admin-users-content.tsx`, `api/auth.ts`, `public-profile-content.tsx`, `register-screen.tsx`, `copyright-report-flow.tsx`, `edit-document-content.tsx`, `mocks/users.ts`, `lucide-react`, `forgot-password-screen.tsx`, `handlers.ts`, `admin-two-factor-setup.tsx`, `report-detail-content.tsx`, `mocks/admin.ts`, `admin-user-detail-content.tsx`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _533 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/reports.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14666666666666667 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09009009009009009 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13538461538461538 - nodes in this community are weakly interconnected._