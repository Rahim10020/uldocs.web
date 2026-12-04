# Graph Report - uldocs  (2026-12-04)

## Corpus Check
- 387 files · ~125,590 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1933 nodes · 5858 edges · 101 communities (90 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b9dac67a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin/moderation/[id]/page.tsx
- mocks/admin-academic.ts
- lib/reports.ts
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
- login-screen.tsx
- cn
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- entity-dialog.tsx
- container.tsx
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- pdf-viewer.tsx
- uldocs
- use-new-document-flow.ts
- Product Brief : UL Docs
- mocks/academic.ts
- scripts
- document-card.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- ue-documents-content.tsx
- web/AGENTS.md
- register-screen.tsx
- button.tsx
- Backlog MVP — ce qu'il reste à faire
- forgot-password-screen.tsx
- admin-academic-tree.ts
- academic-selection.ts
- category-detail-content.tsx
- mocks/admin.ts
- TypeDocument
- lib/document-upload.ts
- src/index.ts
- skeleton.tsx
- admin-audit-content.tsx
- document-detail-page.tsx
- recherche/page.tsx
- lib/profile.ts
- mocks/users.ts
- query-keys.ts
- useNewDocumentFlow
- admin-documents-content.tsx
- profil/[id]/page.tsx
- categories-content.tsx
- DocumentListItem
- app/layout.tsx
- edit-document-content.tsx
- admin-tree-content.tsx
- moderation-report-card.tsx
- lucide-react
- moderation.ts
- @tanstack/react-query
- api/users.ts
- use-favorite-document.ts
- api/auth.ts
- moderation-content.tsx
- format.ts
- new-document-form.tsx
- use-document-reaction.ts
- api/reports.ts
- admin-page-guard.tsx
- report-detail-content.tsx
- profile-document-grid.tsx
- auth-select.tsx
- api.ts
- edit-profile-content.tsx
- search-filters.tsx
- useAcademicTree
- server.ts
- OnboardingFlow
- use-download-document.ts
- next

## God Nodes (most connected - your core abstractions)
1. `cn()` - 152 edges
2. `react` - 108 edges
3. `lucide-react` - 89 edges
4. `mockRequest()` - 69 edges
5. `routes` - 69 edges
6. `next` - 49 edges
7. `apiFetch()` - 48 edges
8. `ApiError` - 44 edges
9. `useSession()` - 42 edges
10. `Button()` - 38 edges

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

## Communities (101 total, 2 thin omitted)

### Community 0 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.21
Nodes (13): MODERATION_DECISION_OPTIONS, MODERATION_REASON_MAX_LENGTH, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema, ReportDocumentFormOutput, ReportDocumentFormValues (+5 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (33): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+25 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.08
Nodes (40): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+32 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "react"
Cohesion: 0.14
Nodes (26): AdminAccountMenu(), AdminMobileMenu(), AdminSidebar(), DocumentOptionsSheet(), DocumentReportDialog(), getFocusableElements(), handleKeyDown(), SuccessStep() (+18 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (22): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+14 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.20
Nodes (20): DocumentsContent(), DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch() (+12 more)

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

### Community 14 - "login-screen.tsx"
Cohesion: 0.11
Nodes (7): AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), RegisterScreen(), useAppShellInert(), useNextPath()

### Community 15 - "cn"
Cohesion: 0.14
Nodes (21): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentShareButton(), ShareVariant, DetailsStep() (+13 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.16
Nodes (30): request(), ApiError, getUeContext(), mockAcademic, updateMockAdminUser(), createMockDocument(), updateMockDocument(), delay() (+22 more)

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

### Community 23 - "entity-dialog.tsx"
Cohesion: 0.11
Nodes (23): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+15 more)

### Community 24 - "container.tsx"
Cohesion: 0.16
Nodes (13): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentSection(), DocumentSectionProps, HeaderShell() (+5 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.12
Nodes (32): resetMockAdminState(), getMockDocument(), resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at() (+24 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.07
Nodes (29): DocumentReaction(), vote(), ReactionVariant, VOTES, PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS (+21 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (11): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+3 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.13
Nodes (17): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), MockFiliere, MockNiveau, MockSemestre (+9 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-card.tsx"
Cohesion: 0.15
Nodes (14): CardVariant, DocumentCardProps, DownloadsMeta(), GridContent(), RatingMeta(), DocumentStatusBadge(), STATUS_STYLES, UploadedDocumentCard() (+6 more)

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

### Community 40 - "ue-documents-content.tsx"
Cohesion: 0.13
Nodes (15): EmptyResults(), UeDocumentsContent(), UeDocumentsSkeleton(), MatierePageProps, metadata, DocumentResults(), DocumentResultsSkeleton(), getPageItems() (+7 more)

### Community 42 - "register-screen.tsx"
Cohesion: 0.20
Nodes (13): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), Step, STEP_CONTENT, STEPS (+5 more)

### Community 43 - "button.tsx"
Cohesion: 0.08
Nodes (22): SUGGESTIONS, FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata, FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps (+14 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.15
Nodes (19): AuthLink(), FloatingInput, FloatingInputProps, LoadingDots(), PasswordInput, PasswordInputProps, useForgotPassword(), NewDocumentFlowController (+11 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.13
Nodes (34): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+26 more)

### Community 50 - "academic-selection.ts"
Cohesion: 0.25
Nodes (9): EditDocumentForm(), EditProfilePanel(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions(), ProfileAcademicInfo, resolveAcademicSelection() (+1 more)

### Community 51 - "category-detail-content.tsx"
Cohesion: 0.08
Nodes (34): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailContent(), AcademicLinkCard(), AcademicLinkCardSkeleton() (+26 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (28): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+20 more)

### Community 58 - "TypeDocument"
Cohesion: 0.16
Nodes (10): DOCUMENT_DESCRIPTION_MAX_LENGTH, DOCUMENT_TITLE_MAX_LENGTH, documentEditSchema, DocumentEditValues, toDocumentUpdatePayload(), documentMetadataSchema, DocumentMetadataValues, validValues (+2 more)

### Community 60 - "lib/document-upload.ts"
Cohesion: 0.16
Nodes (19): UploadStep(), handleFilesAdd(), addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, fileSizeInKiloOctets(), getDocumentFormat() (+11 more)

### Community 61 - "src/index.ts"
Cohesion: 0.27
Nodes (9): useReportDocument(), UpdateDocumentVariables, useUpdateDocument(), listDocuments(), reportDocument(), updateDocument(), DocumentSearchParams, DocumentUpdatePayload (+1 more)

### Community 62 - "skeleton.tsx"
Cohesion: 0.12
Nodes (8): metadata, SKELETON_KEYS, SIMILAR_SKELETON_KEYS, NewDocumentFlow(), metadata, metadata, PROFILE_STAT_SKELETON_KEYS, Skeleton()

### Community 63 - "admin-audit-content.tsx"
Cohesion: 0.06
Nodes (54): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone (+46 more)

### Community 64 - "document-detail-page.tsx"
Cohesion: 0.14
Nodes (13): DocumentDetailPage(), DocumentDetailSkeleton(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentPageProps, useDocument(), copyWithTextarea() (+5 more)

### Community 65 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 66 - "lib/profile.ts"
Cohesion: 0.08
Nodes (25): BADGE_ICONS, ProfileBadges(), ProfileContent(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileSettings(), ProfileSkeleton() (+17 more)

### Community 67 - "mocks/users.ts"
Cohesion: 0.11
Nodes (21): analyses, anglais, clearStoredSessionUserId(), droitPrive, economie, genieLogiciel, getMockSessionUser(), getSessionStorage() (+13 more)

### Community 68 - "query-keys.ts"
Cohesion: 0.23
Nodes (14): useAdminAudit(), UpdateAdminUserVariables, getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser() (+6 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 70 - "admin-documents-content.tsx"
Cohesion: 0.17
Nodes (13): AdminDocumentsContent(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), DocumentCardSkeleton(), SelectionCheckbox(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE (+5 more)

### Community 71 - "profil/[id]/page.tsx"
Cohesion: 0.40
Nodes (3): PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 72 - "categories-content.tsx"
Cohesion: 0.18
Nodes (10): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+2 more)

### Community 73 - "DocumentListItem"
Cohesion: 0.10
Nodes (18): AdminDocumentMenu(), INITIAL_NOTIFICATIONS, ConfirmDialog(), getFocusableElements(), handleKeyDown(), DocumentOwnerMenu(), DocumentOwnerMenuProps, ActionMenu() (+10 more)

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.15
Nodes (10): AdminHeader(), AdminShell(), instant, DocumentEditContext, EditDocumentContent(), EditDocumentSkeleton(), EditDocumentPageProps, DocumentCardAction() (+2 more)

### Community 76 - "admin-tree-content.tsx"
Cohesion: 0.09
Nodes (52): AdminFloatingControls(), AdminTreeContent(), SKELETON_KEYS, useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+44 more)

### Community 77 - "moderation-report-card.tsx"
Cohesion: 0.32
Nodes (6): ModerationReportCard(), ReportStatus(), STATUS_TONES, moderationReportHref(), MOTIF_SIGNALEMENT_LABELS, STATUT_SIGNALEMENT_LABELS

### Community 78 - "lucide-react"
Cohesion: 0.14
Nodes (13): AdminHeaderSearch(), AdminNotifications(), Footer(), Header(), HeaderSearch(), PRESERVED_KEYS, SearchBar(), SearchBarProps (+5 more)

### Community 79 - "moderation.ts"
Cohesion: 0.21
Nodes (10): ModerationFiltersProps, FILTER_KEYS, useReportsSearch(), MODERATION_PAGE_SIZE, ModerationSearchState, parseModerationSearchState(), MOTIF_SIGNALEMENT_OPTIONS, readMotifSignalement() (+2 more)

### Community 80 - "@tanstack/react-query"
Cohesion: 0.28
Nodes (10): useAdminDocumentBulkDelete(), useFavoriteDocuments(), useMyDocuments(), BulkAction, useProfileDocuments(), deleteDocument(), listFavoriteDocuments(), listMyDocuments() (+2 more)

### Community 81 - "api/users.ts"
Cohesion: 0.33
Nodes (5): PublicProfileView(), usePublicUserDocuments(), endpoints, listPublicUserDocuments(), FaculteTree

### Community 82 - "use-favorite-document.ts"
Cohesion: 0.39
Nodes (7): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite()

### Community 83 - "api/auth.ts"
Cohesion: 0.23
Nodes (10): EditProfileForm(), useLogin(), useRegister(), useUpdateProfile(), getMe(), getSession(), login(), register() (+2 more)

### Community 84 - "moderation-content.tsx"
Cohesion: 0.21
Nodes (6): metadata, ModerationContent(), ModerationFilters(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata

### Community 85 - "format.ts"
Cohesion: 0.18
Nodes (14): DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ReportDetailView(), SearchListContent(), buildDocumentBreadcrumb(), documentsHref() (+6 more)

### Community 86 - "new-document-form.tsx"
Cohesion: 0.40
Nodes (4): ClassificationStep(), ConfirmCancelDialog(), NewDocumentForm(), academicYearOptions()

### Community 87 - "use-document-reaction.ts"
Cohesion: 0.60
Nodes (4): ReactionVariables, useDocumentReaction(), setDocumentReaction(), applyReaction()

### Community 88 - "api/reports.ts"
Cohesion: 0.18
Nodes (14): ModerationDashboard(), ReportDetail(), ModerationDecisionInput, useModerationDecision(), useOpenReportsCount(), useReport(), useReports(), applyModerationAction() (+6 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.12
Nodes (8): AdminDocumentEditPageProps, metadata, metadata, metadata, metadata, metadata, AdminPageGuard(), AdminShellSkeleton()

### Community 90 - "report-detail-content.tsx"
Cohesion: 0.36
Nodes (8): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetailError(), useModerationForm(), ModerationContext, moderationDashboardHref(), getModerationReasonFieldCopy(), MODERATION_DECISION_LABELS

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.15
Nodes (9): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), DocumentCard(), useProfileDocumentBulkAction(), listAllPages() (+1 more)

### Community 92 - "auth-select.tsx"
Cohesion: 0.27
Nodes (9): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), AuthSelectOption, AuthSelectProps (+1 more)

### Community 93 - "api.ts"
Cohesion: 0.13
Nodes (18): AdminAcademicCounts, AdminFaculteTree, AdminFiliereNode, AdminUeNode, ApiResponse, DocumentCreatePayload, DocumentReactionPayload, PaginatedResponse (+10 more)

### Community 94 - "edit-profile-content.tsx"
Cohesion: 0.20
Nodes (6): EditProfileContent(), metadata, ProfileLocked(), EditProfileFormValues, editProfileSchema, zod

### Community 95 - "search-filters.tsx"
Cohesion: 0.11
Nodes (24): AdminTreeToolbar(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), SearchFilters(), SearchFiltersProps, SheetOptions (+16 more)

### Community 97 - "useAcademicTree"
Cohesion: 0.23
Nodes (12): EditDocumentPanel(), ProfileDetails(), PublicProfileContent(), CategorySection(), useAcademicTree(), useProfileSummary(), usePublicProfileSummary(), usePublicUserProfile() (+4 more)

### Community 99 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 101 - "use-download-document.ts"
Cohesion: 0.60
Nodes (4): DownloadVariables, saveFile(), useDownloadDocument(), downloadDocument()

### Community 106 - "next"
Cohesion: 0.12
Nodes (17): AdminAccess(), RegisterForm(), CharterContent(), COMMITMENTS, SANCTIONS, metadata, ModerationAccess(), ContributeButtonLink() (+9 more)

## Knowledge Gaps
- **489 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+484 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 656 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin/moderation/[id]/page.tsx`, `admin-users-content.tsx`, `use-documents-search.ts`, `web/package.json`, `login-screen.tsx`, `cn`, `entity-dialog.tsx`, `container.tsx`, `pdf-viewer.tsx`, `use-new-document-flow.ts`, `document-card.tsx`, `ue-documents-content.tsx`, `register-screen.tsx`, `button.tsx`, `forgot-password-screen.tsx`, `admin-academic-tree.ts`, `category-detail-content.tsx`, `lib/document-upload.ts`, `src/index.ts`, `skeleton.tsx`, `admin-audit-content.tsx`, `document-detail-page.tsx`, `recherche/page.tsx`, `lib/profile.ts`, `admin-documents-content.tsx`, `profil/[id]/page.tsx`, `categories-content.tsx`, `DocumentListItem`, `app/layout.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `lucide-react`, `moderation.ts`, `@tanstack/react-query`, `moderation-content.tsx`, `admin-page-guard.tsx`, `profile-document-grid.tsx`, `auth-select.tsx`, `search-filters.tsx`, `next`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `react`, `login-screen.tsx`, `container.tsx`, `pdf-viewer.tsx`, `document-card.tsx`, `ue-documents-content.tsx`, `register-screen.tsx`, `button.tsx`, `forgot-password-screen.tsx`, `admin-academic-tree.ts`, `academic-selection.ts`, `category-detail-content.tsx`, `lib/document-upload.ts`, `skeleton.tsx`, `admin-audit-content.tsx`, `lib/profile.ts`, `admin-documents-content.tsx`, `categories-content.tsx`, `DocumentListItem`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `moderation-report-card.tsx`, `lucide-react`, `profile-document-grid.tsx`, `auth-select.tsx`, `search-filters.tsx`, `OnboardingFlow`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `admin/moderation/[id]/page.tsx`, `use-documents-search.ts`, `web/package.json`, `cn`, `pdf-viewer.tsx`, `ue-documents-content.tsx`, `register-screen.tsx`, `button.tsx`, `forgot-password-screen.tsx`, `admin-academic-tree.ts`, `category-detail-content.tsx`, `skeleton.tsx`, `admin-audit-content.tsx`, `recherche/page.tsx`, `lib/profile.ts`, `profil/[id]/page.tsx`, `categories-content.tsx`, `DocumentListItem`, `app/layout.tsx`, `lucide-react`, `moderation.ts`, `moderation-content.tsx`, `admin-page-guard.tsx`, `profile-document-grid.tsx`, `edit-profile-content.tsx`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _489 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08708708708708708 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0815686274509804 - nodes in this community are weakly interconnected._
- **Should `biome.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._