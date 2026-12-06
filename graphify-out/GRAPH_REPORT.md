# Graph Report - uldocs  (2026-12-06)

## Corpus Check
- 419 files · ~136,356 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2102 nodes · 6377 edges · 99 communities (89 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3a64bdff`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin/moderation/[id]/page.tsx
- mocks/admin-academic.ts
- lib/reports.ts
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- utils.ts
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- lucide-react
- document-action-bar.tsx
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
- routes.ts
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- admin-tree-content.tsx
- admin-settings-content.tsx
- filiere-detail-content.tsx
- mocks/admin.ts
- lib/document-upload.ts
- admin-documents-content.tsx
- skeleton.tsx
- container.tsx
- src/index.ts
- academic-navigation.ts
- lib/profile.ts
- document-card.tsx
- use-new-document-flow.ts
- onboarding-flow.tsx
- useNewDocumentFlow
- document-labels.ts
- use-session.ts
- new-document-form.tsx
- document-owner-menu.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- admin/documents/[id]/modifier/page.tsx
- api.ts
- useAdminSettings
- next
- contribute-link.tsx
- profile-document-grid.tsx
- api/reports.ts
- react
- ue-documents-content.tsx
- cn
- use-download-document.ts
- report-detail-content.tsx
- moderation-content.tsx
- admin-page-guard.tsx
- CopyrightReportFlow
- moderation.ts
- mocks/copyright.ts
- moderation-report-card.tsx
- api/support.ts
- search-filters.tsx
- DocumentDetail
- academic-content.test.ts
- @tanstack/react-query

## God Nodes (most connected - your core abstractions)
1. `cn()` - 162 edges
2. `react` - 119 edges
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
- `SimilarDocumentCard()` --calls--> `formatRating()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/similar-documents.tsx → apps/web/lib/format.ts

## Import Cycles
- None detected.

## Communities (99 total, 1 thin omitted)

### Community 0 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (49): refreshMockAcademic(), assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe() (+41 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.16
Nodes (17): ModerationFilters(), ModerationFiltersProps, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MAX_LENGTH, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema (+9 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (33): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+25 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.09
Nodes (38): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+30 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "utils.ts"
Cohesion: 0.14
Nodes (19): AdminMobileMenu(), AdminSidebar(), AuthDialogProps, DocumentFavoriteRow(), DocumentOptionsSheet(), DocumentReportDialog(), getFocusableElements(), handleKeyDown() (+11 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (27): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+19 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.23
Nodes (18): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+10 more)

### Community 10 - "web/package.json"
Cohesion: 0.04
Nodes (45): dependencies, clsx, @hookform/resolvers, lucide-react, next, react, react-dom, react-hook-form (+37 more)

### Community 11 - "package.json"
Cohesion: 0.10
Nodes (19): description, devDependencies, @biomejs/biome, prettier, turbo, engines, node, name (+11 more)

### Community 12 - "Règles du projet UL Docs"
Cohesion: 0.10
Nodes (19): 📐 Architecture frontend (`apps/web`), 🤖 Astuces de workflow IA, ⚙️ Commandes, 🎯 Contexte, 🧱 Conventions de nommage, 🖱️ Curseur des éléments interactifs, 📚 Documentation de référence (À LIRE OBLIGATOIREMENT), 🧩 Décomposition des écrans & composants (+11 more)

### Community 13 - "shared/package.json"
Cohesion: 0.12
Nodes (15): devDependencies, typescript, vitest, exports, typescript, vitest, main, name (+7 more)

### Community 14 - "lucide-react"
Cohesion: 0.12
Nodes (19): AdminAccess(), RegisterSuccess(), SUGGESTIONS, DownloadVariant, ModerationAccess(), ProfileLocked(), Button(), ButtonLink() (+11 more)

### Community 15 - "document-action-bar.tsx"
Cohesion: 0.24
Nodes (8): DocumentActionBar(), DocumentDownloadButton(), DocumentMobileBar(), DocumentShareButton(), ShareVariant, FavoriteButton(), useFavoriteToggle(), toggle()

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.07
Nodes (56): ApiError, getUeContext(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), createMockDocument(), updateMockDocument(), delay() (+48 more)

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

### Community 24 - "useAcademicTree"
Cohesion: 0.14
Nodes (15): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, EditDocumentPanel(), EditProfilePanel(), CategoryCard() (+7 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, resetReactions(), setReaction(), VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.11
Nodes (32): resetMockAdminState(), getMockDocument(), resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at() (+24 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.09
Nodes (19): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PageStepper(), commit(), PAGE_WIDTH_CLASS, pageElementId() (+11 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "problem-report-form.tsx"
Cohesion: 0.17
Nodes (16): ProblemReportForm(), ProblemReportFormProps, getMockProblemReports(), problemReports, resetMockProblemReports(), PROBLEM_DETAILS_MAX_LENGTH, PROBLEM_DETAILS_MIN_LENGTH, PROBLEM_DOCUMENT_URL_MAX_LENGTH (+8 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.09
Nodes (25): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+17 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-detail-page.tsx"
Cohesion: 0.17
Nodes (11): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps, DocumentCardAction(), copyWithTextarea(), useShareDocument(), share() (+3 more)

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
Cohesion: 0.12
Nodes (20): CopyrightReportFlowProps, formControlClass, COPYRIGHT_EMAIL_MAX_LENGTH, COPYRIGHT_MESSAGE_MAX_LENGTH, COPYRIGHT_MESSAGE_MIN_LENGTH, COPYRIGHT_NAME_MAX_LENGTH, COPYRIGHT_NAME_MIN_LENGTH, COPYRIGHT_PROOF_ACCEPT (+12 more)

### Community 42 - "document-detail.ts"
Cohesion: 0.19
Nodes (16): DocumentReaction(), vote(), ReactionVariant, VOTES, ReactionVariables, useDocumentReaction(), setDocumentReaction(), applyReaction() (+8 more)

### Community 43 - "routes.ts"
Cohesion: 0.22
Nodes (9): AdminHeaderSearch(), AdminNotifications(), AuthMobileTopBar(), HeaderSearch(), PRESERVED_KEYS, SearchBar(), SearchBarProps, AdminNavItem (+1 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.05
Nodes (43): AuthLink(), AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), OnboardingFlow(), handleContinue(), handleFinish() (+35 more)

### Community 49 - "admin-tree-content.tsx"
Cohesion: 0.08
Nodes (54): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminFloatingControls(), AdminSearchResults(), SKELETON_KEYS, AdminTreeDesktop(), AdminTreeMobile() (+46 more)

### Community 50 - "admin-settings-content.tsx"
Cohesion: 0.13
Nodes (12): AdminSettingsContent(), ConfigurationSection(), Section, SECTIONS, SecuritySection(), metadata, ADMIN_SETTINGS_QUERY_KEY, useUpdateAdminSettings() (+4 more)

### Community 51 - "filiere-detail-content.tsx"
Cohesion: 0.11
Nodes (19): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SearchFilters(), FiliereDetailSkeleton(), SKELETON_KEYS (+11 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (29): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+21 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.14
Nodes (24): ContributeSection(), UploadStep(), handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+16 more)

### Community 60 - "admin-documents-content.tsx"
Cohesion: 0.13
Nodes (18): AdminDocumentsContent(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), useAdminDocumentFilterOptions(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), DocumentCardSkeleton() (+10 more)

### Community 61 - "skeleton.tsx"
Cohesion: 0.16
Nodes (9): AdminDashboardSkeleton(), AdminSearchContent(), AdminSearchSkeleton(), metadata, AdminUsersSkeleton(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments() (+1 more)

### Community 62 - "container.tsx"
Cohesion: 0.12
Nodes (15): FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), EmptyResults(), metadata, CategorySection() (+7 more)

### Community 63 - "src/index.ts"
Cohesion: 0.05
Nodes (62): AdminDashboard(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, AdminAuditContent() (+54 more)

### Community 64 - "academic-navigation.ts"
Cohesion: 0.19
Nodes (16): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+8 more)

### Community 65 - "lib/profile.ts"
Cohesion: 0.17
Nodes (16): BADGE_ICONS, ProfileBadges(), PublicProfileContent(), useProfileSummary(), usePublicProfileSummary(), usePublicUserProfile(), resolveAcademicSelection(), getPublicUserProfile() (+8 more)

### Community 66 - "document-card.tsx"
Cohesion: 0.18
Nodes (14): DocumentTop(), ReportDetailView(), CardVariant, DocumentCardProps, DownloadsMeta(), GridContent(), RatingMeta(), SearchListContent() (+6 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.17
Nodes (14): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues (+6 more)

### Community 68 - "onboarding-flow.tsx"
Cohesion: 0.14
Nodes (16): AuthDialog(), getFocusableElements(), handleKeyDown(), Step, STEP_CONTENT, STEPS, DetailsStep(), AuthSelect() (+8 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 70 - "document-labels.ts"
Cohesion: 0.23
Nodes (9): DocumentStatusBadge(), STATUS_STYLES, UploadedDocumentCard(), FormatBadge(), LABELS, STATUT_DOCUMENT_LABELS, TRI_DOCUMENT_LABELS, TYPE_DOCUMENT_LABELS (+1 more)

### Community 71 - "use-session.ts"
Cohesion: 0.20
Nodes (5): FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata, DocumentCard()

### Community 72 - "new-document-form.tsx"
Cohesion: 0.18
Nodes (9): ClassificationStep(), ConfirmCancelDialog(), NewDocumentFlow(), NewDocumentForm(), SuccessStep(), metadata, NewDocumentFlowController, academicYearOptions() (+1 more)

### Community 73 - "document-owner-menu.tsx"
Cohesion: 0.15
Nodes (10): DocumentOwnerMenu(), DocumentOwnerMenuProps, ActionMenu(), ActionMenuItem, ActionMenuProps, DesktopItem(), ItemIcon(), itemStyles() (+2 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.23
Nodes (5): EditProfileContent(), metadata, EditProfileFormValues, editProfileSchema, zod

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.16
Nodes (13): DocumentEditContext, EditDocumentForm(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions(), ProfileAcademicInfo, resolveAcademicSelectionByUe() (+5 more)

### Community 76 - "admin/documents/[id]/modifier/page.tsx"
Cohesion: 0.20
Nodes (5): AdminDocumentEditPageProps, metadata, EditDocumentContent(), EditDocumentSkeleton(), EditDocumentPageProps

### Community 77 - "api.ts"
Cohesion: 0.07
Nodes (60): AdminTreeContent(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre(), useCreateAdminUe() (+52 more)

### Community 78 - "useAdminSettings"
Cohesion: 0.27
Nodes (5): Footer(), FooterLinks(), Header(), PlatformAvailability(), useAdminSettings()

### Community 79 - "next"
Cohesion: 0.08
Nodes (24): metadata, ProfileContent(), ProfileDetails(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton() (+16 more)

### Community 80 - "contribute-link.tsx"
Cohesion: 0.17
Nodes (10): CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+2 more)

### Community 81 - "profile-document-grid.tsx"
Cohesion: 0.14
Nodes (10): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), listAllPages(), useAllProfileDocuments(), filterProfileDocuments() (+2 more)

### Community 82 - "api/reports.ts"
Cohesion: 0.27
Nodes (9): ReportDetail(), ModerationDecisionInput, useModerationDecision(), useReport(), applyModerationAction(), getReport(), rejectReport(), ModerationActionPayload (+1 more)

### Community 83 - "react"
Cohesion: 0.18
Nodes (14): AdminHeader(), AdminShell(), instant, CopyrightReportDialog(), DesktopAccountMenu(), MobileMenu(), ProblemReportDialog(), useLogout() (+6 more)

### Community 84 - "ue-documents-content.tsx"
Cohesion: 0.12
Nodes (15): UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, DocumentResults(), DocumentResultsSkeleton(), getPageItems() (+7 more)

### Community 85 - "cn"
Cohesion: 0.15
Nodes (15): MobileFilterRow(), PdfToolbar(), TypeFilterRow(), TypeChip(), UeTypeChips(), AcademicPageHeaderSkeleton(), Breadcrumb(), BreadcrumbItem (+7 more)

### Community 86 - "use-download-document.ts"
Cohesion: 0.39
Nodes (7): DownloadButton(), DownloadVariables, saveFile(), useDownloadAction(), download(), useDownloadDocument(), downloadDocument()

### Community 87 - "report-detail-content.tsx"
Cohesion: 0.36
Nodes (8): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetailError(), useModerationForm(), ModerationContext, moderationDashboardHref(), getModerationReasonFieldCopy(), MODERATION_DECISION_LABELS

### Community 88 - "moderation-content.tsx"
Cohesion: 0.16
Nodes (11): metadata, ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useOpenReportsCount(), useReports() (+3 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.12
Nodes (8): metadata, SKELETON_KEYS, metadata, metadata, metadata, metadata, AdminPageGuard(), AdminShellSkeleton()

### Community 90 - "CopyrightReportFlow"
Cohesion: 0.22
Nodes (5): CopyrightReportPageContent(), CopyrightReportFlow(), handleProofChange(), CopyrightReportStep, buildCopyrightReportFormData()

### Community 91 - "moderation.ts"
Cohesion: 0.36
Nodes (6): FILTER_KEYS, useReportsSearch(), ModerationSearchState, parseModerationSearchState(), readMotifSignalement(), readStatutSignalement()

### Community 92 - "mocks/copyright.ts"
Cohesion: 0.33
Nodes (7): validateCopyrightProof(), copyrightReports, getMockCopyrightReports(), MockCopyrightReport, resetMockCopyrightReports(), submitMockCopyrightReport(), validReport

### Community 93 - "moderation-report-card.tsx"
Cohesion: 0.32
Nodes (6): ModerationReportCard(), ReportStatus(), STATUS_TONES, moderationReportHref(), MOTIF_SIGNALEMENT_LABELS, STATUT_SIGNALEMENT_LABELS

### Community 94 - "api/support.ts"
Cohesion: 0.39
Nodes (5): useSubmitCopyrightReport(), useSubmitProblemReport(), submitCopyrightReport(), submitProblemReport(), ProblemReportPayload

### Community 95 - "search-filters.tsx"
Cohesion: 0.17
Nodes (14): AdminDocumentsSearch, SearchFiltersProps, SheetOptions, FilterButton(), FilterField(), FilterSheet(), ResetFiltersButton(), SearchInput() (+6 more)

### Community 96 - "DocumentDetail"
Cohesion: 0.33
Nodes (4): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentDetail

### Community 99 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 103 - "@tanstack/react-query"
Cohesion: 0.05
Nodes (58): AdminDocumentMenu(), metadata, satoshi, INITIAL_NOTIFICATIONS, ProfileSettings(), PublicProfileView(), Providers(), Toggle() (+50 more)

## Knowledge Gaps
- **525 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+520 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 713 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin/moderation/[id]/page.tsx`, `admin-users-content.tsx`, `utils.ts`, `use-documents-search.ts`, `web/package.json`, `lucide-react`, `document-action-bar.tsx`, `admin-two-factor-setup.tsx`, `useAcademicTree`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `document-detail-page.tsx`, `copyright-report-flow.tsx`, `routes.ts`, `register-screen.tsx`, `admin-tree-content.tsx`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `lib/document-upload.ts`, `admin-documents-content.tsx`, `skeleton.tsx`, `container.tsx`, `src/index.ts`, `academic-navigation.ts`, `lib/profile.ts`, `document-card.tsx`, `use-new-document-flow.ts`, `onboarding-flow.tsx`, `new-document-form.tsx`, `document-owner-menu.tsx`, `edit-document-content.tsx`, `admin/documents/[id]/modifier/page.tsx`, `useAdminSettings`, `next`, `contribute-link.tsx`, `profile-document-grid.tsx`, `ue-documents-content.tsx`, `cn`, `moderation-content.tsx`, `admin-page-guard.tsx`, `CopyrightReportFlow`, `moderation.ts`, `search-filters.tsx`, `@tanstack/react-query`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `admin-users-content.tsx`, `utils.ts`, `lucide-react`, `document-action-bar.tsx`, `useAcademicTree`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `copyright-report-flow.tsx`, `document-detail.ts`, `routes.ts`, `register-screen.tsx`, `admin-tree-content.tsx`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `lib/document-upload.ts`, `admin-documents-content.tsx`, `skeleton.tsx`, `container.tsx`, `src/index.ts`, `document-card.tsx`, `onboarding-flow.tsx`, `document-labels.ts`, `use-session.ts`, `new-document-form.tsx`, `document-owner-menu.tsx`, `edit-document-content.tsx`, `api.ts`, `next`, `react`, `ue-documents-content.tsx`, `use-download-document.ts`, `CopyrightReportFlow`, `moderation-report-card.tsx`, `search-filters.tsx`, `@tanstack/react-query`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Why does `ApiError` connect `handlers.ts` to `lib/profile.ts`, `document-detail-page.tsx`, `use-new-document-flow.ts`, `admin-users-content.tsx`, `mocks/admin-academic.ts`, `@tanstack/react-query`, `edit-document-content.tsx`, `api.ts`, `register-screen.tsx`, `admin-two-factor-setup.tsx`, `report-detail-content.tsx`, `mocks/admin.ts`, `mocks/reports.ts`, `mocks/copyright.ts`, `problem-report-form.tsx`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _525 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/admin-academic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08708708708708708 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08979591836734693 - nodes in this community are weakly interconnected._