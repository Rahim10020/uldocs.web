# Graph Report - uldocs  (2026-12-11)

## Corpus Check
- 440 files · ~140,696 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2179 nodes · 6703 edges · 117 communities (104 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 59 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5f3bfa9d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- mocks/copyright.ts
- mocks/admin-academic.ts
- handlers.ts
- mocks/documents.ts
- mocks/two-factor.ts
- biome.json
- ApiError
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- lucide-react
- DocumentDetail
- tasks
- mocks/users.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- apiFetch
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
- forgot-password-screen.tsx
- charter-content.tsx
- AdminSettingsContent
- academic-navigation.ts
- mocks/admin.ts
- lib/document-upload.ts
- next
- admin-academic-tree.ts
- container.tsx
- @tanstack/react-query
- api/admin.ts
- academic-labels.ts
- document-detail.ts
- use-new-document-flow.ts
- auth-modal.tsx
- useNewDocumentFlow
- skeleton.tsx
- api.ts
- ue-documents-content.tsx
- action-menu.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- OnboardingFlow
- search-bar.tsx
- avatar-upload.tsx
- new-document-form.tsx
- api/reports.ts
- admin-documents-content.tsx
- admin-two-factor-setup.tsx
- lib/reports.ts
- register-screen.tsx
- search-filters.tsx
- image-preview.tsx
- api/auth.ts
- admin-audit-content.tsx
- use-download-document.ts
- use-profile-documents.ts
- admin-users-content.tsx
- useAdminSettings
- document-detail-page.tsx
- admin/moderation/[id]/page.tsx
- document-report-dialog.tsx
- TypeDocument
- report-detail-content.tsx
- app/layout.tsx
- moderation-content.tsx
- document-labels.ts
- auth-select.tsx
- button.tsx
- profile-document-grid.tsx
- react
- src/index.ts
- login-screen.tsx
- ue-type-chips.tsx
- use-favorite-document.ts
- favorites-content.tsx
- moderation.ts
- document-detail-skeleton.tsx
- formatDate
- document-card-action.tsx
- RegisterScreen
- filiere-filters.tsx
- server.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 169 edges
2. `react` - 128 edges
3. `lucide-react` - 101 edges
4. `mockRequest()` - 81 edges
5. `routes` - 78 edges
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
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (117 total, 4 thin omitted)

### Community 0 - "mocks/copyright.ts"
Cohesion: 0.23
Nodes (10): handleProofChange(), copyrightReportSchema, validateCopyrightProof(), copyrightReports, getMockCopyrightReports(), MockCopyrightReport, resetMockCopyrightReports(), submitMockCopyrightReport() (+2 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "handlers.ts"
Cohesion: 0.15
Nodes (26): getUeContext(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), createMockDocument(), updateMockDocument(), delay(), mockRequest() (+18 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (33): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+25 more)

### Community 4 - "mocks/two-factor.ts"
Cohesion: 0.26
Nodes (11): cancelMockTwoFactorSetup(), createMockTwoFactorSetup(), DEMO_RECOVERY_CODES, getMockTwoFactorStatus(), pendingSetups, readEnabledAdminIds(), verifyMockTwoFactorSetup(), writeEnabledAdminIds() (+3 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "ApiError"
Cohesion: 0.12
Nodes (34): ApiError, getMockAdminUser(), resetMockAdminState(), getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at() (+26 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (28): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+20 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.23
Nodes (18): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+10 more)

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

### Community 14 - "lucide-react"
Cohesion: 0.11
Nodes (21): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SKELETON_KEYS, ConfirmDialog(), ConfirmDialogProps, TONE_STYLES, CardVariant, DocumentCard() (+13 more)

### Community 15 - "DocumentDetail"
Cohesion: 0.25
Nodes (9): DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant, FavoriteButton(), useFavoriteToggle(), toggle() (+1 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "mocks/users.ts"
Cohesion: 0.09
Nodes (29): analyses, anglais, changeMockPassword(), clearStoredSessionUserId(), CURRENT_USER, deleteMockAccount(), droitPrive, economie (+21 more)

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
Cohesion: 0.22
Nodes (13): ADMIN_SETTINGS_QUERY_KEY, useUpdateAdminSettings(), TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), getAdminSettings(), updateAdminSettings(), apiFetch(), request() (+5 more)

### Community 24 - "problem-report-form.tsx"
Cohesion: 0.13
Nodes (21): ProblemReportForm(), ProblemReportFormProps, formControlClass, useSubmitProblemReport(), submitProblemReport(), getMockProblemReports(), problemReports, resetMockProblemReports() (+13 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "useSession"
Cohesion: 0.14
Nodes (23): AdminAccountMenu(), AdminMobileMenu(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, CopyrightReportDialog(), DesktopAccountMenu() (+15 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.10
Nodes (16): PageThumbnailRail(), PageThumbnailRailSkeleton(), PageStepper(), commit(), PAGE_WIDTH_CLASS, pageElementId(), PagePicker(), commit() (+8 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "mocks/academic.ts"
Cohesion: 0.11
Nodes (20): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+12 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "cn"
Cohesion: 0.12
Nodes (21): AdminFloatingControls(), ConfigurationSection(), Section, SECTIONS, AdminSidebar(), PdfToolbar(), TabLink(), AcademicPageHeaderSkeleton() (+13 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "admin-tree-content.tsx"
Cohesion: 0.08
Nodes (50): AdminTreeContent(), SKELETON_KEYS, useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre() (+42 more)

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
Nodes (23): CopyrightReportPageContent(), CopyrightReportFlow(), CopyrightReportFlowProps, CopyrightReportStep, useSubmitCopyrightReport(), submitCopyrightReport(), buildCopyrightReportFormData(), COPYRIGHT_EMAIL_MAX_LENGTH (+15 more)

### Community 42 - "categories-content.tsx"
Cohesion: 0.22
Nodes (8): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS

### Community 43 - "filiere-detail-content.tsx"
Cohesion: 0.10
Nodes (23): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps (+15 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (34): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+26 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.21
Nodes (15): AuthLink(), FloatingInput, LoadingDots(), PasswordInput, PasswordInputProps, emailSchema, ForgotPasswordFormValues, forgotPasswordSchema (+7 more)

### Community 49 - "charter-content.tsx"
Cohesion: 0.33
Nodes (4): CharterContent(), COMMITMENTS, SANCTIONS, metadata

### Community 51 - "academic-navigation.ts"
Cohesion: 0.17
Nodes (17): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+9 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (27): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+19 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.14
Nodes (25): ContributeSection(), UploadStep(), handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+17 more)

### Community 60 - "next"
Cohesion: 0.08
Nodes (18): metadata, metadata, metadata, metadata, metadata, AdminPageGuard(), ProfileContent(), PROFILE_STAT_SKELETON_KEYS (+10 more)

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.13
Nodes (34): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+26 more)

### Community 62 - "container.tsx"
Cohesion: 0.09
Nodes (22): AdminDocumentsSkeleton(), SKELETON_KEYS, FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), EmptyResults() (+14 more)

### Community 63 - "@tanstack/react-query"
Cohesion: 0.13
Nodes (21): useAdminDocumentBulkDelete(), ReactionVariables, useDocumentReaction(), BulkAction, SEARCH_SUGGESTION_LIMIT, SEARCH_SUGGESTION_MIN_LENGTH, useSearchSuggestions(), UpdateDocumentVariables (+13 more)

### Community 64 - "api/admin.ts"
Cohesion: 0.18
Nodes (17): AdminSearchResults(), useAdminDocuments(), useAdminUsers(), UpdateAdminUserVariables, getAdminStats(), getAdminUser(), listAdminDocuments(), listAdminUsers() (+9 more)

### Community 65 - "academic-labels.ts"
Cohesion: 0.09
Nodes (23): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS (+15 more)

### Community 66 - "document-detail.ts"
Cohesion: 0.17
Nodes (17): DocumentActionBar(), DocumentPreview(), DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), BreadcrumbItem (+9 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.16
Nodes (15): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues (+7 more)

### Community 68 - "auth-modal.tsx"
Cohesion: 0.18
Nodes (4): AuthModal(), ForgotPasswordScreen(), useAppShellInert(), useForgotPassword()

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 70 - "skeleton.tsx"
Cohesion: 0.12
Nodes (10): metadata, SKELETON_KEYS, AdminDashboardSkeleton(), AdminSearchContent(), AdminSearchSkeleton(), metadata, AdminShellSkeleton(), PageThumbnail() (+2 more)

### Community 71 - "api.ts"
Cohesion: 0.12
Nodes (18): AdminAcademicCounts, AdminFaculteTree, AdminUeNode, ApiResponse, ChangePasswordPayload, DocumentCreatePayload, DocumentReactionPayload, PaginatedResponse (+10 more)

### Community 72 - "ue-documents-content.tsx"
Cohesion: 0.20
Nodes (10): UeDocumentsContent(), UeDocumentsSkeleton(), UeDocumentsEmpty(), UeFilters(), MatierePageProps, metadata, useAcademicTree(), getUeDescription() (+2 more)

### Community 73 - "action-menu.tsx"
Cohesion: 0.21
Nodes (7): ActionMenu(), ActionMenuProps, DesktopItem(), ItemIcon(), itemStyles(), MobileItem(), useMediaQuery()

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.13
Nodes (14): EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, useUpdateProfile(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection (+6 more)

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.11
Nodes (17): AdminDocumentEditPageProps, metadata, DocumentEditContext, EditDocumentContent(), EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps (+9 more)

### Community 76 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 77 - "search-bar.tsx"
Cohesion: 0.16
Nodes (9): AdminHeader(), AdminHeaderSearch(), AdminNotifications(), AdminShell(), instant, HeaderSearch(), PRESERVED_KEYS, SearchBar() (+1 more)

### Community 78 - "avatar-upload.tsx"
Cohesion: 0.29
Nodes (8): AvatarUpload(), handleFileChange(), AVATAR_ACCEPT, AVATAR_ACCEPTED_TYPES, AVATAR_MAX_SIZE_BYTES, AVATAR_MAX_SIZE_MB, AVATAR_TYPE_OPTIONS, validateAvatarFile()

### Community 79 - "new-document-form.tsx"
Cohesion: 0.21
Nodes (6): ClassificationStep(), ConfirmCancelDialog(), NewDocumentFlow(), NewDocumentForm(), metadata, NewDocumentFlowController

### Community 80 - "api/reports.ts"
Cohesion: 0.24
Nodes (11): ModerationDashboard(), ModerationDecisionInput, useModerationDecision(), useOpenReportsCount(), useReports(), applyModerationAction(), getReport(), listReports() (+3 more)

### Community 81 - "admin-documents-content.tsx"
Cohesion: 0.22
Nodes (9): AdminDocumentsToolbar(), getPageItems(), PageItem, SearchPagination(), SearchResultsHeader(), SelectionCheckbox(), ViewButton(), ViewToggle() (+1 more)

### Community 82 - "admin-two-factor-setup.tsx"
Cohesion: 0.13
Nodes (6): AdminTwoFactorSetup(), OtpCodeInput(), SetupStep, useAdminTwoFactorStatus(), AdminTwoFactorSetup, AdminTwoFactorVerifyResponse

### Community 83 - "lib/reports.ts"
Cohesion: 0.14
Nodes (21): ReportStatus(), STATUS_TONES, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MAX_LENGTH, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema (+13 more)

### Community 84 - "register-screen.tsx"
Cohesion: 0.17
Nodes (12): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), Step, STEP_CONTENT, STEPS (+4 more)

### Community 85 - "search-filters.tsx"
Cohesion: 0.14
Nodes (19): AdminTreeToolbar(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), SearchFiltersProps, SheetOptions, TypeFilterRow() (+11 more)

### Community 86 - "image-preview.tsx"
Cohesion: 0.19
Nodes (8): DocumentDownloadButton(), DownloadVariant, PreviewFallback(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, ImagePreview(), ImageStatus, toDownloadFileName()

### Community 87 - "api/auth.ts"
Cohesion: 0.11
Nodes (19): SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), useRegister(), useUploadAvatar(), changePassword(), deleteMyAccount(), forgotPassword() (+11 more)

### Community 88 - "admin-audit-content.tsx"
Cohesion: 0.06
Nodes (57): AdminDashboard(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, AdminAuditContent() (+49 more)

### Community 89 - "use-download-document.ts"
Cohesion: 0.43
Nodes (6): DownloadButton(), DownloadVariables, saveFile(), useDownloadAction(), download(), useDownloadDocument()

### Community 90 - "use-profile-documents.ts"
Cohesion: 0.16
Nodes (16): BADGE_ICONS, ProfileBadges(), ProfileDetails(), useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments() (+8 more)

### Community 91 - "admin-users-content.tsx"
Cohesion: 0.07
Nodes (49): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), PendingAction, UserAccountBadges(), AdminUsersFilters(), AdminUsersSkeleton() (+41 more)

### Community 92 - "useAdminSettings"
Cohesion: 0.27
Nodes (5): Footer(), FooterLinks(), Header(), PlatformAvailability(), useAdminSettings()

### Community 93 - "document-detail-page.tsx"
Cohesion: 0.20
Nodes (10): AdminDocumentMenu(), DocumentDetailPage(), SimilarDocuments(), useDeleteDocument(), useDocument(), copyWithTextarea(), useShareDocument(), share() (+2 more)

### Community 94 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 95 - "document-report-dialog.tsx"
Cohesion: 0.19
Nodes (10): COPYRIGHT_MOTIF, DocumentReportDialog(), BottomSheet(), BottomSheetBreakpoint, BottomSheetProps, BottomSheetSize, BREAKPOINTS, useDialog() (+2 more)

### Community 96 - "TypeDocument"
Cohesion: 0.23
Nodes (9): AdminDocumentsContent(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS (+1 more)

### Community 97 - "report-detail-content.tsx"
Cohesion: 0.29
Nodes (10): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail(), ReportDetailError(), useModerationForm(), useReport(), ModerationContext, moderationDashboardHref() (+2 more)

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "moderation-content.tsx"
Cohesion: 0.14
Nodes (11): metadata, ModerationContent(), ModerationFilters(), ModerationFiltersProps, ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, FILTER_KEYS (+3 more)

### Community 100 - "document-labels.ts"
Cohesion: 0.24
Nodes (8): AdminUserRecentDocuments(), DetailsStep(), STATUS_STYLES, STATUT_DOCUMENT_LABELS, TRI_DOCUMENT_LABELS, TYPE_DOCUMENT_LABELS, TYPE_DOCUMENT_OPTIONS, StatutDocument

### Community 101 - "auth-select.tsx"
Cohesion: 0.27
Nodes (9): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), AuthSelectOption, AuthSelectProps (+1 more)

### Community 102 - "button.tsx"
Cohesion: 0.13
Nodes (18): AdminAccess(), RegisterSuccess(), ModerationAccess(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileLocked(), ButtonLink() (+10 more)

### Community 103 - "profile-document-grid.tsx"
Cohesion: 0.12
Nodes (14): SuccessStep(), DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, ProfileTabs(), PublicProfileDocuments(), useProfileDocumentBulkAction() (+6 more)

### Community 104 - "react"
Cohesion: 0.38
Nodes (3): Modal(), getMotionDuration(), react

### Community 105 - "src/index.ts"
Cohesion: 0.26
Nodes (10): PublicProfileContent(), PublicProfileView(), usePublicProfileSummary(), usePublicUserProfile(), usePublicUserDocuments(), getPublicUserProfile(), listPublicUserDocuments(), buildPublicProfileBadges() (+2 more)

### Community 106 - "login-screen.tsx"
Cohesion: 0.29
Nodes (5): LoginForm(), LoginScreen(), useLogin(), useNextPath(), getSafeNextPath()

### Community 107 - "ue-type-chips.tsx"
Cohesion: 0.36
Nodes (6): MobileFilterRow(), TypeChip(), UeTypeChips(), Carousel(), ScrollArrowButton(), useHorizontalScroll()

### Community 108 - "use-favorite-document.ts"
Cohesion: 0.33
Nodes (8): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite(), DocumentListItem

### Community 109 - "favorites-content.tsx"
Cohesion: 0.29
Nodes (3): FavoritesContent(), FavoritesList(), metadata

### Community 110 - "moderation.ts"
Cohesion: 0.39
Nodes (6): MODERATION_PAGE_SIZE, moderationReportHref(), ModerationSearchState, parseModerationSearchState(), readMotifSignalement(), readStatutSignalement()

### Community 111 - "document-detail-skeleton.tsx"
Cohesion: 0.33
Nodes (3): DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps

### Community 112 - "formatDate"
Cohesion: 0.40
Nodes (6): ModerationReportCard(), ReportDetailView(), SearchListContent(), UploadedDocumentCard(), formatDate(), formatRelativeTime()

### Community 113 - "document-card-action.tsx"
Cohesion: 0.40
Nodes (3): DocumentCardAction(), DocumentOwnerMenu(), isDocumentOwner()

### Community 115 - "filiere-filters.tsx"
Cohesion: 0.70
Nodes (4): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre()

## Knowledge Gaps
- **537 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+532 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 732 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `use-documents-search.ts`, `web/package.json`, `lucide-react`, `DocumentDetail`, `problem-report-form.tsx`, `useSession`, `pdf-viewer.tsx`, `cn`, `admin-tree-content.tsx`, `copyright-report-flow.tsx`, `categories-content.tsx`, `filiere-detail-content.tsx`, `forgot-password-screen.tsx`, `academic-navigation.ts`, `lib/document-upload.ts`, `next`, `admin-academic-tree.ts`, `container.tsx`, `@tanstack/react-query`, `use-new-document-flow.ts`, `auth-modal.tsx`, `skeleton.tsx`, `ue-documents-content.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `search-bar.tsx`, `avatar-upload.tsx`, `new-document-form.tsx`, `admin-documents-content.tsx`, `admin-two-factor-setup.tsx`, `register-screen.tsx`, `search-filters.tsx`, `image-preview.tsx`, `api/auth.ts`, `admin-audit-content.tsx`, `use-profile-documents.ts`, `admin-users-content.tsx`, `useAdminSettings`, `document-detail-page.tsx`, `admin/moderation/[id]/page.tsx`, `document-report-dialog.tsx`, `TypeDocument`, `app/layout.tsx`, `moderation-content.tsx`, `document-labels.ts`, `auth-select.tsx`, `button.tsx`, `profile-document-grid.tsx`, `src/index.ts`, `login-screen.tsx`, `ue-type-chips.tsx`, `document-detail-skeleton.tsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `lucide-react`, `DocumentDetail`, `problem-report-form.tsx`, `useSession`, `pdf-viewer.tsx`, `admin-tree-content.tsx`, `copyright-report-flow.tsx`, `categories-content.tsx`, `filiere-detail-content.tsx`, `forgot-password-screen.tsx`, `AdminSettingsContent`, `lib/document-upload.ts`, `admin-academic-tree.ts`, `container.tsx`, `document-detail.ts`, `auth-modal.tsx`, `skeleton.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `OnboardingFlow`, `search-bar.tsx`, `admin-documents-content.tsx`, `lib/reports.ts`, `register-screen.tsx`, `search-filters.tsx`, `image-preview.tsx`, `admin-audit-content.tsx`, `use-download-document.ts`, `admin-users-content.tsx`, `document-report-dialog.tsx`, `document-labels.ts`, `auth-select.tsx`, `button.tsx`, `profile-document-grid.tsx`, `react`, `ue-type-chips.tsx`, `formatDate`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Why does `ApiError` connect `ApiError` to `mocks/copyright.ts`, `report-detail-content.tsx`, `handlers.ts`, `use-new-document-flow.ts`, `mocks/admin-academic.ts`, `mocks/two-factor.ts`, `src/index.ts`, `edit-document-content.tsx`, `forgot-password-screen.tsx`, `mocks/users.ts`, `register-screen.tsx`, `apiFetch`, `api/auth.ts`, `problem-report-form.tsx`, `mocks/admin.ts`, `admin-users-content.tsx`, `document-detail-page.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _537 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `handlers.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14942528735632185 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09246088193456614 - nodes in this community are weakly interconnected._
- **Should `biome.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._