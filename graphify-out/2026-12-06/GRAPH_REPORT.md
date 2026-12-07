# Graph Report - uldocs  (2026-12-06)

## Corpus Check
- 422 files · ~136,250 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2109 nodes · 6379 edges · 102 communities (91 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `59b5d84e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-tree-content.tsx
- mocks/admin-academic.ts
- report-detail-content.tsx
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- react
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- button.tsx
- lucide-react
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- admin-two-factor-setup.tsx
- categories-content.tsx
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
- admin-academic-tree.ts
- admin-settings-content.tsx
- filiere-detail-content.tsx
- mocks/admin.ts
- lib/document-upload.ts
- TypeDocument
- admin-dashboard.tsx
- container.tsx
- admin-audit-content.tsx
- use-filiere-filters.ts
- lib/profile.ts
- format.ts
- use-new-document-flow.ts
- AuthSelect
- useNewDocumentFlow
- document-card.tsx
- favorites-content.tsx
- next
- action-menu.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- entity-dialog.tsx
- api.ts
- mocks/users.ts
- admin/profil/page.tsx
- contribute-link.tsx
- admin-documents-content.tsx
- @tanstack/react-query
- useSession
- ue-documents-content.tsx
- cn
- api/auth.ts
- admin-evolution-chart.tsx
- api/admin.ts
- admin-page-guard.tsx
- public-profile-content.tsx
- use-profile-documents.ts
- PdfViewer
- upload-step.tsx
- src/index.ts
- search-filters.tsx
- skeleton.tsx
- document-upload-schema.ts
- app/layout.tsx
- academic-content.test.ts
- server.ts
- api/documents.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 160 edges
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
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts
- `MobileFilterRow()` --calls--> `useHorizontalScroll()`  [EXTRACTED]
  apps/web/app/(main)/documents/components/search-filters.tsx → apps/web/hooks/use-horizontal-scroll.ts

## Import Cycles
- None detected.

## Communities (102 total, 2 thin omitted)

### Community 0 - "admin-tree-content.tsx"
Cohesion: 0.12
Nodes (24): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+16 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "report-detail-content.tsx"
Cohesion: 0.05
Nodes (54): AdminModerationReportPageProps, metadata, metadata, ModerationContent(), ModerationDashboard(), ModerationFilters(), ModerationFiltersProps, ModerationReportCard() (+46 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (31): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+23 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.07
Nodes (46): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+38 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "react"
Cohesion: 0.14
Nodes (18): AdminAccountMenu(), AuthDialogProps, Step, STEP_CONTENT, STEPS, DocumentReportDialog(), AuthSelectOption, AuthSelectProps (+10 more)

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

### Community 14 - "button.tsx"
Cohesion: 0.11
Nodes (21): AdminFloatingControls(), SUGGESTIONS, ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), ConfirmDialog(), ConfirmDialogProps (+13 more)

### Community 15 - "lucide-react"
Cohesion: 0.15
Nodes (13): DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentShareButton(), ShareVariant, DocumentOwnerMenu(), DocumentOwnerMenuProps, DownloadButton() (+5 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.12
Nodes (42): request(), ApiError, getUeContext(), listMockAudit(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), updateMockAdminUser() (+34 more)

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

### Community 24 - "categories-content.tsx"
Cohesion: 0.18
Nodes (10): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+2 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.12
Nodes (32): resetMockAdminState(), getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), ensureActionable() (+24 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.11
Nodes (13): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PdfToolbar(), PAGE_WIDTH_CLASS, pageElementId(), PdfPage() (+5 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "problem-report-form.tsx"
Cohesion: 0.13
Nodes (20): ProblemReportForm(), ProblemReportFormProps, useSubmitProblemReport(), submitProblemReport(), getMockProblemReports(), problemReports, resetMockProblemReports(), submitMockProblemReport() (+12 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.12
Nodes (18): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+10 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-detail-page.tsx"
Cohesion: 0.22
Nodes (12): DocumentDetailPage(), DocumentMobileBar(), DocumentOptionsSheet(), EditDocumentContent(), useDeleteDocument(), useDocument(), copyWithTextarea(), useShareDocument() (+4 more)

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
Nodes (35): CopyrightReportPageContent(), CopyrightReportDialog(), CopyrightReportFlow(), handleProofChange(), CopyrightReportFlowProps, CopyrightReportStep, formControlClass, useSubmitCopyrightReport() (+27 more)

### Community 42 - "document-detail.ts"
Cohesion: 0.18
Nodes (18): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), useDocumentReaction(), applyReaction(), BreadcrumbItem (+10 more)

### Community 43 - "routes.ts"
Cohesion: 0.11
Nodes (17): AdminHeaderSearch(), AdminNotifications(), AuthMobileTopBar(), Footer(), FooterLinks(), Header(), HeaderSearch(), PRESERVED_KEYS (+9 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.06
Nodes (35): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthLink(), AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen() (+27 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (31): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+23 more)

### Community 50 - "admin-settings-content.tsx"
Cohesion: 0.13
Nodes (9): AdminSettingsContent(), ConfigurationSection(), Section, SECTIONS, metadata, MobileBackButton(), MobileBackButtonProps, Toggle() (+1 more)

### Community 51 - "filiere-detail-content.tsx"
Cohesion: 0.09
Nodes (25): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailContent(), FiliereDetailSkeleton(), SKELETON_KEYS (+17 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (26): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+18 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.15
Nodes (20): handleFilesAdd(), academicYearOptions(), ACCEPT_BY_FORMAT, addFilesToSelection(), currentAcademicYear(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+12 more)

### Community 60 - "TypeDocument"
Cohesion: 0.42
Nodes (8): useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS, TypeDocument

### Community 61 - "admin-dashboard.tsx"
Cohesion: 0.15
Nodes (11): AdminDashboard(), AdminDashboardSkeleton(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, AdminDocumentsContent(), metadata (+3 more)

### Community 62 - "container.tsx"
Cohesion: 0.20
Nodes (13): FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), CategorySection(), DocumentSection(), DocumentSectionProps, AccordionItem (+5 more)

### Community 63 - "admin-audit-content.tsx"
Cohesion: 0.14
Nodes (21): AdminRecentActivity(), AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, useAdminAuditSearch(), ADMIN_AUDIT_PAGE_SIZE (+13 more)

### Community 64 - "use-filiere-filters.ts"
Cohesion: 0.27
Nodes (11): SearchFilters(), FiliereFilters(), useFiliereFilters(), formatNiveau(), formatSemestre(), AcademicFiliere, listFiliereSemestres(), FiliereFiltersState (+3 more)

### Community 65 - "lib/profile.ts"
Cohesion: 0.10
Nodes (21): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileDocumentGrid(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileTabs() (+13 more)

### Community 66 - "format.ts"
Cohesion: 0.15
Nodes (14): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ReportDetailView(), ProfileStats(), ProfileStatsProps, DownloadsMeta(), RatingMeta() (+6 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (10): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+2 more)

### Community 68 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): NewDocumentForm(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed() (+3 more)

### Community 70 - "document-card.tsx"
Cohesion: 0.18
Nodes (12): DocumentCardAction(), CardVariant, DocumentCardProps, GridContent(), DocumentStatusBadge(), STATUS_STYLES, UploadedDocumentCard(), FormatBadge() (+4 more)

### Community 71 - "favorites-content.tsx"
Cohesion: 0.29
Nodes (3): FavoritesContent(), FavoritesList(), metadata

### Community 72 - "next"
Cohesion: 0.12
Nodes (16): AdminAccess(), NewDocumentFlow(), metadata, ModerationAccess(), ProfileLocked(), ButtonLink(), DownloadVariables, saveFile() (+8 more)

### Community 73 - "action-menu.tsx"
Cohesion: 0.15
Nodes (9): AdminDocumentMenu(), ActionMenu(), ActionMenuItem, ActionMenuProps, DesktopItem(), ItemIcon(), itemStyles(), MobileItem() (+1 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.14
Nodes (13): EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, useUpdateProfile(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection (+5 more)

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.14
Nodes (13): DocumentEditContext, EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps, useUpdateDocument(), getAcademicCascadeOptions(), resolveAcademicSelectionByUe() (+5 more)

### Community 76 - "entity-dialog.tsx"
Cohesion: 0.10
Nodes (26): EntityDialog(), dismiss(), Modal(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS (+18 more)

### Community 77 - "api.ts"
Cohesion: 0.11
Nodes (41): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+33 more)

### Community 78 - "mocks/users.ts"
Cohesion: 0.11
Nodes (19): analyses, anglais, clearStoredSessionUserId(), droitPrive, economie, genieLogiciel, getMockSessionUser(), getSessionStorage() (+11 more)

### Community 79 - "admin/profil/page.tsx"
Cohesion: 0.14
Nodes (11): metadata, ProfileContent(), PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), ProfileTabContent(), PublicProfileRoute(), metadata, PublicProfilePageProps (+3 more)

### Community 80 - "contribute-link.tsx"
Cohesion: 0.20
Nodes (9): CharterContent(), COMMITMENTS, SANCTIONS, metadata, ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps (+1 more)

### Community 81 - "admin-documents-content.tsx"
Cohesion: 0.13
Nodes (14): AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), SKELETON_KEYS, DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, PublicProfileDocuments() (+6 more)

### Community 82 - "@tanstack/react-query"
Cohesion: 0.17
Nodes (15): useAdminDocumentBulkDelete(), ReactionVariables, ModerationDecisionInput, useModerationDecision(), BulkAction, deleteDocument(), setDocumentReaction(), applyModerationAction() (+7 more)

### Community 83 - "useSession"
Cohesion: 0.16
Nodes (18): AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, DesktopAccountMenu(), MobileMenu(), UserAvatar() (+10 more)

### Community 84 - "ue-documents-content.tsx"
Cohesion: 0.16
Nodes (11): EmptyResults(), UeDocumentsContent(), UeDocumentsSkeleton(), UeDocumentsEmpty(), UeFilters(), MatierePageProps, metadata, DocumentResults() (+3 more)

### Community 85 - "cn"
Cohesion: 0.16
Nodes (15): DocumentActionBar(), TypeChip(), UeTypeChips(), AcademicPageHeaderSkeleton(), Breadcrumb(), BreadcrumbItem, Accordion(), Carousel() (+7 more)

### Community 86 - "api/auth.ts"
Cohesion: 0.14
Nodes (14): SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), useLogin(), useRegister(), changePassword(), deleteMyAccount(), getMe() (+6 more)

### Community 87 - "admin-evolution-chart.tsx"
Cohesion: 0.22
Nodes (17): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+9 more)

### Community 88 - "api/admin.ts"
Cohesion: 0.21
Nodes (14): useAdminAudit(), UpdateAdminUserVariables, getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser() (+6 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.09
Nodes (12): metadata, SKELETON_KEYS, AdminDocumentEditPageProps, metadata, metadata, metadata, AdminSearchContent(), AdminSearchSkeleton() (+4 more)

### Community 90 - "public-profile-content.tsx"
Cohesion: 0.28
Nodes (9): PublicProfileContent(), PublicProfileView(), usePublicProfileSummary(), usePublicUserProfile(), usePublicUserDocuments(), getPublicUserProfile(), listPublicUserDocuments(), buildPublicProfileBadges() (+1 more)

### Community 91 - "use-profile-documents.ts"
Cohesion: 0.35
Nodes (8): useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), listFavoriteDocuments(), listMyDocuments(), PROFILE_PAGE_SIZE

### Community 92 - "PdfViewer"
Cohesion: 0.24
Nodes (6): PageStepper(), commit(), PagePicker(), commit(), PdfViewer(), clampPage()

### Community 93 - "upload-step.tsx"
Cohesion: 0.43
Nodes (7): ContributeSection(), UploadStep(), fileSizeInKiloOctets(), MAX_UPLOAD_FILES, uploadAccept(), uploadFormatsLabel(), uploadSizeLabel()

### Community 94 - "src/index.ts"
Cohesion: 0.30
Nodes (7): ADMIN_SETTINGS_QUERY_KEY, useUpdateAdminSettings(), getAdminSettings(), updateAdminSettings(), endpoints, AdminSettingsUpdatePayload, Paginated

### Community 95 - "search-filters.tsx"
Cohesion: 0.13
Nodes (20): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), MobileFilterRow(), SearchFiltersProps, SheetOptions, TypeFilterRow() (+12 more)

### Community 96 - "skeleton.tsx"
Cohesion: 0.12
Nodes (10): AdminUsersSkeleton(), DocumentsContent(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentPageProps (+2 more)

### Community 97 - "document-upload-schema.ts"
Cohesion: 0.33
Nodes (4): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 103 - "api/documents.ts"
Cohesion: 0.15
Nodes (17): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), useReportDocument(), UpdateDocumentVariables, addFavorite() (+9 more)

## Knowledge Gaps
- **530 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+525 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 718 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin-tree-content.tsx`, `report-detail-content.tsx`, `admin-users-content.tsx`, `use-documents-search.ts`, `web/package.json`, `button.tsx`, `lucide-react`, `admin-two-factor-setup.tsx`, `categories-content.tsx`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `document-detail-page.tsx`, `copyright-report-flow.tsx`, `routes.ts`, `register-screen.tsx`, `admin-academic-tree.ts`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `TypeDocument`, `admin-dashboard.tsx`, `container.tsx`, `admin-audit-content.tsx`, `use-filiere-filters.ts`, `use-new-document-flow.ts`, `document-card.tsx`, `next`, `action-menu.tsx`, `edit-document-content.tsx`, `entity-dialog.tsx`, `admin/profil/page.tsx`, `contribute-link.tsx`, `admin-documents-content.tsx`, `useSession`, `ue-documents-content.tsx`, `cn`, `api/auth.ts`, `admin-evolution-chart.tsx`, `admin-page-guard.tsx`, `public-profile-content.tsx`, `use-profile-documents.ts`, `upload-step.tsx`, `search-filters.tsx`, `skeleton.tsx`, `app/layout.tsx`, `api/documents.ts`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `admin-tree-content.tsx`, `report-detail-content.tsx`, `react`, `button.tsx`, `lucide-react`, `categories-content.tsx`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `copyright-report-flow.tsx`, `document-detail.ts`, `routes.ts`, `register-screen.tsx`, `admin-academic-tree.ts`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `admin-dashboard.tsx`, `container.tsx`, `lib/profile.ts`, `AuthSelect`, `document-card.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `entity-dialog.tsx`, `admin-documents-content.tsx`, `useSession`, `admin-evolution-chart.tsx`, `PdfViewer`, `upload-step.tsx`, `search-filters.tsx`, `skeleton.tsx`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Why does `ApiError` connect `handlers.ts` to `mocks/admin-academic.ts`, `report-detail-content.tsx`, `document-detail-page.tsx`, `admin-users-content.tsx`, `use-new-document-flow.ts`, `copyright-report-flow.tsx`, `edit-document-content.tsx`, `mocks/users.ts`, `register-screen.tsx`, `admin-two-factor-setup.tsx`, `api/auth.ts`, `problem-report-form.tsx`, `mocks/admin.ts`, `public-profile-content.tsx`, `mocks/reports.ts`, `src/index.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _530 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `admin-tree-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11596638655462185 - nodes in this community are weakly interconnected._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.050888286660644384 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09841269841269841 - nodes in this community are weakly interconnected._