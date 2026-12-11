# Graph Report - uldocs  (2026-12-11)

## Corpus Check
- 435 files · ~139,039 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2153 nodes · 6596 edges · 104 communities (92 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `15578a6d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- copyright-report-page-content.tsx
- mocks/admin-academic.ts
- format.ts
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
- src/index.ts
- document-detail-page.tsx
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- mocks/two-factor.ts
- problem-report-form.tsx
- devDependencies
- routes/documents.ts
- react
- pdf-viewer.tsx
- uldocs
- api.ts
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
- useAcademicTree
- category-detail-content.tsx
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- contribute-link.tsx
- admin-settings-content.tsx
- filiere-detail-content.tsx
- mocks/admin.ts
- lib/document-upload.ts
- admin-page-guard.tsx
- admin-academic-tree.ts
- container.tsx
- mocks/academic.ts
- api/admin.ts
- document-report-dialog.tsx
- admin-evolution-chart.tsx
- use-new-document-flow.ts
- api/auth.ts
- useNewDocumentFlow
- api/documents.ts
- academic-content.test.ts
- ue-documents-content.tsx
- lucide-react
- edit-profile-content.tsx
- edit-document-content.tsx
- use-favorite-document.ts
- apiFetch
- mocks/users.ts
- useSession
- api/reports.ts
- AuthSelect
- next
- report-detail-content.tsx
- new-document-form.tsx
- Button
- use-document-reaction.ts
- @tanstack/react-query
- admin-audit-content.tsx
- use-download-document.ts
- lib/profile.ts
- user.ts
- use-admin-settings.ts
- use-share-document.ts
- admin-user-detail-content.tsx
- academic-labels.ts
- use-admin-documents-search.ts
- server.ts
- app/layout.tsx
- moderation-content.tsx
- routes.ts
- profile-document-grid.tsx
- public-profile-content.tsx
- skeleton.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 164 edges
2. `react` - 125 edges
3. `lucide-react` - 98 edges
4. `mockRequest()` - 79 edges
5. `routes` - 77 edges
6. `apiFetch()` - 62 edges
7. `ApiError` - 61 edges
8. `next` - 55 edges
9. `useSession()` - 52 edges
10. `Button()` - 45 edges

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

## Communities (104 total, 3 thin omitted)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "format.ts"
Cohesion: 0.23
Nodes (10): AdminDashboard(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, AdminUserDetailStatistics(), useAdminStats(), formatNumber() (+2 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.11
Nodes (27): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+19 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.10
Nodes (29): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), PendingAction, UserAccountBadges(), AdminUsersFilters(), AdminUserDetailContent() (+21 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "mocks/reports.ts"
Cohesion: 0.12
Nodes (31): getMockDocument(), MOCK_DOCUMENTS, resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at() (+23 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (27): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+19 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.20
Nodes (21): DocumentsContent(), DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch() (+13 more)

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

### Community 14 - "src/index.ts"
Cohesion: 0.11
Nodes (23): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ModerationReportCard(), ReportDetailView(), CardVariant, DocumentCardProps, DownloadsMeta() (+15 more)

### Community 15 - "document-detail-page.tsx"
Cohesion: 0.07
Nodes (35): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentPreview(), PdfViewer (+27 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.09
Nodes (49): request(), ApiError, getUeContext(), listMockAudit(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), updateMockAdminUser() (+41 more)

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

### Community 23 - "mocks/two-factor.ts"
Cohesion: 0.11
Nodes (21): AdminTwoFactorSetup(), TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus(), cancelAdminTwoFactorSetup(), createAdminTwoFactorSetup(), getAdminTwoFactorStatus(), verifyAdminTwoFactorSetup() (+13 more)

### Community 24 - "problem-report-form.tsx"
Cohesion: 0.11
Nodes (23): ProblemReportForm(), ProblemReportFormProps, formControlClass, useSubmitCopyrightReport(), useSubmitProblemReport(), submitCopyrightReport(), submitProblemReport(), getMockProblemReports() (+15 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "react"
Cohesion: 0.17
Nodes (18): AdminAccountMenu(), AdminMobileMenu(), AdminSidebar(), AuthDialogProps, MobileMenu(), ProblemReportDialog(), AuthSelectOption, AuthSelectProps (+10 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.09
Nodes (20): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PageStepper(), commit(), PdfToolbar(), PAGE_WIDTH_CLASS (+12 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "api.ts"
Cohesion: 0.12
Nodes (28): AdminAcademicCounts, AdminFaculteTree, DocumentCreatePayload, DocumentReactionPayload, SignalementDocumentSummary, Document, Enseignant, Faculte (+20 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "cn"
Cohesion: 0.16
Nodes (14): AdminFloatingControls(), DetailsStep(), SuccessStep(), TypeFilterRow(), AcademicPageHeaderSkeleton(), Breadcrumb(), BreadcrumbItem, DocumentCard() (+6 more)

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
Cohesion: 0.11
Nodes (23): CopyrightReportFlow(), handleProofChange(), CopyrightReportFlowProps, buildCopyrightReportFormData(), COPYRIGHT_EMAIL_MAX_LENGTH, COPYRIGHT_MESSAGE_MAX_LENGTH, COPYRIGHT_MESSAGE_MIN_LENGTH, COPYRIGHT_NAME_MAX_LENGTH (+15 more)

### Community 42 - "useAcademicTree"
Cohesion: 0.17
Nodes (11): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+3 more)

### Community 43 - "category-detail-content.tsx"
Cohesion: 0.20
Nodes (9): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, AcademicLinkCard(), AcademicLinkCardSkeleton(), AcademicPageHeader() (+1 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (34): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+26 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.06
Nodes (39): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthLink(), AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen() (+31 more)

### Community 49 - "contribute-link.tsx"
Cohesion: 0.17
Nodes (10): CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+2 more)

### Community 50 - "admin-settings-content.tsx"
Cohesion: 0.11
Nodes (12): ConfigurationSection(), Section, SECTIONS, OtpCodeInput(), SetupStep, MobileBackButton(), MobileBackButtonProps, FloatingInputProps (+4 more)

### Community 51 - "filiere-detail-content.tsx"
Cohesion: 0.12
Nodes (24): SearchFilters(), FiliereDetailContent(), FiliereDetailSkeleton(), SKELETON_KEYS, FiliereFilters(), FilierePageProps, metadata, useFiliereFilters() (+16 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (29): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+21 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.14
Nodes (25): UploadStep(), handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, fileSizeInKiloOctets() (+17 more)

### Community 60 - "admin-page-guard.tsx"
Cohesion: 0.09
Nodes (12): metadata, SKELETON_KEYS, metadata, metadata, metadata, AdminSearchContent(), AdminSearchSkeleton(), metadata (+4 more)

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.13
Nodes (34): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+26 more)

### Community 62 - "container.tsx"
Cohesion: 0.18
Nodes (13): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), CategorySection(), DocumentSection(), DocumentSectionProps (+5 more)

### Community 63 - "mocks/academic.ts"
Cohesion: 0.12
Nodes (18): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+10 more)

### Community 64 - "api/admin.ts"
Cohesion: 0.27
Nodes (9): getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), apiFetchPaginated(), endpoints, ApiResponse (+1 more)

### Community 65 - "document-report-dialog.tsx"
Cohesion: 0.19
Nodes (10): COPYRIGHT_MOTIF, DocumentReportDialog(), BottomSheet(), BottomSheetBreakpoint, BottomSheetProps, BottomSheetSize, BREAKPOINTS, useDialog() (+2 more)

### Community 66 - "admin-evolution-chart.tsx"
Cohesion: 0.19
Nodes (19): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+11 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.17
Nodes (14): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues (+6 more)

### Community 68 - "api/auth.ts"
Cohesion: 0.15
Nodes (13): SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), useLogin(), useRegister(), changePassword(), deleteMyAccount(), getMe() (+5 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.13
Nodes (10): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+2 more)

### Community 70 - "api/documents.ts"
Cohesion: 0.22
Nodes (12): useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), useReportDocument(), UpdateDocumentVariables, listFavoriteDocuments() (+4 more)

### Community 71 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 72 - "ue-documents-content.tsx"
Cohesion: 0.12
Nodes (16): EmptyResults(), SUGGESTIONS, UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, AcademicNotFound() (+8 more)

### Community 73 - "lucide-react"
Cohesion: 0.09
Nodes (19): AdminDocumentMenu(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), ConfirmDialog(), ConfirmDialogProps, TONE_STYLES, DocumentOwnerMenuProps (+11 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.13
Nodes (15): EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, useUpdateProfile(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection (+7 more)

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.10
Nodes (18): AdminDocumentEditPageProps, metadata, DocumentEditContext, EditDocumentContent(), EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps (+10 more)

### Community 76 - "use-favorite-document.ts"
Cohesion: 0.39
Nodes (7): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite()

### Community 77 - "apiFetch"
Cohesion: 0.16
Nodes (29): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+21 more)

### Community 78 - "mocks/users.ts"
Cohesion: 0.11
Nodes (19): analyses, anglais, clearStoredSessionUserId(), droitPrive, economie, genieLogiciel, getMockSessionUser(), getSessionStorage() (+11 more)

### Community 79 - "useSession"
Cohesion: 0.12
Nodes (11): AdminHeader(), AdminShell(), instant, NewDocumentFlow(), metadata, FavoritesContent(), FavoritesList(), metadata (+3 more)

### Community 80 - "api/reports.ts"
Cohesion: 0.43
Nodes (6): ModerationDecisionInput, useModerationDecision(), applyModerationAction(), rejectReport(), ModerationActionPayload, RejectReportPayload

### Community 81 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 82 - "next"
Cohesion: 0.14
Nodes (12): metadata, PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), ProfileTabContent(), PublicProfileRoute(), metadata, PublicProfilePageProps, metadata (+4 more)

### Community 83 - "report-detail-content.tsx"
Cohesion: 0.06
Nodes (46): AdminModerationReportPageProps, metadata, ModerationAccess(), ModerationFilters(), ModerationFiltersProps, ReportStatus(), STATUS_TONES, ModerationDecisionForm() (+38 more)

### Community 84 - "new-document-form.tsx"
Cohesion: 0.33
Nodes (5): ClassificationStep(), ConfirmCancelDialog(), NewDocumentForm(), academicYearOptions(), currentAcademicYear()

### Community 85 - "Button"
Cohesion: 0.11
Nodes (25): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), MobileFilterRow(), SearchFiltersProps, SheetOptions, TypeChip() (+17 more)

### Community 86 - "use-document-reaction.ts"
Cohesion: 0.60
Nodes (4): ReactionVariables, useDocumentReaction(), setDocumentReaction(), applyReaction()

### Community 87 - "@tanstack/react-query"
Cohesion: 0.14
Nodes (19): DocumentDetailPage(), useAdminDocumentBulkDelete(), useDeleteDocument(), useDocument(), BulkAction, SEARCH_SUGGESTION_LIMIT, SEARCH_SUGGESTION_MIN_LENGTH, useSearchSuggestions() (+11 more)

### Community 88 - "admin-audit-content.tsx"
Cohesion: 0.14
Nodes (22): AdminRecentActivity(), AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, AdminUserModerationHistory(), useAdminAuditSearch() (+14 more)

### Community 89 - "use-download-document.ts"
Cohesion: 0.60
Nodes (4): DownloadVariables, saveFile(), useDownloadDocument(), downloadDocument()

### Community 90 - "lib/profile.ts"
Cohesion: 0.19
Nodes (14): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileTabs(), TabLink(), useProfileSummary(), PROFILE_BADGES, PROFILE_MOCK (+6 more)

### Community 91 - "user.ts"
Cohesion: 0.17
Nodes (17): AdminSearchResults(), AdminUserPrivateInformation(), UserAvatar(), useAdminDocuments(), useAdminUsers(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), getInitial() (+9 more)

### Community 92 - "use-admin-settings.ts"
Cohesion: 0.11
Nodes (14): AdminSettingsContent(), metadata, Footer(), FooterLinks(), Header(), PlatformAvailability(), ADMIN_SETTINGS_QUERY_KEY, useAdminSettings() (+6 more)

### Community 93 - "use-share-document.ts"
Cohesion: 0.67
Nodes (3): copyWithTextarea(), useShareDocument(), share()

### Community 94 - "admin-user-detail-content.tsx"
Cohesion: 0.16
Nodes (12): actionColor(), AdminUserActionIconButton(), AdminUserActionTextButton(), AdminUserPublicProfileIconLink(), AdminUserDesktopActionBar(), AdminUserDetailIdentity(), AdminUserDetailSkeleton(), AdminUserMobileActionRail() (+4 more)

### Community 95 - "academic-labels.ts"
Cohesion: 0.09
Nodes (23): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+15 more)

### Community 96 - "use-admin-documents-search.ts"
Cohesion: 0.23
Nodes (9): AdminDocumentsContent(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS (+1 more)

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "moderation-content.tsx"
Cohesion: 0.17
Nodes (10): metadata, ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useOpenReportsCount(), useReports() (+2 more)

### Community 102 - "routes.ts"
Cohesion: 0.10
Nodes (22): AdminHeaderSearch(), AdminNotifications(), AuthMobileTopBar(), RegisterSuccess(), SKELETON_KEYS, ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser (+14 more)

### Community 103 - "profile-document-grid.tsx"
Cohesion: 0.15
Nodes (9): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), useProfileDocumentBulkAction(), filterProfileDocuments(), normalizeProfileSearch() (+1 more)

### Community 105 - "public-profile-content.tsx"
Cohesion: 0.23
Nodes (11): ProfileStats(), ProfileStatsProps, PublicProfileContent(), PublicProfileView(), usePublicProfileSummary(), usePublicUserProfile(), usePublicUserDocuments(), getPublicUserProfile() (+3 more)

### Community 106 - "skeleton.tsx"
Cohesion: 0.14
Nodes (8): AdminDashboardSkeleton(), AdminUsersSkeleton(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps, metadata, DocumentCardSkeleton(), Skeleton()

## Knowledge Gaps
- **533 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+528 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 726 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `copyright-report-page-content.tsx`, `format.ts`, `admin-users-content.tsx`, `use-documents-search.ts`, `web/package.json`, `src/index.ts`, `document-detail-page.tsx`, `problem-report-form.tsx`, `pdf-viewer.tsx`, `cn`, `admin-tree-content.tsx`, `copyright-report-flow.tsx`, `useAcademicTree`, `category-detail-content.tsx`, `register-screen.tsx`, `contribute-link.tsx`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `lib/document-upload.ts`, `admin-page-guard.tsx`, `admin-academic-tree.ts`, `container.tsx`, `document-report-dialog.tsx`, `admin-evolution-chart.tsx`, `use-new-document-flow.ts`, `api/auth.ts`, `api/documents.ts`, `ue-documents-content.tsx`, `lucide-react`, `edit-document-content.tsx`, `useSession`, `next`, `report-detail-content.tsx`, `Button`, `@tanstack/react-query`, `admin-audit-content.tsx`, `use-admin-settings.ts`, `use-share-document.ts`, `admin-user-detail-content.tsx`, `use-admin-documents-search.ts`, `app/layout.tsx`, `moderation-content.tsx`, `routes.ts`, `profile-document-grid.tsx`, `public-profile-content.tsx`, `skeleton.tsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `format.ts`, `admin-users-content.tsx`, `src/index.ts`, `document-detail-page.tsx`, `problem-report-form.tsx`, `react`, `pdf-viewer.tsx`, `admin-tree-content.tsx`, `copyright-report-flow.tsx`, `useAcademicTree`, `category-detail-content.tsx`, `register-screen.tsx`, `admin-settings-content.tsx`, `lib/document-upload.ts`, `admin-academic-tree.ts`, `container.tsx`, `document-report-dialog.tsx`, `admin-evolution-chart.tsx`, `ue-documents-content.tsx`, `lucide-react`, `edit-document-content.tsx`, `useSession`, `AuthSelect`, `report-detail-content.tsx`, `Button`, `lib/profile.ts`, `user.ts`, `use-admin-settings.ts`, `routes.ts`, `skeleton.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `use-documents-search.ts`, `web/package.json`, `document-detail-page.tsx`, `react`, `cn`, `useAcademicTree`, `category-detail-content.tsx`, `register-screen.tsx`, `contribute-link.tsx`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `admin-page-guard.tsx`, `admin-academic-tree.ts`, `ue-documents-content.tsx`, `lucide-react`, `edit-profile-content.tsx`, `edit-document-content.tsx`, `useSession`, `report-detail-content.tsx`, `admin-audit-content.tsx`, `lib/profile.ts`, `use-admin-settings.ts`, `admin-user-detail-content.tsx`, `app/layout.tsx`, `moderation-content.tsx`, `routes.ts`, `profile-document-grid.tsx`, `skeleton.tsx`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _533 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10967741935483871 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10317460317460317 - nodes in this community are weakly interconnected._
- **Should `biome.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._