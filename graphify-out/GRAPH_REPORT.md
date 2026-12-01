# Graph Report - uldocs  (2026-12-01)

## Corpus Check
- 368 files · ~127,895 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1843 nodes · 5470 edges · 104 communities (92 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6c78eb03`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-tree-content.tsx
- mocks/admin-academic.ts
- report-detail-content.tsx
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- src/index.ts
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- routes.ts
- lucide-react
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- container.tsx
- categories-content.tsx
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- public-profile-content.tsx
- uldocs
- admin-academic-tree.ts
- Product Brief : UL Docs
- use-favorite-document.ts
- scripts
- Button
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- use-new-document-flow.ts
- web/AGENTS.md
- document-detail.ts
- api.ts
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- api/documents.ts
- mocks/users.ts
- react
- mocks/admin.ts
- moderation-content.tsx
- lib/profile.ts
- skeleton.tsx
- useNewDocumentFlow
- admin-evolution-chart.tsx
- pdf-viewer.tsx
- academic-navigation.test.ts
- edit-profile-content.tsx
- PdfViewer
- user.ts
- academic-content.test.ts
- new-document-form.tsx
- edit-document-content.tsx
- admin/moderation/[id]/page.tsx
- profile-content.tsx
- api/admin.ts
- ue-documents-content.tsx
- admin/moderation/page.tsx
- filiere-detail-content.tsx
- format.ts
- login-screen.tsx
- academic-navigation.ts
- academic-labels.ts
- confirm-dialog.tsx
- lib/document-upload.ts
- recherche/page.tsx
- mocks/academic.ts
- next
- app/layout.tsx
- useSession
- admin-page-guard.tsx
- profil/page.tsx
- ProfileDocumentGrid
- AuthSelect
- document-labels.ts
- filiere-filters.tsx
- cn
- OnboardingFlow
- document-upload.test.ts
- server.ts
- admin-account-menu.tsx
- footer.tsx
- document-reaction.tsx
- admin/documents/page.tsx
- document-detail-skeleton.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 135 edges
2. `react` - 98 edges
3. `lucide-react` - 89 edges
4. `mockRequest()` - 68 edges
5. `routes` - 66 edges
6. `apiFetch()` - 47 edges
7. `next` - 47 edges
8. `ApiError` - 44 edges
9. `useSession()` - 42 edges
10. `Button()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `RatingMeta()` --calls--> `formatRating()`  [EXTRACTED]
  apps/web/components/shared/document-card.tsx → apps/web/lib/format.ts
- `DownloadsMeta()` --calls--> `formatCount()`  [EXTRACTED]
  apps/web/components/shared/document-card.tsx → apps/web/lib/format.ts

## Import Cycles
- None detected.

## Communities (104 total, 3 thin omitted)

### Community 0 - "admin-tree-content.tsx"
Cohesion: 0.12
Nodes (35): AdminTreeContent(), SKELETON_KEYS, useAcademicMutation(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre(), useCreateAdminUe() (+27 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.16
Nodes (46): assertCodeAvailable(), assertFaculteNameAvailable(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte(), countUsersByFiliere(), countUsersByNiveau() (+38 more)

### Community 2 - "report-detail-content.tsx"
Cohesion: 0.11
Nodes (30): ReportStatus(), STATUS_TONES, ModerationDecisionForm(), ReportDecisionSummary(), ReportDetailError(), useModerationForm(), moderationDashboardHref(), getModerationReasonFieldCopy() (+22 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (30): getUeContext(), getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), createMockDocument(), CreateMockDocumentInput, defaultTitle() (+22 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.12
Nodes (23): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+15 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "src/index.ts"
Cohesion: 0.10
Nodes (15): SKELETON_KEYS, PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, DocumentCardAction(), CardVariant, DocumentCard(), DocumentCardProps, DocumentCardSkeleton() (+7 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (22): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+14 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.21
Nodes (19): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+11 more)

### Community 10 - "web/package.json"
Cohesion: 0.04
Nodes (45): dependencies, clsx, @hookform/resolvers, lucide-react, next, react, react-dom, react-hook-form (+37 more)

### Community 11 - "package.json"
Cohesion: 0.12
Nodes (16): description, devDependencies, @biomejs/biome, turbo, engines, node, name, packageManager (+8 more)

### Community 12 - "Règles du projet UL Docs"
Cohesion: 0.10
Nodes (19): 📐 Architecture frontend (`apps/web`), 🤖 Astuces de workflow IA, ⚙️ Commandes, 🎯 Contexte, 🧱 Conventions de nommage, 🖱️ Curseur des éléments interactifs, 📚 Documentation de référence (À LIRE OBLIGATOIREMENT), 🧩 Décomposition des écrans & composants (+11 more)

### Community 13 - "shared/package.json"
Cohesion: 0.12
Nodes (15): devDependencies, typescript, vitest, exports, typescript, vitest, main, name (+7 more)

### Community 14 - "routes.ts"
Cohesion: 0.13
Nodes (18): AdminHeaderSearch(), AdminNotifications(), RegisterSuccess(), COMMITMENTS, SANCTIONS, PRESERVED_KEYS, ButtonLink(), ButtonLinkProps (+10 more)

### Community 15 - "lucide-react"
Cohesion: 0.16
Nodes (15): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentMobileBar(), DocumentShareButton(), ShareVariant, SimilarDocuments(), DownloadButton() (+7 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.15
Nodes (32): request(), ApiError, listMockAudit(), updateMockAdminUser(), deleteMockDocument(), listMockFavoriteDocuments(), recordMockDownload(), setMockFavorite() (+24 more)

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

### Community 23 - "container.tsx"
Cohesion: 0.21
Nodes (9): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), CategorySection(), FEATURED_FACULTY_CODES, Container() (+1 more)

### Community 24 - "categories-content.tsx"
Cohesion: 0.20
Nodes (10): CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, CategoryCard(), CategoryCardSkeleton(), ICONS, SearchSelect(), handleKeyDown() (+2 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.12
Nodes (32): resetMockAdminState(), getMockDocument(), MOCK_DOCUMENTS, resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction() (+24 more)

### Community 28 - "public-profile-content.tsx"
Cohesion: 0.12
Nodes (17): DocumentsQuery, ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileSkeleton(), PublicProfileContent(), PublicProfileView(), PublicProfileDocuments() (+9 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "admin-academic-tree.ts"
Cohesion: 0.14
Nodes (32): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+24 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "use-favorite-document.ts"
Cohesion: 0.17
Nodes (14): AdminAccess(), ModerationAccess(), DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), useFavoriteToggle() (+6 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "Button"
Cohesion: 0.20
Nodes (8): DocumentsContent(), EmptyResults(), SUGGESTIONS, metadata, DocumentResultsSkeleton(), DocumentSection(), Button(), useDocuments()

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

### Community 40 - "use-new-document-flow.ts"
Cohesion: 0.18
Nodes (15): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues (+7 more)

### Community 42 - "document-detail.ts"
Cohesion: 0.24
Nodes (11): BreadcrumbItem, buildDocumentBreadcrumb(), canPreviewDocument(), documentPageCount(), documentsHref(), isDocumentOwner(), nextReactionVote(), PREVIEW_PAGE_LIMIT (+3 more)

### Community 43 - "api.ts"
Cohesion: 0.13
Nodes (22): useAdminAcademicTree(), getAdminAcademicTree(), AdminAcademicCounts, AdminFaculteCreatePayload, AdminFaculteTree, AdminFaculteUpdatePayload, AdminFiliereCreatePayload, AdminFiliereNode (+14 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.10
Nodes (29): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthLink(), AuthMobileTopBar(), Step, STEP_CONTENT (+21 more)

### Community 49 - "api/documents.ts"
Cohesion: 0.05
Nodes (56): DocumentDetailPage(), FavoritesContent(), FavoritesList(), metadata, ReportDetail(), EditProfileForm(), useDeleteDocument(), useDocument() (+48 more)

### Community 50 - "mocks/users.ts"
Cohesion: 0.12
Nodes (14): analyses, anglais, CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser(), informatique (+6 more)

### Community 51 - "react"
Cohesion: 0.15
Nodes (13): AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, DocumentOptionsSheet(), FilterSheet(), Modal() (+5 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.12
Nodes (24): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+16 more)

### Community 58 - "moderation-content.tsx"
Cohesion: 0.15
Nodes (16): ModerationDashboard(), ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), useOpenReportsCount(), FILTER_KEYS, useReportsSearch(), MODERATION_PAGE_SIZE (+8 more)

### Community 60 - "lib/profile.ts"
Cohesion: 0.19
Nodes (14): MyDocumentsPage(), ProfileSettingsPage(), usePublicProfileSummary(), resolveAcademicSelection(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge, buildPublicProfileBadges() (+6 more)

### Community 61 - "skeleton.tsx"
Cohesion: 0.28
Nodes (5): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, PROFILE_STAT_SKELETON_KEYS, Skeleton()

### Community 62 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 63 - "admin-evolution-chart.tsx"
Cohesion: 0.08
Nodes (39): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone (+31 more)

### Community 64 - "pdf-viewer.tsx"
Cohesion: 0.13
Nodes (11): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PAGE_WIDTH_CLASS, pageElementId(), PdfPage(), PdfPageSkeleton() (+3 more)

### Community 65 - "academic-navigation.test.ts"
Cohesion: 0.18
Nodes (8): FiliereDetailContent(), FiliereDetailSkeleton(), FilierePageProps, metadata, findFiliere(), listFiliereUes(), filieres, ues

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.16
Nodes (10): EditDocumentPanel(), EditProfileContent(), EditProfilePanel(), metadata, ProfileLocked(), useAcademicTree(), getAcademicTree(), EditProfileFormValues (+2 more)

### Community 67 - "PdfViewer"
Cohesion: 0.24
Nodes (6): PageStepper(), commit(), PagePicker(), commit(), PdfViewer(), clampPage()

### Community 68 - "user.ts"
Cohesion: 0.27
Nodes (12): AdminSearchResults(), useAdminDocuments(), useAdminUsers(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS, STATUT_UTILISATEUR_OPTIONS (+4 more)

### Community 69 - "academic-content.test.ts"
Cohesion: 0.33
Nodes (8): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), UE_DESCRIPTIONS, filieres, ues

### Community 70 - "new-document-form.tsx"
Cohesion: 0.20
Nodes (7): ClassificationStep(), ConfirmCancelDialog(), NewDocumentFlow(), NewDocumentForm(), SuccessStep(), metadata, academicYearOptions()

### Community 71 - "edit-document-content.tsx"
Cohesion: 0.13
Nodes (15): EditDocumentContent(), EditDocumentForm(), EditDocumentSkeleton(), EditDocumentPageProps, AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions() (+7 more)

### Community 72 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 73 - "profile-content.tsx"
Cohesion: 0.15
Nodes (10): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileSettings(), ProfileStats(), ProfileStatsProps, ProfileTabs(), useProfileSummary() (+2 more)

### Community 74 - "api/admin.ts"
Cohesion: 0.29
Nodes (11): UpdateAdminUserVariables, useAdminUserUpdate(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser(), apiFetchPaginated() (+3 more)

### Community 75 - "ue-documents-content.tsx"
Cohesion: 0.16
Nodes (11): UeDocumentsContent(), UeDocumentsSkeleton(), UeDocumentsEmpty(), MatierePageProps, metadata, DocumentResults(), getPageItems(), PageItem (+3 more)

### Community 76 - "admin/moderation/page.tsx"
Cohesion: 0.27
Nodes (5): metadata, ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata

### Community 77 - "filiere-detail-content.tsx"
Cohesion: 0.18
Nodes (12): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SKELETON_KEYS, AcademicNotFound(), ErrorPanel() (+4 more)

### Community 78 - "format.ts"
Cohesion: 0.19
Nodes (13): DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), ReportDetailView(), SearchListContent(), FormatBadge(), LABELS, formatCount() (+5 more)

### Community 79 - "login-screen.tsx"
Cohesion: 0.11
Nodes (7): AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), RegisterScreen(), useAppShellInert(), useNextPath()

### Community 80 - "academic-navigation.ts"
Cohesion: 0.22
Nodes (13): useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, listFiliereSemestres(), UeContext, readString() (+5 more)

### Community 81 - "academic-labels.ts"
Cohesion: 0.11
Nodes (24): AdminTreeToolbar(), EntityDialog(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+16 more)

### Community 82 - "confirm-dialog.tsx"
Cohesion: 0.24
Nodes (8): INITIAL_NOTIFICATIONS, ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps, TONE_STYLES, Toggle(), ToggleProps

### Community 83 - "lib/document-upload.ts"
Cohesion: 0.23
Nodes (11): UploadStep(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, fileSizeInKiloOctets(), MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_LABEL, MAX_UPLOAD_FILES (+3 more)

### Community 84 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 85 - "mocks/academic.ts"
Cohesion: 0.07
Nodes (30): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+22 more)

### Community 86 - "next"
Cohesion: 0.18
Nodes (6): CategoriesContent(), metadata, CharterContent(), metadata, nextConfig, next

### Community 87 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 88 - "useSession"
Cohesion: 0.23
Nodes (13): ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, DesktopAccountMenu(), HeaderSearch(), HeaderShell(), MobileMenu() (+5 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.17
Nodes (6): metadata, SKELETON_KEYS, metadata, metadata, AdminPageGuard(), AdminShellSkeleton()

### Community 90 - "profil/page.tsx"
Cohesion: 0.32
Nodes (5): ProfileContent(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 92 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 93 - "document-labels.ts"
Cohesion: 0.31
Nodes (7): DocumentStatusBadge(), STATUS_STYLES, UploadedDocumentCard(), STATUT_DOCUMENT_LABELS, TYPE_DOCUMENT_LABELS, StatutDocument, TYPES_DOCUMENT

### Community 94 - "filiere-filters.tsx"
Cohesion: 0.70
Nodes (4): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre()

### Community 95 - "cn"
Cohesion: 0.07
Nodes (32): AdminFloatingControls(), SearchFiltersProps, SheetOptions, DocumentFavoriteRow(), PdfToolbar(), DetailsStep(), TypeFilterRow(), UeFilters() (+24 more)

### Community 96 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 97 - "document-upload.test.ts"
Cohesion: 0.27
Nodes (9): handleFilesAdd(), addFilesToSelection(), getDocumentFormat(), getFileExtension(), getFileKey(), titleFromFileName(), validateUploadFile(), readPdfPageCount() (+1 more)

### Community 99 - "admin-account-menu.tsx"
Cohesion: 0.31
Nodes (7): AdminAccountMenu(), DocumentReportDialog(), getFocusableElements(), handleKeyDown(), UserAvatar(), getFirstName(), getInitial()

### Community 100 - "footer.tsx"
Cohesion: 0.24
Nodes (4): Footer(), Header(), FOOTER_LINKS, MOBILE_NAV_LINKS

### Community 101 - "document-reaction.tsx"
Cohesion: 0.29
Nodes (8): DocumentReaction(), vote(), ReactionVariant, VOTES, ReactionVariables, useDocumentReaction(), setDocumentReaction(), applyReaction()

### Community 102 - "admin/documents/page.tsx"
Cohesion: 0.32
Nodes (3): metadata, metadata, AdminPlaceholder()

### Community 103 - "document-detail-skeleton.tsx"
Cohesion: 0.33
Nodes (3): DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps

## Knowledge Gaps
- **479 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+474 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 632 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin-tree-content.tsx`, `report-detail-content.tsx`, `admin-users-content.tsx`, `src/index.ts`, `use-documents-search.ts`, `web/package.json`, `routes.ts`, `lucide-react`, `container.tsx`, `categories-content.tsx`, `public-profile-content.tsx`, `admin-academic-tree.ts`, `use-favorite-document.ts`, `Button`, `use-new-document-flow.ts`, `register-screen.tsx`, `api/documents.ts`, `moderation-content.tsx`, `admin-evolution-chart.tsx`, `pdf-viewer.tsx`, `academic-navigation.test.ts`, `user.ts`, `new-document-form.tsx`, `edit-document-content.tsx`, `admin/moderation/[id]/page.tsx`, `ue-documents-content.tsx`, `admin/moderation/page.tsx`, `filiere-detail-content.tsx`, `login-screen.tsx`, `academic-navigation.ts`, `confirm-dialog.tsx`, `lib/document-upload.ts`, `recherche/page.tsx`, `app/layout.tsx`, `useSession`, `admin-page-guard.tsx`, `profil/page.tsx`, `cn`, `admin-account-menu.tsx`, `footer.tsx`, `admin/documents/page.tsx`, `document-detail-skeleton.tsx`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `admin-tree-content.tsx`, `report-detail-content.tsx`, `src/index.ts`, `routes.ts`, `lucide-react`, `container.tsx`, `categories-content.tsx`, `admin-academic-tree.ts`, `Button`, `register-screen.tsx`, `react`, `skeleton.tsx`, `admin-evolution-chart.tsx`, `pdf-viewer.tsx`, `PdfViewer`, `new-document-form.tsx`, `edit-document-content.tsx`, `profile-content.tsx`, `ue-documents-content.tsx`, `filiere-detail-content.tsx`, `format.ts`, `confirm-dialog.tsx`, `lib/document-upload.ts`, `AuthSelect`, `document-labels.ts`, `OnboardingFlow`, `admin-account-menu.tsx`, `document-reaction.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `admin-tree-content.tsx`, `report-detail-content.tsx`, `admin-users-content.tsx`, `src/index.ts`, `web/package.json`, `routes.ts`, `container.tsx`, `categories-content.tsx`, `public-profile-content.tsx`, `admin-academic-tree.ts`, `use-favorite-document.ts`, `Button`, `register-screen.tsx`, `api/documents.ts`, `react`, `moderation-content.tsx`, `admin-evolution-chart.tsx`, `pdf-viewer.tsx`, `edit-profile-content.tsx`, `user.ts`, `new-document-form.tsx`, `edit-document-content.tsx`, `profile-content.tsx`, `ue-documents-content.tsx`, `filiere-detail-content.tsx`, `format.ts`, `academic-labels.ts`, `confirm-dialog.tsx`, `lib/document-upload.ts`, `useSession`, `document-labels.ts`, `cn`, `admin-account-menu.tsx`, `document-reaction.tsx`, `admin/documents/page.tsx`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _479 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `admin-tree-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12473572938689217 - nodes in this community are weakly interconnected._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10796221322537113 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09982174688057041 - nodes in this community are weakly interconnected._