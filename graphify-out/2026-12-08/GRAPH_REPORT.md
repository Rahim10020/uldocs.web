# Graph Report - uldocs  (2026-12-08)

## Corpus Check
- 425 files · ~137,985 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2132 nodes · 6496 edges · 100 communities (89 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fe62eb03`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useSession
- mocks/admin-academic.ts
- moderation-content.tsx
- mocks/documents.ts
- admin-users-content.tsx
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
- admin-two-factor-setup.tsx
- favorites-content.tsx
- devDependencies
- routes/documents.ts
- react
- cn
- uldocs
- problem-report-form.tsx
- Product Brief : UL Docs
- lucide-react
- scripts
- admin-tree-content.tsx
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
- header.tsx
- lib/reports.ts
- academic-navigation.ts
- mocks/admin.ts
- lib/document-upload.ts
- admin-page-guard.tsx
- admin-academic-tree.ts
- container.tsx
- mocks/academic.ts
- auth-modal.tsx
- filiere-detail-content.tsx
- admin-audit-content.tsx
- use-new-document-flow.ts
- api/auth.ts
- useNewDocumentFlow
- skeleton.tsx
- register-screen.tsx
- TypeDocument
- confirm-dialog.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- ue-documents-content.tsx
- api.ts
- mocks/users.ts
- admin-shell.tsx
- report-detail-content.tsx
- utils.ts
- admin/profil/page.tsx
- admin/moderation/[id]/page.tsx
- academic-content.test.ts
- search-filters.tsx
- login-screen.tsx
- src/index.ts
- admin-recent-activity.tsx
- admin/documents/[id]/modifier/page.tsx
- next
- RegisterScreen
- use-admin-settings.ts
- OnboardingFlow
- AuthSelect
- academic-labels.ts
- DocumentDetailPage
- server.ts
- app/layout.tsx
- admin/moderation/page.tsx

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

## Communities (100 total, 2 thin omitted)

### Community 0 - "useSession"
Cohesion: 0.21
Nodes (15): AdminAccountMenu(), AdminHeaderSearch(), AdminMobileMenu(), DocumentReportDialog(), DesktopAccountMenu(), MobileMenu(), UserAvatar(), useDialog() (+7 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "moderation-content.tsx"
Cohesion: 0.16
Nodes (14): ModerationDashboard(), ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), FILTER_KEYS, useReportsSearch(), useReports(), MODERATION_PAGE_SIZE (+6 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (34): fileSizeInKiloOctets(), getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), createMockDocument(), CreateMockDocumentInput, defaultTitle() (+26 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.05
Nodes (60): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+52 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "mocks/reports.ts"
Cohesion: 0.14
Nodes (29): getMockDocument(), resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed() (+21 more)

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
Cohesion: 0.13
Nodes (21): DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), ReportDetailView(), ProfileStats(), ProfileStatsProps, CardVariant, DocumentCardProps (+13 more)

### Community 15 - "document-detail-page.tsx"
Cohesion: 0.11
Nodes (18): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentPreview(), PdfViewer (+10 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.11
Nodes (41): request(), ApiError, DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), updateMockAdminUser(), delay(), mockRequest() (+33 more)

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

### Community 24 - "favorites-content.tsx"
Cohesion: 0.24
Nodes (4): FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "react"
Cohesion: 0.18
Nodes (11): AuthDialogProps, AuthMobileTopBar(), CopyrightReportDialog(), ProblemReportDialog(), Modal(), useBodyScrollLock(), UseDialogOptions, FOOTER_LINKS (+3 more)

### Community 28 - "cn"
Cohesion: 0.10
Nodes (22): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PageStepper(), commit(), PdfToolbar(), PAGE_WIDTH_CLASS (+14 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "problem-report-form.tsx"
Cohesion: 0.17
Nodes (14): ProblemReportForm(), ProblemReportFormProps, useSubmitProblemReport(), submitProblemReport(), PROBLEM_DETAILS_MAX_LENGTH, PROBLEM_DETAILS_MIN_LENGTH, PROBLEM_DOCUMENT_URL_MAX_LENGTH, PROBLEM_EMAIL_MAX_LENGTH (+6 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "lucide-react"
Cohesion: 0.09
Nodes (22): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), useAdminDocumentFilterOptions(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), DocumentsQuery, PROFILE_GRID_SKELETON_KEYS (+14 more)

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
Cohesion: 0.07
Nodes (33): CopyrightReportPageContent(), CopyrightReportFlow(), handleProofChange(), CopyrightReportFlowProps, CopyrightReportStep, formControlClass, useSubmitCopyrightReport(), submitCopyrightReport() (+25 more)

### Community 42 - "document-detail.ts"
Cohesion: 0.18
Nodes (15): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentCardAction(), useDocumentReaction(), applyReaction(), BreadcrumbItem (+7 more)

### Community 43 - "routes.ts"
Cohesion: 0.11
Nodes (16): AdminAccess(), CharterContent(), COMMITMENTS, SANCTIONS, metadata, NewDocumentFlow(), metadata, ModerationAccess() (+8 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.19
Nodes (16): AuthLink(), FloatingInput, FloatingInputProps, LoadingDots(), PasswordInput, PasswordInputProps, emailSchema, ForgotPasswordFormValues (+8 more)

### Community 49 - "header.tsx"
Cohesion: 0.15
Nodes (11): ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, Footer(), FooterLinks(), Header(), HeaderSearch() (+3 more)

### Community 50 - "lib/reports.ts"
Cohesion: 0.15
Nodes (20): COPYRIGHT_MOTIF, ReportStatus(), STATUS_TONES, MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MAX_LENGTH, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput (+12 more)

### Community 51 - "academic-navigation.ts"
Cohesion: 0.10
Nodes (25): SearchFilters(), FiliereDetailContent(), FiliereDetailSkeleton(), FiliereFilters(), FilierePageProps, metadata, useFiliereFilters(), formatNiveau() (+17 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.09
Nodes (30): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+22 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.15
Nodes (19): handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, getDocumentFormat(), getFileExtension() (+11 more)

### Community 60 - "admin-page-guard.tsx"
Cohesion: 0.11
Nodes (9): metadata, SKELETON_KEYS, metadata, AdminSearchContent(), AdminSearchSkeleton(), metadata, AdminUserPageProps, metadata (+1 more)

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (31): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+23 more)

### Community 62 - "container.tsx"
Cohesion: 0.12
Nodes (20): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), EmptyResults(), metadata (+12 more)

### Community 63 - "mocks/academic.ts"
Cohesion: 0.11
Nodes (21): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), getUeContext(), indexFacultes(), mockAcademic, MockFiliere (+13 more)

### Community 64 - "auth-modal.tsx"
Cohesion: 0.23
Nodes (3): AuthModal(), ForgotPasswordScreen(), useAppShellInert()

### Community 65 - "filiere-detail-content.tsx"
Cohesion: 0.16
Nodes (14): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SKELETON_KEYS, AcademicNotFound(), ErrorPanel() (+6 more)

### Community 66 - "admin-audit-content.tsx"
Cohesion: 0.06
Nodes (49): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, AdminDocumentsContent() (+41 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.17
Nodes (15): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues (+7 more)

### Community 68 - "api/auth.ts"
Cohesion: 0.18
Nodes (10): SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), useForgotPassword(), changePassword(), deleteMyAccount(), forgotPassword(), getMe() (+2 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.11
Nodes (14): NewDocumentForm(), EditProfilePanel(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue() (+6 more)

### Community 70 - "skeleton.tsx"
Cohesion: 0.11
Nodes (15): AdminUsersSkeleton(), AdminShellSkeleton(), CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, DocumentDetailSkeleton() (+7 more)

### Community 71 - "register-screen.tsx"
Cohesion: 0.23
Nodes (12): AuthDialog(), getFocusableElements(), handleKeyDown(), Step, STEP_CONTENT, STEPS, RegisterForm(), EMPTY_DRAFT (+4 more)

### Community 72 - "TypeDocument"
Cohesion: 0.42
Nodes (8): useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS, TypeDocument

### Community 73 - "confirm-dialog.tsx"
Cohesion: 0.08
Nodes (22): AdminDocumentMenu(), ConfirmDialog(), ConfirmDialogProps, TONE_STYLES, DocumentOwnerMenu(), DocumentOwnerMenuProps, ActionMenu(), ActionMenuItem (+14 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.17
Nodes (9): EditProfileContent(), EditProfileForm(), metadata, useUpdateProfile(), updateProfile(), EditProfileFormValues, editProfileSchema, UpdateProfilePayload (+1 more)

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.15
Nodes (14): DocumentEditContext, EditDocumentForm(), EditDocumentPanel(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions(), ProfileAcademicInfo (+6 more)

### Community 76 - "ue-documents-content.tsx"
Cohesion: 0.17
Nodes (10): UeDocumentsContent(), UeDocumentsSkeleton(), UeDocumentsEmpty(), UeFilters(), MatierePageProps, metadata, DocumentResults(), DocumentResultsSkeleton() (+2 more)

### Community 77 - "api.ts"
Cohesion: 0.11
Nodes (41): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+33 more)

### Community 78 - "mocks/users.ts"
Cohesion: 0.10
Nodes (19): analyses, anglais, clearStoredSessionUserId(), CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser() (+11 more)

### Community 79 - "admin-shell.tsx"
Cohesion: 0.24
Nodes (7): AdminHeader(), AdminShell(), AdminSidebar(), instant, ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 80 - "report-detail-content.tsx"
Cohesion: 0.31
Nodes (10): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail(), ReportDetailError(), useModerationForm(), useReport(), ModerationContext, moderationDashboardHref() (+2 more)

### Community 81 - "utils.ts"
Cohesion: 0.08
Nodes (30): AdminFloatingControls(), ConfigurationSection(), Section, SECTIONS, SUGGESTIONS, ClassificationStep(), ConfirmCancelDialog(), DetailsStep() (+22 more)

### Community 82 - "admin/profil/page.tsx"
Cohesion: 0.16
Nodes (10): metadata, ProfileContent(), PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), ProfileTabContent(), metadata, PublicProfilePageProps, metadata (+2 more)

### Community 83 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 84 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 85 - "search-filters.tsx"
Cohesion: 0.14
Nodes (20): AdminDocumentsSearch, MobileFilterRow(), SearchFiltersProps, SheetOptions, TypeFilterRow(), TypeChip(), UeTypeChips(), FilterButton() (+12 more)

### Community 86 - "login-screen.tsx"
Cohesion: 0.22
Nodes (6): LoginForm(), LoginScreen(), useLogin(), useNextPath(), login(), getSafeNextPath()

### Community 87 - "src/index.ts"
Cohesion: 0.05
Nodes (75): PublicProfileContent(), PublicProfileView(), PublicProfileRoute(), useAdminDocumentBulkDelete(), UpdateAdminUserVariables, ReactionVariables, useDocument(), DownloadVariables (+67 more)

### Community 88 - "admin-recent-activity.tsx"
Cohesion: 0.38
Nodes (4): AdminRecentActivity(), useAdminAudit(), formatRelativeTime(), NOW

### Community 89 - "admin/documents/[id]/modifier/page.tsx"
Cohesion: 0.20
Nodes (5): AdminDocumentEditPageProps, metadata, EditDocumentContent(), EditDocumentSkeleton(), EditDocumentPageProps

### Community 90 - "next"
Cohesion: 0.11
Nodes (21): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileDocumentGrid(), ProfileTabs(), TabLink(), useProfileDocumentBulkAction(), useProfileSummary() (+13 more)

### Community 91 - "RegisterScreen"
Cohesion: 0.29
Nodes (3): RegisterScreen(), useRegister(), register()

### Community 92 - "use-admin-settings.ts"
Cohesion: 0.16
Nodes (12): AdminSettingsContent(), metadata, AdminNotifications(), PlatformAvailability(), ADMIN_SETTINGS_QUERY_KEY, useAdminSettings(), useUpdateAdminSettings(), useOpenReportsCount() (+4 more)

### Community 93 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 94 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 95 - "academic-labels.ts"
Cohesion: 0.09
Nodes (23): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS, NODE_KIND_PLURAL_LABELS (+15 more)

### Community 96 - "DocumentDetailPage"
Cohesion: 0.25
Nodes (5): DocumentDetailPage(), DocumentPageProps, copyWithTextarea(), useShareDocument(), share()

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 105 - "admin/moderation/page.tsx"
Cohesion: 0.27
Nodes (5): metadata, ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata

## Knowledge Gaps
- **534 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+529 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 727 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useSession`, `moderation-content.tsx`, `admin-users-content.tsx`, `use-documents-search.ts`, `web/package.json`, `document-card.tsx`, `document-detail-page.tsx`, `admin-two-factor-setup.tsx`, `cn`, `problem-report-form.tsx`, `lucide-react`, `admin-tree-content.tsx`, `copyright-report-flow.tsx`, `routes.ts`, `forgot-password-screen.tsx`, `header.tsx`, `lib/reports.ts`, `academic-navigation.ts`, `admin-page-guard.tsx`, `admin-academic-tree.ts`, `container.tsx`, `auth-modal.tsx`, `filiere-detail-content.tsx`, `admin-audit-content.tsx`, `use-new-document-flow.ts`, `api/auth.ts`, `skeleton.tsx`, `register-screen.tsx`, `TypeDocument`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `ue-documents-content.tsx`, `admin-shell.tsx`, `utils.ts`, `admin/profil/page.tsx`, `admin/moderation/[id]/page.tsx`, `search-filters.tsx`, `login-screen.tsx`, `src/index.ts`, `admin/documents/[id]/modifier/page.tsx`, `use-admin-settings.ts`, `DocumentDetailPage`, `app/layout.tsx`, `admin/moderation/page.tsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `useSession`, `admin-users-content.tsx`, `document-card.tsx`, `document-detail-page.tsx`, `react`, `problem-report-form.tsx`, `lucide-react`, `admin-tree-content.tsx`, `copyright-report-flow.tsx`, `document-detail.ts`, `forgot-password-screen.tsx`, `header.tsx`, `lib/reports.ts`, `admin-academic-tree.ts`, `container.tsx`, `auth-modal.tsx`, `filiere-detail-content.tsx`, `admin-audit-content.tsx`, `skeleton.tsx`, `register-screen.tsx`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `admin-shell.tsx`, `utils.ts`, `search-filters.tsx`, `next`, `use-admin-settings.ts`, `OnboardingFlow`, `AuthSelect`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Why does `ApiError` connect `handlers.ts` to `mocks/admin-academic.ts`, `use-new-document-flow.ts`, `admin-users-content.tsx`, `api/auth.ts`, `mocks/reports.ts`, `register-screen.tsx`, `copyright-report-flow.tsx`, `edit-document-content.tsx`, `mocks/users.ts`, `document-detail-page.tsx`, `forgot-password-screen.tsx`, `report-detail-content.tsx`, `admin-two-factor-setup.tsx`, `src/index.ts`, `mocks/admin.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _534 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08502024291497975 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.052289815447710185 - nodes in this community are weakly interconnected._
- **Should `biome.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._