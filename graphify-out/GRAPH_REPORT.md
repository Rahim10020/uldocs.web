# Graph Report - uldocs  (2026-12-07)

## Corpus Check
- 422 files · ~136,467 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2111 nodes · 6418 edges · 101 communities (89 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a3fd5de1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- mocks/admin-academic.ts
- report-detail-content.tsx
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- button.tsx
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
- ButtonLink
- devDependencies
- routes/documents.ts
- @tanstack/react-query
- pdf-viewer.tsx
- uldocs
- problem-report-form.tsx
- Product Brief : UL Docs
- public-profile-content.tsx
- scripts
- admin-shell.tsx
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
- register-screen.tsx
- useAdminSettings
- favorites-content.tsx
- academic-navigation.ts
- mocks/admin.ts
- lib/document-upload.ts
- useAcademicTree
- admin-academic-tree.ts
- container.tsx
- api.ts
- login-screen.tsx
- filiere-detail-content.tsx
- admin-audit-content.tsx
- use-new-document-flow.ts
- utils.ts
- useNewDocumentFlow
- document-owner-menu.tsx
- mocks/copyright.ts
- use-filiere-filters.ts
- confirm-dialog.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- academic-content.test.ts
- admin-tree-content.tsx
- mocks/users.ts
- profile-skeleton.tsx
- new-document-form.tsx
- admin-documents-content.tsx
- profile-tab-content.tsx
- useSession
- category-detail-content.tsx
- search-filters.tsx
- api/auth.ts
- use-favorite-document.ts
- src/index.ts
- next
- lib/profile.ts
- ProfileDocumentGrid
- use-admin-settings.ts
- matieres/[id]/page.tsx
- filiere-filters.tsx
- categories-content.tsx
- document-detail-page.tsx
- app/layout.tsx
- server.ts
- api/documents.ts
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
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (101 total, 3 thin omitted)

### Community 0 - "react"
Cohesion: 0.13
Nodes (25): AdminAccountMenu(), AdminMobileMenu(), AdminSidebar(), AuthDialogProps, CopyrightReportDialog(), DesktopAccountMenu(), MobileMenu(), ProblemReportDialog() (+17 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (49): refreshMockAcademic(), assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe() (+41 more)

### Community 2 - "report-detail-content.tsx"
Cohesion: 0.06
Nodes (49): AdminModerationReportPageProps, metadata, COPYRIGHT_MOTIF, ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), ReportStatus(), STATUS_TONES (+41 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (29): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+21 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.10
Nodes (31): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+23 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "button.tsx"
Cohesion: 0.13
Nodes (17): AdminFloatingControls(), AuthDialog(), getFocusableElements(), handleKeyDown(), RegisterSuccess(), SuccessStep(), Button(), ButtonLinkProps (+9 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (27): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+19 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.15
Nodes (25): useAdminDocumentsSearch(), DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch() (+17 more)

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
Cohesion: 0.10
Nodes (26): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), metadata, AcademicLinkCard(), AcademicLinkCardSkeleton(), AcademicPageHeaderSkeleton(), Breadcrumb(), BreadcrumbItem (+18 more)

### Community 15 - "document-options-sheet.tsx"
Cohesion: 0.18
Nodes (12): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant (+4 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.08
Nodes (62): ApiError, getUeContext(), listMockAudit(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), updateMockAdminUser(), createMockDocument() (+54 more)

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

### Community 24 - "ButtonLink"
Cohesion: 0.13
Nodes (15): AdminAccess(), NewDocumentFlow(), metadata, UeDocumentsEmpty(), ModerationAccess(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+7 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "@tanstack/react-query"
Cohesion: 0.19
Nodes (11): UpdateAdminUserVariables, useAdminUserUpdate(), BulkAction, usePublicUserDocuments(), updateAdminUser(), listDocuments(), listPublicUserDocuments(), queryKeys (+3 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.07
Nodes (24): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PageStepper() (+16 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "problem-report-form.tsx"
Cohesion: 0.18
Nodes (13): ProblemReportForm(), ProblemReportFormProps, useSubmitProblemReport(), submitProblemReport(), PROBLEM_DETAILS_MAX_LENGTH, PROBLEM_DOCUMENT_URL_MAX_LENGTH, PROBLEM_EMAIL_MAX_LENGTH, ProblemReportFormOutput (+5 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "public-profile-content.tsx"
Cohesion: 0.17
Nodes (12): DocumentsQuery, ProfileStats(), ProfileStatsProps, PublicProfileContent(), PublicProfileView(), PublicProfileDocuments(), DownloadsMeta(), usePublicProfileSummary() (+4 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "admin-shell.tsx"
Cohesion: 0.40
Nodes (3): AdminHeader(), AdminShell(), instant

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
Nodes (24): CopyrightReportPageContent(), CopyrightReportFlow(), CopyrightReportFlowProps, CopyrightReportStep, formControlClass, useSubmitCopyrightReport(), submitCopyrightReport(), buildCopyrightReportFormData() (+16 more)

### Community 42 - "document-detail.ts"
Cohesion: 0.17
Nodes (17): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), SearchListContent(), ReactionVariables, useDocumentReaction() (+9 more)

### Community 43 - "routes.ts"
Cohesion: 0.11
Nodes (17): metadata, AdminHeaderSearch(), AdminNotifications(), AuthMobileTopBar(), CharterContent(), COMMITMENTS, SANCTIONS, metadata (+9 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.16
Nodes (20): AuthLink(), RegisterForm(), EMPTY_DRAFT, FloatingInput, FloatingInputProps, LoadingDots(), PasswordInput, PasswordInputProps (+12 more)

### Community 49 - "useAdminSettings"
Cohesion: 0.17
Nodes (6): AdminSettingsContent(), metadata, Footer(), Header(), PlatformAvailability(), useAdminSettings()

### Community 50 - "favorites-content.tsx"
Cohesion: 0.24
Nodes (4): FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata

### Community 51 - "academic-navigation.ts"
Cohesion: 0.20
Nodes (10): UeDocumentsContent(), AcademicNiveau, AcademicSemestre, FiliereContext, findUe(), listFiliereUes(), UeContext, filieres (+2 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.06
Nodes (46): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+38 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.14
Nodes (25): ContributeSection(), UploadStep(), handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+17 more)

### Community 60 - "useAcademicTree"
Cohesion: 0.17
Nodes (8): OnboardingFlow(), handleContinue(), handleFinish(), CategoriesContent(), metadata, EditDocumentPanel(), CategorySection(), useAcademicTree()

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.05
Nodes (74): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+66 more)

### Community 62 - "container.tsx"
Cohesion: 0.20
Nodes (10): FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), DocumentSection(), HeaderShell(), AccordionItem (+2 more)

### Community 63 - "api.ts"
Cohesion: 0.05
Nodes (52): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+44 more)

### Community 64 - "login-screen.tsx"
Cohesion: 0.10
Nodes (8): AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), RegisterScreen(), useAppShellInert(), useNextPath(), getSafeNextPath()

### Community 65 - "filiere-detail-content.tsx"
Cohesion: 0.22
Nodes (8): FiliereDetailContent(), FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps, metadata, AcademicNotFound(), ErrorPanel(), findFiliere()

### Community 66 - "admin-audit-content.tsx"
Cohesion: 0.15
Nodes (21): AdminRecentActivity(), AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, useAdminAuditSearch(), useAdminAudit() (+13 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.18
Nodes (14): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues, validValues (+6 more)

### Community 68 - "utils.ts"
Cohesion: 0.09
Nodes (24): EntityDialog(), dismiss(), ConfigurationSection(), Section, SECTIONS, Step, STEP_CONTENT, STEPS (+16 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.13
Nodes (10): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+2 more)

### Community 70 - "document-owner-menu.tsx"
Cohesion: 0.29
Nodes (5): DocumentOwnerMenu(), DocumentOwnerMenuProps, useAdminDocumentBulkDelete(), useDeleteDocument(), deleteDocument()

### Community 71 - "mocks/copyright.ts"
Cohesion: 0.23
Nodes (10): handleProofChange(), copyrightReportSchema, validateCopyrightProof(), copyrightReports, getMockCopyrightReports(), MockCopyrightReport, resetMockCopyrightReports(), submitMockCopyrightReport() (+2 more)

### Community 72 - "use-filiere-filters.ts"
Cohesion: 0.42
Nodes (7): useFiliereFilters(), AcademicFiliere, listFiliereSemestres(), FiliereFiltersState, parseFiliereFilters(), resolveFiliereFilters(), filiereCandidate

### Community 73 - "confirm-dialog.tsx"
Cohesion: 0.09
Nodes (18): AdminDocumentMenu(), ConfirmDialog(), ConfirmDialogProps, TONE_STYLES, ActionMenu(), ActionMenuItem, ActionMenuProps, DesktopItem() (+10 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.13
Nodes (14): EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, useUpdateProfile(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection (+6 more)

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.10
Nodes (18): AdminDocumentEditPageProps, metadata, DocumentEditContext, EditDocumentContent(), EditDocumentForm(), EditDocumentSkeleton(), EditDocumentPageProps, useDocument() (+10 more)

### Community 76 - "academic-content.test.ts"
Cohesion: 0.33
Nodes (8): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres, ues

### Community 77 - "admin-tree-content.tsx"
Cohesion: 0.08
Nodes (53): AdminTreeContent(), SKELETON_KEYS, useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre() (+45 more)

### Community 78 - "mocks/users.ts"
Cohesion: 0.10
Nodes (20): analyses, anglais, clearStoredSessionUserId(), droitPrive, economie, genieLogiciel, getMockSessionUser(), getSessionStorage() (+12 more)

### Community 79 - "profile-skeleton.tsx"
Cohesion: 0.28
Nodes (5): PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 80 - "new-document-form.tsx"
Cohesion: 0.36
Nodes (5): ClassificationStep(), ConfirmCancelDialog(), NewDocumentForm(), academicYearOptions(), currentAcademicYear()

### Community 81 - "admin-documents-content.tsx"
Cohesion: 0.11
Nodes (21): AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), EmptyResults(), SUGGESTIONS, PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, DocumentCard() (+13 more)

### Community 82 - "profile-tab-content.tsx"
Cohesion: 0.32
Nodes (5): ProfileContent(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 83 - "useSession"
Cohesion: 0.29
Nodes (9): DocumentCardAction(), DownloadVariables, saveFile(), useDownloadAction(), useDownloadDocument(), useSession(), getMe(), getSession() (+1 more)

### Community 84 - "category-detail-content.tsx"
Cohesion: 0.23
Nodes (8): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, AcademicPageHeader(), getFaculteDescription(), findFaculte()

### Community 85 - "search-filters.tsx"
Cohesion: 0.10
Nodes (27): AdminTreeToolbar(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), MobileFilterRow(), SearchFiltersProps, SheetOptions (+19 more)

### Community 86 - "api/auth.ts"
Cohesion: 0.14
Nodes (13): SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), useForgotPassword(), useLogin(), useRegister(), changePassword(), deleteMyAccount() (+5 more)

### Community 87 - "use-favorite-document.ts"
Cohesion: 0.39
Nodes (7): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite()

### Community 88 - "src/index.ts"
Cohesion: 0.15
Nodes (24): AdminSearchResults(), useAdminDocuments(), useAdminUsers(), ModerationDecisionInput, useModerationDecision(), getAcademicTree(), getAdminStats(), listAdminDocuments() (+16 more)

### Community 89 - "next"
Cohesion: 0.08
Nodes (14): metadata, SKELETON_KEYS, AdminDocumentsContent(), metadata, metadata, metadata, AdminSearchContent(), AdminSearchSkeleton() (+6 more)

### Community 90 - "lib/profile.ts"
Cohesion: 0.17
Nodes (15): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileTabs(), TabLink(), useProfileSummary(), PROFILE_BADGES, PROFILE_MOCK (+7 more)

### Community 92 - "use-admin-settings.ts"
Cohesion: 0.48
Nodes (5): ADMIN_SETTINGS_QUERY_KEY, useUpdateAdminSettings(), getAdminSettings(), updateAdminSettings(), AdminSettingsUpdatePayload

### Community 93 - "matieres/[id]/page.tsx"
Cohesion: 0.33
Nodes (3): UeDocumentsSkeleton(), MatierePageProps, metadata

### Community 94 - "filiere-filters.tsx"
Cohesion: 0.70
Nodes (4): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre()

### Community 95 - "categories-content.tsx"
Cohesion: 0.21
Nodes (9): CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, CategoryCard(), CategoryCardSkeleton(), ICONS, SearchSelectOption, SectionHeading() (+1 more)

### Community 96 - "document-detail-page.tsx"
Cohesion: 0.18
Nodes (10): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, SimilarDocuments(), DocumentPageProps, copyWithTextarea(), useShareDocument(), share() (+2 more)

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 103 - "api/documents.ts"
Cohesion: 0.17
Nodes (16): DocumentReportDialog(), useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), useReportDocument(), UpdateDocumentVariables (+8 more)

### Community 105 - "moderation-content.tsx"
Cohesion: 0.16
Nodes (11): metadata, ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useOpenReportsCount(), FILTER_KEYS (+3 more)

## Knowledge Gaps
- **531 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+526 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 719 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `report-detail-content.tsx`, `admin-users-content.tsx`, `button.tsx`, `use-documents-search.ts`, `web/package.json`, `cn`, `document-options-sheet.tsx`, `admin-two-factor-setup.tsx`, `ButtonLink`, `@tanstack/react-query`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `public-profile-content.tsx`, `admin-shell.tsx`, `copyright-report-flow.tsx`, `routes.ts`, `register-screen.tsx`, `useAdminSettings`, `lib/document-upload.ts`, `admin-academic-tree.ts`, `container.tsx`, `api.ts`, `login-screen.tsx`, `filiere-detail-content.tsx`, `admin-audit-content.tsx`, `use-new-document-flow.ts`, `utils.ts`, `document-owner-menu.tsx`, `use-filiere-filters.ts`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `profile-skeleton.tsx`, `admin-documents-content.tsx`, `profile-tab-content.tsx`, `category-detail-content.tsx`, `search-filters.tsx`, `api/auth.ts`, `next`, `matieres/[id]/page.tsx`, `categories-content.tsx`, `document-detail-page.tsx`, `app/layout.tsx`, `api/documents.ts`, `moderation-content.tsx`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `react`, `report-detail-content.tsx`, `admin-users-content.tsx`, `button.tsx`, `document-options-sheet.tsx`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `copyright-report-flow.tsx`, `document-detail.ts`, `routes.ts`, `register-screen.tsx`, `useAdminSettings`, `lib/document-upload.ts`, `useAcademicTree`, `admin-academic-tree.ts`, `container.tsx`, `login-screen.tsx`, `utils.ts`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `admin-documents-content.tsx`, `search-filters.tsx`, `lib/profile.ts`, `categories-content.tsx`, `api/documents.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `ApiError` connect `handlers.ts` to `document-detail-page.tsx`, `public-profile-content.tsx`, `report-detail-content.tsx`, `use-new-document-flow.ts`, `admin-users-content.tsx`, `mocks/admin-academic.ts`, `mocks/copyright.ts`, `edit-document-content.tsx`, `mocks/users.ts`, `register-screen.tsx`, `api/auth.ts`, `admin-two-factor-setup.tsx`, `src/index.ts`, `mocks/admin.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _531 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.12727272727272726 - nodes in this community are weakly interconnected._
- **Should `mocks/admin-academic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.060455486542443065 - nodes in this community are weakly interconnected._