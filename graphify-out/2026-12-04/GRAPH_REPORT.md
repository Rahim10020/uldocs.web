# Graph Report - uldocs  (2026-12-04)

## Corpus Check
- 383 files · ~123,386 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1913 nodes · 5741 edges · 99 communities (85 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0328566a`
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
- login-screen.tsx
- lucide-react
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- documents-content.tsx
- container.tsx
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- pdf-viewer.tsx
- uldocs
- use-admin-academic-mutations.ts
- Product Brief : UL Docs
- mocks/academic.ts
- scripts
- document-card.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- contribute-link.tsx
- web/AGENTS.md
- register-screen.tsx
- confirm-dialog.tsx
- Backlog MVP — ce qu'il reste à faire
- react
- admin-tree-content.tsx
- cn
- Button
- mocks/admin.ts
- use-new-document-flow.ts
- lib/document-upload.ts
- api/documents.ts
- favorites-content.tsx
- admin-evolution-chart.tsx
- document-detail-page.tsx
- document-detail.ts
- edit-profile-content.tsx
- mocks/users.ts
- api/admin.ts
- useNewDocumentFlow
- admin-documents-content.tsx
- format.ts
- admin-documents-filters.tsx
- action-menu.tsx
- app/layout.tsx
- edit-document-content.tsx
- use-admin-academic-tree.ts
- ue-documents-content.tsx
- routes.ts
- moderation.ts
- dependencies
- api.ts
- admin-dashboard.tsx
- src/index.ts
- moderation-content.tsx
- admin-recent-activity.tsx
- user.ts
- footer.tsx
- api/reports.ts
- admin-page-guard.tsx
- use-favorite-document.ts
- profile-document-grid.tsx
- auth-select.tsx
- moderation-report-card.tsx
- document-detail-skeleton.tsx
- search-filters.tsx
- AdminDocumentsContent
- server.ts
- next

## God Nodes (most connected - your core abstractions)
1. `cn()` - 142 edges
2. `react` - 106 edges
3. `lucide-react` - 90 edges
4. `mockRequest()` - 69 edges
5. `routes` - 68 edges
6. `next` - 49 edges
7. `apiFetch()` - 48 edges
8. `ApiError` - 44 edges
9. `useSession()` - 42 edges
10. `Button()` - 37 edges

## Surprising Connections (you probably didn't know these)
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `SimilarDocumentCard()` --calls--> `formatRating()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/similar-documents.tsx → apps/web/lib/format.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts

## Import Cycles
- None detected.

## Communities (99 total, 5 thin omitted)

### Community 0 - "report-detail-content.tsx"
Cohesion: 0.13
Nodes (16): AdminModerationReportPageProps, metadata, ModerationDecisionForm(), ReportDecisionSummary(), ReportDetailContent(), ReportDetailError(), ReportDetailSkeleton(), metadata (+8 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.16
Nodes (18): useModerationForm(), MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema, MOTIF_SIGNALEMENT_OPTIONS, ReportDocumentFormOutput, ReportDocumentFormValues (+10 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (36): getUeContextByName(), resetMockAdminState(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument() (+28 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.12
Nodes (24): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+16 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "useSession"
Cohesion: 0.17
Nodes (19): AdminAccountMenu(), AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, DesktopAccountMenu(), MobileMenu() (+11 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (22): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+14 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.22
Nodes (19): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+11 more)

### Community 10 - "web/package.json"
Cohesion: 0.06
Nodes (31): devDependencies, tailwindcss, @tailwindcss/turbopack, @types/node, @types/react, @types/react-dom, typescript, vitest (+23 more)

### Community 11 - "package.json"
Cohesion: 0.12
Nodes (16): description, devDependencies, @biomejs/biome, turbo, engines, node, name, packageManager (+8 more)

### Community 12 - "Règles du projet UL Docs"
Cohesion: 0.10
Nodes (19): 📐 Architecture frontend (`apps/web`), 🤖 Astuces de workflow IA, ⚙️ Commandes, 🎯 Contexte, 🧱 Conventions de nommage, 🖱️ Curseur des éléments interactifs, 📚 Documentation de référence (À LIRE OBLIGATOIREMENT), 🧩 Décomposition des écrans & composants (+11 more)

### Community 13 - "shared/package.json"
Cohesion: 0.12
Nodes (15): devDependencies, typescript, vitest, exports, typescript, vitest, main, name (+7 more)

### Community 14 - "login-screen.tsx"
Cohesion: 0.11
Nodes (7): AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), RegisterScreen(), useAppShellInert(), useNextPath()

### Community 15 - "lucide-react"
Cohesion: 0.18
Nodes (13): DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentShareButton(), ShareVariant, DocumentOwnerMenu(), DocumentOwnerMenuProps, FavoriteButton() (+5 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.20
Nodes (24): getUeContext(), updateMockAdminUser(), createMockDocument(), updateMockDocument(), delay(), mockRequest(), parseAdminSearchParams(), parseAdminStatsPeriod() (+16 more)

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

### Community 23 - "documents-content.tsx"
Cohesion: 0.14
Nodes (13): AdminDocumentsSkeleton(), SKELETON_KEYS, DocumentsContent(), EmptyResults(), SUGGESTIONS, metadata, DocumentCard(), DocumentCardSkeleton() (+5 more)

### Community 24 - "container.tsx"
Cohesion: 0.11
Nodes (18): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, ContributeSection(), FAQ_ITEMS, FaqSection() (+10 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.17
Nodes (25): ApiError, getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), createMockReport() (+17 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.09
Nodes (17): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, PageStepper(), commit(), PdfToolbar(), PAGE_WIDTH_CLASS, pageElementId() (+9 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "use-admin-academic-mutations.ts"
Cohesion: 0.09
Nodes (47): AdminTreeContent(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre(), useCreateAdminUe() (+39 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.08
Nodes (29): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+21 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-card.tsx"
Cohesion: 0.16
Nodes (12): CardVariant, DocumentCardProps, GridContent(), DocumentStatusBadge(), STATUS_STYLES, DownloadButton(), FormatBadge(), LABELS (+4 more)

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
Cohesion: 0.40
Nodes (4): Backend (`apps/api`), Dépendances autorisées du projet, Frontend (`apps/web`), Règle stricte

### Community 39 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, cors, express, shared

### Community 40 - "contribute-link.tsx"
Cohesion: 0.17
Nodes (10): CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+2 more)

### Community 42 - "register-screen.tsx"
Cohesion: 0.12
Nodes (17): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), OnboardingFlow(), handleContinue(), handleFinish() (+9 more)

### Community 43 - "confirm-dialog.tsx"
Cohesion: 0.15
Nodes (13): INITIAL_NOTIFICATIONS, ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps, TONE_STYLES, FilterSheet(), Modal() (+5 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "react"
Cohesion: 0.18
Nodes (18): AuthLink(), FloatingInput, FloatingInputProps, LoadingDots(), PasswordInput, PasswordInputProps, emailSchema, ForgotPasswordFormValues (+10 more)

### Community 49 - "admin-tree-content.tsx"
Cohesion: 0.07
Nodes (59): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), SKELETON_KEYS, AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow() (+51 more)

### Community 50 - "cn"
Cohesion: 0.17
Nodes (15): AdminFloatingControls(), PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, Breadcrumb(), BreadcrumbItem, CategoryCard() (+7 more)

### Community 51 - "Button"
Cohesion: 0.26
Nodes (8): ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), NewDocumentForm(), SuccessStep(), Button(), NewDocumentFlowController, academicYearOptions()

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (25): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+17 more)

### Community 58 - "use-new-document-flow.ts"
Cohesion: 0.17
Nodes (15): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues (+7 more)

### Community 60 - "lib/document-upload.ts"
Cohesion: 0.15
Nodes (20): UploadStep(), handleFilesAdd(), addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, fileSizeInKiloOctets(), getDocumentFormat() (+12 more)

### Community 61 - "api/documents.ts"
Cohesion: 0.15
Nodes (21): useAdminDocumentBulkDelete(), ReactionVariables, useFavoriteDocuments(), BulkAction, useReportDocument(), UpdateDocumentVariables, deleteDocument(), getDocument() (+13 more)

### Community 63 - "admin-evolution-chart.tsx"
Cohesion: 0.20
Nodes (18): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+10 more)

### Community 64 - "document-detail-page.tsx"
Cohesion: 0.12
Nodes (20): DocumentActionBar(), DocumentDetailPage(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentReportDialog(), getFocusableElements(), handleKeyDown(), SIMILAR_SKELETON_KEYS (+12 more)

### Community 65 - "document-detail.ts"
Cohesion: 0.16
Nodes (19): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), RatingMeta(), useDocumentReaction(), applyReaction() (+11 more)

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.05
Nodes (49): BADGE_ICONS, ProfileBadges(), ProfileContent(), ProfileDetails(), ProfileSettings(), ProfileSkeleton(), ProfileTabContent(), ProfileTabs() (+41 more)

### Community 67 - "mocks/users.ts"
Cohesion: 0.10
Nodes (24): analyses, anglais, clearStoredSessionUserId(), CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser() (+16 more)

### Community 68 - "api/admin.ts"
Cohesion: 0.22
Nodes (13): UpdateAdminUserVariables, getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser(), apiFetchPaginated() (+5 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 70 - "admin-documents-content.tsx"
Cohesion: 0.19
Nodes (13): AdminDocumentMenu(), AdminDocumentsToolbar(), SelectionCheckbox(), ViewButton(), ViewToggle(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState (+5 more)

### Community 71 - "format.ts"
Cohesion: 0.17
Nodes (14): AdminSearchResults(), ReportDetailView(), ProfileStats(), ProfileStatsProps, DownloadsMeta(), SearchListContent(), UploadedDocumentCard(), useAdminDocuments() (+6 more)

### Community 72 - "admin-documents-filters.tsx"
Cohesion: 0.20
Nodes (10): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), SearchInput(), SearchInputProps, SearchSelect(), handleKeyDown() (+2 more)

### Community 73 - "action-menu.tsx"
Cohesion: 0.22
Nodes (7): ActionMenu(), ActionMenuItem, ActionMenuProps, DesktopItem(), ItemIcon(), itemStyles(), MobileItem()

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.14
Nodes (13): DocumentEditContext, EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps, useUpdateDocument(), getAcademicCascadeOptions(), resolveAcademicSelectionByUe() (+5 more)

### Community 77 - "ue-documents-content.tsx"
Cohesion: 0.06
Nodes (50): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SearchFilters(), FiliereDetailContent(), FiliereDetailSkeleton() (+42 more)

### Community 78 - "routes.ts"
Cohesion: 0.12
Nodes (20): AdminHeaderSearch(), FavoritesList(), SKELETON_KEYS, ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, HeaderSearch(), PRESERVED_KEYS (+12 more)

### Community 79 - "moderation.ts"
Cohesion: 0.23
Nodes (9): ModerationFilters(), ModerationFiltersProps, FILTER_KEYS, useReportsSearch(), ModerationSearchState, parseModerationSearchState(), readMotifSignalement(), readStatutSignalement() (+1 more)

### Community 80 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, clsx, @hookform/resolvers, lucide-react, next, react, react-dom, react-hook-form (+5 more)

### Community 81 - "api.ts"
Cohesion: 0.15
Nodes (12): AdminAcademicCounts, AdminFaculteTree, AdminFiliereNode, AdminNiveauNode, AdminSemestreNode, AdminStats, AdminUeNode, ApiResponse (+4 more)

### Community 82 - "admin-dashboard.tsx"
Cohesion: 0.29
Nodes (9): AdminDashboard(), AdminDashboardSkeleton(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, useAdminStats(), formatNumber() (+1 more)

### Community 83 - "src/index.ts"
Cohesion: 0.16
Nodes (14): EditProfileForm(), useForgotPassword(), useLogin(), useRegister(), useUpdateProfile(), forgotPassword(), getMe(), getSession() (+6 more)

### Community 84 - "moderation-content.tsx"
Cohesion: 0.18
Nodes (8): metadata, ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useReports(), MODERATION_PAGE_SIZE

### Community 85 - "admin-recent-activity.tsx"
Cohesion: 0.27
Nodes (9): AdminRecentActivity(), useAdminAudit(), AUDIT_ACTION_ICONS, AUDIT_ACTION_LABELS, AUDIT_TARGET_LABELS, getAuditTargetHref(), AuditEntry, AuditAction (+1 more)

### Community 86 - "user.ts"
Cohesion: 0.36
Nodes (8): CATEGORIE_CONTRIBUTION_OPTIONS, ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS, STATUT_UTILISATEUR_OPTIONS, STATUT_UTILISATEUR_TEXT_TONES, CATEGORIES_CONTRIBUTION, ROLES, STATUTS_UTILISATEUR

### Community 87 - "footer.tsx"
Cohesion: 0.24
Nodes (4): Footer(), Header(), FOOTER_LINKS, MOBILE_NAV_LINKS

### Community 88 - "api/reports.ts"
Cohesion: 0.20
Nodes (12): AdminNotifications(), ReportDetail(), ModerationDecisionInput, useModerationDecision(), useOpenReportsCount(), useReport(), applyModerationAction(), getReport() (+4 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.08
Nodes (14): metadata, SKELETON_KEYS, AdminDocumentEditPageProps, metadata, metadata, metadata, metadata, AdminSearchContent() (+6 more)

### Community 90 - "use-favorite-document.ts"
Cohesion: 0.39
Nodes (7): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite()

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.12
Nodes (12): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), getPageItems(), PageItem, SearchPagination() (+4 more)

### Community 92 - "auth-select.tsx"
Cohesion: 0.27
Nodes (9): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), AuthSelectOption, AuthSelectProps (+1 more)

### Community 93 - "moderation-report-card.tsx"
Cohesion: 0.28
Nodes (7): ModerationReportCard(), ReportStatus(), STATUS_TONES, moderationReportHref(), MOTIF_SIGNALEMENT_LABELS, STATUT_SIGNALEMENT_LABELS, StatutSignalement

### Community 94 - "document-detail-skeleton.tsx"
Cohesion: 0.33
Nodes (3): DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps

### Community 95 - "search-filters.tsx"
Cohesion: 0.15
Nodes (16): MobileFilterRow(), SearchFiltersProps, SheetOptions, TypeFilterRow(), UeFilters(), TypeChip(), UeTypeChips(), FilterField() (+8 more)

### Community 106 - "next"
Cohesion: 0.13
Nodes (14): AdminAccess(), NewDocumentFlow(), metadata, ModerationAccess(), ProfileLocked(), DownloadVariables, saveFile(), useDownloadDocument() (+6 more)

## Knowledge Gaps
- **484 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+479 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 648 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `report-detail-content.tsx`, `lib/reports.ts`, `admin-users-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `login-screen.tsx`, `lucide-react`, `documents-content.tsx`, `container.tsx`, `pdf-viewer.tsx`, `document-card.tsx`, `contribute-link.tsx`, `register-screen.tsx`, `confirm-dialog.tsx`, `admin-tree-content.tsx`, `cn`, `Button`, `use-new-document-flow.ts`, `lib/document-upload.ts`, `api/documents.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `edit-profile-content.tsx`, `admin-documents-content.tsx`, `admin-documents-filters.tsx`, `action-menu.tsx`, `app/layout.tsx`, `edit-document-content.tsx`, `ue-documents-content.tsx`, `routes.ts`, `moderation.ts`, `admin-dashboard.tsx`, `moderation-content.tsx`, `user.ts`, `footer.tsx`, `admin-page-guard.tsx`, `profile-document-grid.tsx`, `auth-select.tsx`, `document-detail-skeleton.tsx`, `search-filters.tsx`, `next`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `lib/reports.ts`, `useSession`, `lucide-react`, `documents-content.tsx`, `container.tsx`, `pdf-viewer.tsx`, `use-admin-academic-mutations.ts`, `document-card.tsx`, `register-screen.tsx`, `confirm-dialog.tsx`, `react`, `admin-tree-content.tsx`, `Button`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `document-detail.ts`, `edit-profile-content.tsx`, `admin-documents-content.tsx`, `format.ts`, `admin-documents-filters.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `ue-documents-content.tsx`, `routes.ts`, `admin-dashboard.tsx`, `profile-document-grid.tsx`, `auth-select.tsx`, `moderation-report-card.tsx`, `search-filters.tsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `report-detail-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `documents-content.tsx`, `container.tsx`, `contribute-link.tsx`, `register-screen.tsx`, `react`, `admin-tree-content.tsx`, `cn`, `favorites-content.tsx`, `document-detail.ts`, `edit-profile-content.tsx`, `action-menu.tsx`, `app/layout.tsx`, `ue-documents-content.tsx`, `routes.ts`, `moderation.ts`, `moderation-content.tsx`, `admin-recent-activity.tsx`, `admin-page-guard.tsx`, `profile-document-grid.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _484 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12923076923076923 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08637873754152824 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11827956989247312 - nodes in this community are weakly interconnected._