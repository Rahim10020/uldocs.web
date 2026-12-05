# Graph Report - uldocs  (2026-12-05)

## Corpus Check
- 410 files · ~133,369 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2053 nodes · 6246 edges · 89 communities (78 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `95f04e41`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- mocks/admin-academic.ts
- lib/reports.ts
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- mobile-menu.tsx
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- entities.ts
- cn
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- admin-settings-content.tsx
- utils.ts
- devDependencies
- routes/documents.ts
- ApiError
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
- entity-dialog.tsx
- web/AGENTS.md
- document-labels.ts
- lucide-react
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- admin-academic-tree.ts
- ue-documents-content.tsx
- mocks/admin.ts
- admin-documents-content.tsx
- useAcademicTree
- admin-audit-content.tsx
- academic-navigation.ts
- lib/profile.ts
- errors.ts
- use-new-document-flow.ts
- button.tsx
- action-menu.tsx
- app/layout.tsx
- edit-document-content.tsx
- admin-tree-content.tsx
- api.ts
- @tanstack/react-query
- next
- contribute-link.tsx
- useSession
- documents-content.tsx
- document-detail.ts
- src/index.ts
- moderation-content.tsx
- admin-page-guard.tsx
- DocumentListItem
- use-profile-documents.ts
- report-detail-content.tsx
- search-filters.tsx
- favorites-content.tsx
- server.ts
- academic-content.test.ts
- filieres/[id]/page.tsx
- api/documents.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 158 edges
2. `react` - 115 edges
3. `lucide-react` - 92 edges
4. `mockRequest()` - 75 edges
5. `routes` - 75 edges
6. `apiFetch()` - 60 edges
7. `ApiError` - 56 edges
8. `next` - 54 edges
9. `useSession()` - 44 edges
10. `@tanstack/react-query` - 42 edges

## Surprising Connections (you probably didn't know these)
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `SecuritySection()` --indirect_call--> `changePassword()`  [INFERRED]
  apps/web/app/(admin)/admin/parametres/components/admin-settings-content.tsx → apps/web/lib/api/auth.ts
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (89 total, 2 thin omitted)

### Community 0 - "react"
Cohesion: 0.10
Nodes (13): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps, Footer(), FooterLinks() (+5 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.09
Nodes (32): DocumentReportDialog(), getFocusableElements(), handleKeyDown(), ModerationFilters(), ModerationFiltersProps, ReportDecisionSummary(), ModerationDecisionInput, useModerationDecision() (+24 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (31): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+23 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.08
Nodes (47): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+39 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "mobile-menu.tsx"
Cohesion: 0.16
Nodes (17): AdminMobileMenu(), DocumentOptionsSheet(), DesktopAccountMenu(), FilterSheet(), MobileMenu(), ProblemReportDialog(), Modal(), UserAvatar() (+9 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (26): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+18 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.21
Nodes (17): DocumentsContent(), DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch() (+9 more)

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

### Community 14 - "entities.ts"
Cohesion: 0.18
Nodes (10): Document, Enseignant, Faculte, Filiere, ModerationAction, Niveau, Semestre, Tag (+2 more)

### Community 15 - "cn"
Cohesion: 0.17
Nodes (16): AdminFloatingControls(), DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentShareButton(), ShareVariant (+8 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.07
Nodes (53): getUeContext(), updateMockAdminUser(), createMockDocument(), updateMockDocument(), delay(), mockRequest(), parseAdminSearchParams(), parseAdminStatsPeriod() (+45 more)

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

### Community 23 - "admin-settings-content.tsx"
Cohesion: 0.06
Nodes (27): AdminSettingsContent(), ConfigurationSection(), Section, SECTIONS, SecuritySection(), AdminTwoFactorSetup(), OtpCodeInput(), SetupStep (+19 more)

### Community 24 - "utils.ts"
Cohesion: 0.15
Nodes (14): FAQ_ITEMS, FaqSection(), MobileFilterRow(), TypeChip(), UeTypeChips(), CategoryCard(), CategoryCardSkeleton(), ICONS (+6 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "ApiError"
Cohesion: 0.12
Nodes (35): ApiError, resetMockAdminState(), getMockDocument(), resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction() (+27 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.09
Nodes (19): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PageStepper(), commit(), PdfToolbar(), PAGE_WIDTH_CLASS (+11 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "problem-report-form.tsx"
Cohesion: 0.13
Nodes (21): ProblemReportForm(), ProblemReportFormProps, useSubmitProblemReport(), submitProblemReport(), getMockProblemReports(), problemReports, resetMockProblemReports(), submitMockProblemReport() (+13 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.10
Nodes (22): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+14 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-detail-page.tsx"
Cohesion: 0.07
Nodes (23): DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments() (+15 more)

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

### Community 40 - "entity-dialog.tsx"
Cohesion: 0.13
Nodes (20): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS (+12 more)

### Community 42 - "document-labels.ts"
Cohesion: 0.47
Nodes (4): STATUS_STYLES, STATUT_DOCUMENT_LABELS, TRI_DOCUMENT_LABELS, StatutDocument

### Community 43 - "lucide-react"
Cohesion: 0.15
Nodes (16): AdminAccountMenu(), AdminHeaderSearch(), AdminNotifications(), AdminSidebar(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, HeaderSearch() (+8 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.05
Nodes (42): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthLink(), AuthMobileTopBar(), AuthModal(), ForgotPasswordScreen() (+34 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (30): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+22 more)

### Community 51 - "ue-documents-content.tsx"
Cohesion: 0.15
Nodes (16): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SKELETON_KEYS, AcademicNotFound(), ErrorPanel() (+8 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (27): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+19 more)

### Community 60 - "admin-documents-content.tsx"
Cohesion: 0.14
Nodes (19): AdminDocumentsContent(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar() (+11 more)

### Community 62 - "useAcademicTree"
Cohesion: 0.25
Nodes (8): Hero(), HomeContent(), CategorySection(), DocumentSection(), DocumentSectionProps, useAcademicTree(), useDocuments(), getAcademicTree()

### Community 63 - "admin-audit-content.tsx"
Cohesion: 0.07
Nodes (49): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone (+41 more)

### Community 64 - "academic-navigation.ts"
Cohesion: 0.17
Nodes (17): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+9 more)

### Community 65 - "lib/profile.ts"
Cohesion: 0.12
Nodes (22): BADGE_ICONS, ProfileBadges(), DocumentsQuery, PublicProfileContent(), PublicProfileView(), PublicProfileDocuments(), useProfileSummary(), usePublicProfileSummary() (+14 more)

### Community 68 - "errors.ts"
Cohesion: 0.16
Nodes (15): DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), cancelMockTwoFactorSetup(), createMockTwoFactorSetup(), DEMO_RECOVERY_CODES, getMockTwoFactorStatus(), pendingSetups (+7 more)

### Community 69 - "use-new-document-flow.ts"
Cohesion: 0.05
Nodes (50): ContributeSection(), NewDocumentForm(), UploadStep(), getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDefaultValues() (+42 more)

### Community 72 - "button.tsx"
Cohesion: 0.08
Nodes (28): RegisterSuccess(), ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, ConfirmDialog() (+20 more)

### Community 73 - "action-menu.tsx"
Cohesion: 0.22
Nodes (7): ActionMenu(), ActionMenuProps, DesktopItem(), ItemIcon(), itemStyles(), MobileItem(), react-dom

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.06
Nodes (38): DocumentDetailPage(), DocumentEditContext, EditDocumentContent(), EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps, EditProfileContent() (+30 more)

### Community 76 - "admin-tree-content.tsx"
Cohesion: 0.12
Nodes (24): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+16 more)

### Community 77 - "api.ts"
Cohesion: 0.11
Nodes (41): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+33 more)

### Community 78 - "@tanstack/react-query"
Cohesion: 0.16
Nodes (17): ReportDetail(), UpdateAdminUserVariables, useReport(), useReports(), useSimilarDocuments(), logout(), apiFetchPaginated(), getDocument() (+9 more)

### Community 79 - "next"
Cohesion: 0.12
Nodes (16): metadata, ProfileContent(), ProfileDetails(), PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), ProfileTabContent(), PublicProfileRoute(), metadata (+8 more)

### Community 80 - "contribute-link.tsx"
Cohesion: 0.18
Nodes (10): CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+2 more)

### Community 83 - "useSession"
Cohesion: 0.15
Nodes (10): AdminHeader(), AdminShell(), instant, NewDocumentFlow(), metadata, ModerationAccess(), ProfileLocked(), useSession() (+2 more)

### Community 84 - "documents-content.tsx"
Cohesion: 0.16
Nodes (11): EmptyResults(), SUGGESTIONS, DocumentResults(), DocumentResultsSkeleton(), getPageItems(), PageItem, SearchPagination(), SearchResultsHeader() (+3 more)

### Community 85 - "document-detail.ts"
Cohesion: 0.11
Nodes (27): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), ProfileStats(), ProfileStatsProps, DownloadsMeta() (+19 more)

### Community 87 - "src/index.ts"
Cohesion: 0.12
Nodes (17): INITIAL_NOTIFICATIONS, ProfileSettings(), EditProfileForm(), useLogin(), useRegister(), useUpdateProfile(), changePassword(), deleteMyAccount() (+9 more)

### Community 88 - "moderation-content.tsx"
Cohesion: 0.18
Nodes (9): metadata, ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useOpenReportsCount(), useReportsSearch() (+1 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.08
Nodes (14): metadata, SKELETON_KEYS, AdminDocumentEditPageProps, metadata, metadata, metadata, metadata, AdminSearchContent() (+6 more)

### Community 90 - "DocumentListItem"
Cohesion: 0.23
Nodes (6): AdminDocumentMenu(), DocumentOwnerMenu(), DocumentOwnerMenuProps, ActionMenuItem, useDeleteDocument(), DocumentListItem

### Community 91 - "use-profile-documents.ts"
Cohesion: 0.15
Nodes (12): ProfileDocumentGrid(), ProfileTabs(), TabLink(), useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments() (+4 more)

### Community 93 - "report-detail-content.tsx"
Cohesion: 0.15
Nodes (21): ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationDecisionForm(), ReportDetailError(), ReportDetailView(), SearchListContent(), UploadedDocumentCard() (+13 more)

### Community 95 - "search-filters.tsx"
Cohesion: 0.09
Nodes (22): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, SearchFilters(), SearchFiltersProps, SheetOptions (+14 more)

### Community 97 - "favorites-content.tsx"
Cohesion: 0.24
Nodes (4): FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata

### Community 99 - "academic-content.test.ts"
Cohesion: 0.15
Nodes (13): UeDocumentsContent(), UeDocumentsSkeleton(), MatierePageProps, metadata, FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFiliereDescription() (+5 more)

### Community 100 - "filieres/[id]/page.tsx"
Cohesion: 0.33
Nodes (3): FiliereDetailSkeleton(), FilierePageProps, metadata

### Community 103 - "api/documents.ts"
Cohesion: 0.14
Nodes (18): useAdminDocumentBulkDelete(), DownloadVariables, saveFile(), useDownloadDocument(), DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites() (+10 more)

## Knowledge Gaps
- **512 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+507 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 696 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `lib/reports.ts`, `admin-users-content.tsx`, `mobile-menu.tsx`, `use-documents-search.ts`, `web/package.json`, `cn`, `admin-settings-content.tsx`, `utils.ts`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `document-detail-page.tsx`, `entity-dialog.tsx`, `lucide-react`, `register-screen.tsx`, `admin-academic-tree.ts`, `ue-documents-content.tsx`, `admin-documents-content.tsx`, `admin-audit-content.tsx`, `academic-navigation.ts`, `lib/profile.ts`, `use-new-document-flow.ts`, `button.tsx`, `action-menu.tsx`, `app/layout.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `@tanstack/react-query`, `next`, `contribute-link.tsx`, `useSession`, `documents-content.tsx`, `src/index.ts`, `moderation-content.tsx`, `admin-page-guard.tsx`, `DocumentListItem`, `use-profile-documents.ts`, `report-detail-content.tsx`, `search-filters.tsx`, `academic-content.test.ts`, `filieres/[id]/page.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `react`, `lib/reports.ts`, `mobile-menu.tsx`, `admin-settings-content.tsx`, `utils.ts`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `document-detail-page.tsx`, `document-labels.ts`, `lucide-react`, `register-screen.tsx`, `admin-academic-tree.ts`, `ue-documents-content.tsx`, `admin-documents-content.tsx`, `admin-audit-content.tsx`, `use-new-document-flow.ts`, `button.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `next`, `documents-content.tsx`, `document-detail.ts`, `use-profile-documents.ts`, `report-detail-content.tsx`, `search-filters.tsx`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `react`, `use-documents-search.ts`, `web/package.json`, `admin-settings-content.tsx`, `document-detail-page.tsx`, `lucide-react`, `register-screen.tsx`, `admin-academic-tree.ts`, `ue-documents-content.tsx`, `admin-audit-content.tsx`, `academic-navigation.ts`, `lib/profile.ts`, `button.tsx`, `action-menu.tsx`, `app/layout.tsx`, `edit-document-content.tsx`, `contribute-link.tsx`, `useSession`, `document-detail.ts`, `moderation-content.tsx`, `admin-page-guard.tsx`, `use-profile-documents.ts`, `report-detail-content.tsx`, `search-filters.tsx`, `favorites-content.tsx`, `academic-content.test.ts`, `filieres/[id]/page.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _512 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.0967741935483871 - nodes in this community are weakly interconnected._
- **Should `lib/reports.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09230769230769231 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0957983193277311 - nodes in this community are weakly interconnected._