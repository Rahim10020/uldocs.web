# Graph Report - uldocs  (2026-12-04)

## Corpus Check
- 393 files · ~128,221 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1972 nodes · 6010 edges · 97 communities (83 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `552c2795`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin/moderation/[id]/page.tsx
- mocks/admin-academic.ts
- report-detail-content.tsx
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
- api.ts
- lucide-react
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
- document-upload-schema.ts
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
- onboarding-flow.tsx
- button.tsx
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- admin-academic-tree.ts
- edit-profile-content.tsx
- filiere-detail-content.tsx
- mocks/admin.ts
- user.ts
- admin-documents-content.tsx
- api/documents.ts
- documents-content.tsx
- admin-audit-content.tsx
- document-detail-page.tsx
- use-profile-summary.ts
- public-profile-content.tsx
- mocks/users.ts
- src/index.ts
- use-new-document-flow.ts
- use-admin-documents-search.ts
- profile-skeleton.tsx
- profile-content.tsx
- confirm-dialog.tsx
- app/layout.tsx
- edit-document-content.tsx
- admin-tree-content.tsx
- moderation.ts
- react
- profil/page.tsx
- use-favorite-document.ts
- favorites-content.tsx
- admin-sidebar.tsx
- api/auth.ts
- moderation-content.tsx
- document-detail.ts
- lib/profile.ts
- AdminDocumentsContent
- api/reports.ts
- next
- admin-settings-content.tsx
- profile-document-grid.tsx
- use-admin-academic-tree.ts
- apiFetch
- cn
- server.ts
- routes.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 154 edges
2. `react` - 110 edges
3. `lucide-react` - 90 edges
4. `mockRequest()` - 73 edges
5. `routes` - 73 edges
6. `apiFetch()` - 53 edges
7. `next` - 50 edges
8. `ApiError` - 49 edges
9. `useSession()` - 42 edges
10. `@tanstack/react-query` - 40 edges

## Surprising Connections (you probably didn't know these)
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `TabLink()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/profil/components/profile-tabs.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (97 total, 5 thin omitted)

### Community 0 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (49): refreshMockAcademic(), assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe() (+41 more)

### Community 2 - "report-detail-content.tsx"
Cohesion: 0.12
Nodes (27): ModerationFiltersProps, ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail(), ReportDetailError(), useModerationForm(), useReport(), moderationDashboardHref() (+19 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (31): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+23 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.14
Nodes (19): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+11 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "utils.ts"
Cohesion: 0.14
Nodes (24): AdminAccountMenu(), AdminMobileMenu(), AuthDialogProps, DocumentOptionsSheet(), DocumentReportDialog(), getFocusableElements(), handleKeyDown(), SuccessStep() (+16 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.08
Nodes (23): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+15 more)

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

### Community 14 - "api.ts"
Cohesion: 0.12
Nodes (26): ADMIN_USERS_PAGE_SIZE, AdminAcademicCounts, AdminFaculteTree, AdminUserListItem, ApiResponse, DocumentCreatePayload, PaginatedResponse, RejectReportPayload (+18 more)

### Community 15 - "lucide-react"
Cohesion: 0.16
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

### Community 23 - "entity-dialog.tsx"
Cohesion: 0.14
Nodes (18): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+10 more)

### Community 24 - "container.tsx"
Cohesion: 0.09
Nodes (25): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), useAdminDocumentFilterOptions(), CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata (+17 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.17
Nodes (23): getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), ensureActionable(), getMockReport() (+15 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.09
Nodes (19): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PageStepper(), commit(), PdfToolbar(), PAGE_WIDTH_CLASS (+11 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "document-upload-schema.ts"
Cohesion: 0.29
Nodes (5): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT, zod

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.09
Nodes (25): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), MockFiliere, MockNiveau, MockSemestre (+17 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-card.tsx"
Cohesion: 0.10
Nodes (24): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ReportDetailView(), ProfileStats(), ProfileStatsProps, CardVariant, DocumentCardProps (+16 more)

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
Cohesion: 0.19
Nodes (8): UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, getPageItems(), PageItem, SearchPagination()

### Community 42 - "onboarding-flow.tsx"
Cohesion: 0.15
Nodes (16): AuthDialog(), getFocusableElements(), handleKeyDown(), Step, STEP_CONTENT, STEPS, RegisterSuccess(), AuthSelect() (+8 more)

### Community 43 - "button.tsx"
Cohesion: 0.14
Nodes (14): SUGGESTIONS, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, ButtonLinkProps, ButtonProps (+6 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.06
Nodes (33): AuthLink(), AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), OnboardingFlow(), handleContinue(), handleFinish() (+25 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.12
Nodes (35): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+27 more)

### Community 50 - "edit-profile-content.tsx"
Cohesion: 0.14
Nodes (14): EditDocumentForm(), EditProfileContent(), EditProfilePanel(), metadata, AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions() (+6 more)

### Community 51 - "filiere-detail-content.tsx"
Cohesion: 0.06
Nodes (48): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SearchFilters(), FiliereDetailContent(), FiliereDetailSkeleton() (+40 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.12
Nodes (24): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+16 more)

### Community 58 - "user.ts"
Cohesion: 0.27
Nodes (12): AdminSearchResults(), useAdminDocuments(), useAdminUsers(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS, STATUT_UTILISATEUR_OPTIONS (+4 more)

### Community 60 - "admin-documents-content.tsx"
Cohesion: 0.27
Nodes (6): AdminDocumentMenu(), AdminDocumentsToolbar(), SelectionCheckbox(), ViewButton(), ViewToggle(), SearchView

### Community 61 - "api/documents.ts"
Cohesion: 0.12
Nodes (25): FavoritesList(), useAdminDocumentBulkDelete(), useDeleteDocument(), DownloadVariables, saveFile(), useDownloadDocument(), useFavoriteDocuments(), useMyDocuments() (+17 more)

### Community 62 - "documents-content.tsx"
Cohesion: 0.14
Nodes (14): AdminDocumentsSkeleton(), SKELETON_KEYS, DocumentsContent(), EmptyResults(), metadata, DocumentCard(), DocumentCardSkeleton(), DocumentResults() (+6 more)

### Community 63 - "admin-audit-content.tsx"
Cohesion: 0.07
Nodes (48): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone (+40 more)

### Community 64 - "document-detail-page.tsx"
Cohesion: 0.13
Nodes (15): DocumentDetailPage(), DocumentDetailSkeleton(), DocumentMobileBar(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, EditDocumentContent(), DocumentPageProps (+7 more)

### Community 65 - "use-profile-summary.ts"
Cohesion: 0.33
Nodes (6): BADGE_ICONS, ProfileBadges(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge, ProfileBadgeIcon

### Community 66 - "public-profile-content.tsx"
Cohesion: 0.23
Nodes (9): ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, PublicProfileContent(), PublicProfileView(), usePublicProfileSummary(), usePublicUserProfile(), usePublicUserDocuments() (+1 more)

### Community 67 - "mocks/users.ts"
Cohesion: 0.10
Nodes (23): mockAcademic, resetMockAdminState(), analyses, anglais, clearStoredSessionUserId(), droitPrive, economie, genieLogiciel (+15 more)

### Community 68 - "src/index.ts"
Cohesion: 0.16
Nodes (19): useAdminAudit(), UpdateAdminUserVariables, getAcademicTree(), getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery() (+11 more)

### Community 69 - "use-new-document-flow.ts"
Cohesion: 0.06
Nodes (50): ClassificationStep(), ConfirmCancelDialog(), NewDocumentForm(), UploadStep(), getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments() (+42 more)

### Community 70 - "use-admin-documents-search.ts"
Cohesion: 0.42
Nodes (8): useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS, TriDocuments

### Community 71 - "profile-skeleton.tsx"
Cohesion: 0.28
Nodes (5): PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 72 - "profile-content.tsx"
Cohesion: 0.36
Nodes (5): ProfileDetails(), ProfileTabs(), TabLink(), useProfileSummary(), ProfileTab

### Community 73 - "confirm-dialog.tsx"
Cohesion: 0.15
Nodes (13): ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps, TONE_STYLES, ActionMenu(), ActionMenuItem, ActionMenuProps (+5 more)

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.16
Nodes (9): DocumentEditContext, EditDocumentSkeleton(), EditDocumentPageProps, DOCUMENT_DESCRIPTION_MAX_LENGTH, DOCUMENT_TITLE_MAX_LENGTH, documentEditSchema, DocumentEditValues, toDocumentUpdatePayload() (+1 more)

### Community 76 - "admin-tree-content.tsx"
Cohesion: 0.13
Nodes (22): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+14 more)

### Community 77 - "moderation.ts"
Cohesion: 0.19
Nodes (12): ModerationReportCard(), ReportStatus(), STATUS_TONES, FILTER_KEYS, useReportsSearch(), ModerationContext, moderationReportHref(), ModerationSearchState (+4 more)

### Community 78 - "react"
Cohesion: 0.13
Nodes (12): AdminHeader(), AdminHeaderSearch(), AdminShell(), instant, Header(), HeaderSearch(), PRESERVED_KEYS, PlatformAvailability() (+4 more)

### Community 79 - "profil/page.tsx"
Cohesion: 0.32
Nodes (5): ProfileContent(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 80 - "use-favorite-document.ts"
Cohesion: 0.39
Nodes (7): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite()

### Community 82 - "admin-sidebar.tsx"
Cohesion: 0.53
Nodes (4): AdminSidebar(), ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 83 - "api/auth.ts"
Cohesion: 0.19
Nodes (13): EditProfileForm(), useLogin(), useRegister(), useUpdateProfile(), getMe(), getSession(), login(), register() (+5 more)

### Community 84 - "moderation-content.tsx"
Cohesion: 0.19
Nodes (7): metadata, ModerationContent(), ModerationFilters(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, MODERATION_PAGE_SIZE

### Community 85 - "document-detail.ts"
Cohesion: 0.16
Nodes (21): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), ReactionVariables, useDocumentReaction(), setDocumentReaction() (+13 more)

### Community 86 - "lib/profile.ts"
Cohesion: 0.48
Nodes (5): buildPublicProfileBadges(), filterProfileDocuments(), formatProfileAcademic(), normalizeProfileSearch(), PROFILE_TABS

### Community 88 - "api/reports.ts"
Cohesion: 0.20
Nodes (12): AdminNotifications(), ModerationDashboard(), ModerationDecisionInput, useModerationDecision(), useOpenReportsCount(), useReports(), applyModerationAction(), getReport() (+4 more)

### Community 89 - "next"
Cohesion: 0.08
Nodes (17): metadata, SKELETON_KEYS, AdminDocumentEditPageProps, metadata, metadata, metadata, metadata, AdminSearchContent() (+9 more)

### Community 90 - "admin-settings-content.tsx"
Cohesion: 0.09
Nodes (19): AdminSettingsContent(), ConfigurationSection(), Section, SECTIONS, SecuritySection(), metadata, INITIAL_NOTIFICATIONS, ProfileSettings() (+11 more)

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.15
Nodes (9): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), SearchResultsHeader(), useProfileDocumentBulkAction(), listAllPages() (+1 more)

### Community 93 - "apiFetch"
Cohesion: 0.16
Nodes (29): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+21 more)

### Community 95 - "cn"
Cohesion: 0.11
Nodes (28): AdminFloatingControls(), AdminDocumentsSearch, MobileFilterRow(), SearchFiltersProps, SheetOptions, DocumentActionBar(), DetailsStep(), TypeFilterRow() (+20 more)

### Community 106 - "routes.ts"
Cohesion: 0.10
Nodes (19): AdminAccess(), AuthMobileTopBar(), CharterContent(), COMMITMENTS, SANCTIONS, metadata, NewDocumentFlow(), metadata (+11 more)

## Knowledge Gaps
- **499 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+494 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 671 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin/moderation/[id]/page.tsx`, `admin-users-content.tsx`, `utils.ts`, `use-documents-search.ts`, `web/package.json`, `api.ts`, `lucide-react`, `entity-dialog.tsx`, `container.tsx`, `pdf-viewer.tsx`, `document-card.tsx`, `ue-documents-content.tsx`, `onboarding-flow.tsx`, `button.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `filiere-detail-content.tsx`, `admin-documents-content.tsx`, `api/documents.ts`, `documents-content.tsx`, `admin-audit-content.tsx`, `document-detail-page.tsx`, `public-profile-content.tsx`, `use-new-document-flow.ts`, `use-admin-documents-search.ts`, `profile-skeleton.tsx`, `confirm-dialog.tsx`, `app/layout.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `moderation.ts`, `profil/page.tsx`, `admin-sidebar.tsx`, `moderation-content.tsx`, `next`, `admin-settings-content.tsx`, `profile-document-grid.tsx`, `cn`, `routes.ts`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `utils.ts`, `lucide-react`, `container.tsx`, `pdf-viewer.tsx`, `document-card.tsx`, `ue-documents-content.tsx`, `onboarding-flow.tsx`, `button.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `edit-profile-content.tsx`, `filiere-detail-content.tsx`, `admin-documents-content.tsx`, `documents-content.tsx`, `admin-audit-content.tsx`, `use-new-document-flow.ts`, `profile-content.tsx`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `moderation.ts`, `react`, `admin-sidebar.tsx`, `document-detail.ts`, `next`, `admin-settings-content.tsx`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `admin/moderation/[id]/page.tsx`, `use-documents-search.ts`, `web/package.json`, `container.tsx`, `ue-documents-content.tsx`, `onboarding-flow.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `edit-profile-content.tsx`, `filiere-detail-content.tsx`, `documents-content.tsx`, `admin-audit-content.tsx`, `profile-skeleton.tsx`, `profile-content.tsx`, `confirm-dialog.tsx`, `app/layout.tsx`, `moderation.ts`, `react`, `profil/page.tsx`, `favorites-content.tsx`, `admin-sidebar.tsx`, `moderation-content.tsx`, `document-detail.ts`, `lib/profile.ts`, `admin-settings-content.tsx`, `profile-document-grid.tsx`, `routes.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _499 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/admin-academic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12477718360071301 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1036036036036036 - nodes in this community are weakly interconnected._