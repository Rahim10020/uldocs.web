# Graph Report - uldocs  (2026-12-01)

## Corpus Check
- 368 files · ~122,437 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1850 nodes · 5497 edges · 103 communities (87 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e17320e5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-tree-content.tsx
- mocks/admin-academic.ts
- report-detail-content.tsx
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
- react
- lucide-react
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- container.tsx
- category-section.tsx
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- public-profile-content.tsx
- uldocs
- admin-academic-tree.ts
- Product Brief : UL Docs
- withNextPath
- scripts
- skeleton.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- auth-schemas.ts
- web/AGENTS.md
- next
- api.ts
- Backlog MVP — ce qu'il reste à faire
- login-form.tsx
- api/documents.ts
- cn
- forgot-password-screen.tsx
- mocks/admin.ts
- profile-document-grid.tsx
- profile-tabs.tsx
- query-keys.ts
- use-new-document-flow.ts
- format.ts
- document-detail-page.tsx
- queryKeys
- edit-profile-content.tsx
- src/index.ts
- use-profile-documents.ts
- academic-content.test.ts
- footer.tsx
- edit-document-content.tsx
- admin/moderation/[id]/page.tsx
- lib/profile.ts
- use-favorite-document.ts
- ue-documents-content.tsx
- moderation-content.tsx
- filiere-detail-content.tsx
- charter-content.tsx
- auth-modal.tsx
- academic-navigation.ts
- academic-labels.ts
- profil/[id]/page.tsx
- filieres/[id]/page.tsx
- recherche/page.tsx
- mocks/academic.ts
- RegisterScreen
- app/layout.tsx
- routes.ts
- admin-page-guard.tsx
- profil/page.tsx
- ProfileDocumentGrid
- AuthSelect
- document-card.tsx
- filiere-filters.tsx
- search-filters.tsx
- register-screen.tsx
- use-document-reaction.ts
- server.ts
- use-download-document.ts
- profile.test.ts
- categories/page.tsx
- favoris/page.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 135 edges
2. `react` - 97 edges
3. `lucide-react` - 88 edges
4. `mockRequest()` - 69 edges
5. `routes` - 66 edges
6. `apiFetch()` - 48 edges
7. `next` - 47 edges
8. `ApiError` - 44 edges
9. `useSession()` - 42 edges
10. `@tanstack/react-query` - 36 edges

## Surprising Connections (you probably didn't know these)
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts
- `TabLink()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/profil/components/profile-tabs.tsx → apps/web/lib/utils.ts
- `GridContent()` --calls--> `cn()`  [EXTRACTED]
  apps/web/components/shared/document-card.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (103 total, 7 thin omitted)

### Community 0 - "admin-tree-content.tsx"
Cohesion: 0.12
Nodes (24): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+16 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "report-detail-content.tsx"
Cohesion: 0.06
Nodes (59): ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail() (+51 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (30): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+22 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.08
Nodes (39): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+31 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "useSession"
Cohesion: 0.20
Nodes (14): UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, DesktopAccountMenu(), HeaderSearch(), HeaderShell() (+6 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (22): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+14 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.18
Nodes (23): DocumentsContent(), DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch() (+15 more)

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

### Community 14 - "react"
Cohesion: 0.11
Nodes (20): DocumentOptionsSheet(), DocumentReaction(), ReactionVariant, VOTES, DocumentReportDialog(), getFocusableElements(), handleKeyDown(), INITIAL_NOTIFICATIONS (+12 more)

### Community 15 - "lucide-react"
Cohesion: 0.13
Nodes (15): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentShareButton(), ShareVariant, DocumentOwnerMenu(), DocumentOwnerMenuProps (+7 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.09
Nodes (40): request(), getUeContext(), createMockDocument(), updateMockDocument(), delay(), mockRequest(), parseAdminSearchParams(), parseAdminStatsPeriod() (+32 more)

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
Cohesion: 0.16
Nodes (9): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), ConfirmCancelDialog(), NewDocumentForm(), AccordionItem (+1 more)

### Community 24 - "category-section.tsx"
Cohesion: 0.20
Nodes (10): CategoryCard(), CategoryCardSkeleton(), ICONS, CategorySection(), FEATURED_FACULTY_CODES, DocumentCardSkeleton(), DocumentSection(), DocumentSectionProps (+2 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.31
Nodes (8): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VoteDocument, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.12
Nodes (34): ApiError, resetMockAdminState(), getMockDocument(), resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction() (+26 more)

### Community 28 - "public-profile-content.tsx"
Cohesion: 0.20
Nodes (12): DocumentsQuery, PublicProfileContent(), PublicProfileView(), PublicProfileDocuments(), usePublicProfileSummary(), usePublicUserProfile(), usePublicUserDocuments(), getPublicUserProfile() (+4 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (31): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+23 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "withNextPath"
Cohesion: 0.15
Nodes (10): LoginForm(), RegisterForm(), NewDocumentFlow(), metadata, ModerationAccess(), ProfileLocked(), toggle(), useLogin() (+2 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "skeleton.tsx"
Cohesion: 0.17
Nodes (6): metadata, SKELETON_KEYS, SIMILAR_SKELETON_KEYS, metadata, PROFILE_STAT_SKELETON_KEYS, Skeleton()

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

### Community 40 - "auth-schemas.ts"
Cohesion: 0.27
Nodes (8): emailSchema, ForgotPasswordFormValues, forgotPasswordSchema, LoginFormValues, loginSchema, passwordSchema, RegisterFormValues, registerSchema

### Community 42 - "next"
Cohesion: 0.24
Nodes (6): LoginScreen(), useNextPath(), AUTH_PATHS, getSafeNextPath(), nextConfig, next

### Community 43 - "api.ts"
Cohesion: 0.11
Nodes (41): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+33 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "login-form.tsx"
Cohesion: 0.32
Nodes (8): AuthLink(), FloatingInput, FloatingInputProps, PasswordInput, PasswordInputProps, AuthMode, RegisterStage, react-hook-form

### Community 49 - "api/documents.ts"
Cohesion: 0.19
Nodes (13): BulkAction, useReportDocument(), UpdateDocumentVariables, useUpdateDocument(), deleteDocument(), getDocument(), listDocuments(), reportDocument() (+5 more)

### Community 50 - "cn"
Cohesion: 0.09
Nodes (25): AdminFloatingControls(), PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PdfToolbar(), PAGE_WIDTH_CLASS, pageElementId() (+17 more)

### Community 51 - "forgot-password-screen.tsx"
Cohesion: 0.39
Nodes (3): ForgotPasswordScreen(), useForgotPassword(), forgotPassword()

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (28): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+20 more)

### Community 58 - "profile-document-grid.tsx"
Cohesion: 0.13
Nodes (12): EmptyResults(), SUGGESTIONS, PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, getPageItems(), PageItem, SearchPagination(), SearchResultsHeader() (+4 more)

### Community 60 - "profile-tabs.tsx"
Cohesion: 0.19
Nodes (7): ProfileSettings(), ProfileTabs(), TabLink(), MyDocumentsPage(), ProfileSettingsPage(), ProfileTab, profileTabHref()

### Community 61 - "query-keys.ts"
Cohesion: 0.23
Nodes (14): UpdateAdminUserVariables, useAdminUserUpdate(), getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser() (+6 more)

### Community 62 - "use-new-document-flow.ts"
Cohesion: 0.05
Nodes (49): ClassificationStep(), UploadStep(), getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDefaultValues(), mergeCreated() (+41 more)

### Community 63 - "format.ts"
Cohesion: 0.08
Nodes (39): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone (+31 more)

### Community 64 - "document-detail-page.tsx"
Cohesion: 0.06
Nodes (36): DocumentDetailPage(), DocumentDetailSkeleton(), DocumentMobileBar(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, vote(), DocumentTop() (+28 more)

### Community 65 - "queryKeys"
Cohesion: 0.23
Nodes (12): ModerationDashboard(), ModerationDecisionInput, useModerationDecision(), useOpenReportsCount(), useReports(), applyModerationAction(), getReport(), listReports() (+4 more)

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.16
Nodes (12): EditDocumentForm(), EditProfileContent(), EditProfilePanel(), metadata, AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions() (+4 more)

### Community 67 - "src/index.ts"
Cohesion: 0.23
Nodes (9): EditProfileForm(), useRegister(), useUpdateProfile(), getMe(), getSession(), register(), updateProfile(), endpoints (+1 more)

### Community 68 - "use-profile-documents.ts"
Cohesion: 0.35
Nodes (8): useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), listFavoriteDocuments(), listMyDocuments(), PROFILE_PAGE_SIZE

### Community 69 - "academic-content.test.ts"
Cohesion: 0.33
Nodes (8): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres, ues

### Community 70 - "footer.tsx"
Cohesion: 0.24
Nodes (4): Footer(), Header(), FOOTER_LINKS, MOBILE_NAV_LINKS

### Community 71 - "edit-document-content.tsx"
Cohesion: 0.19
Nodes (8): EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps, DOCUMENT_DESCRIPTION_MAX_LENGTH, DOCUMENT_TITLE_MAX_LENGTH, documentEditSchema, DocumentEditValues, toDocumentUpdatePayload()

### Community 72 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 73 - "lib/profile.ts"
Cohesion: 0.22
Nodes (13): BADGE_ICONS, ProfileBadges(), ProfileDetails(), useProfileSummary(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge, ProfileBadgeIcon (+5 more)

### Community 74 - "use-favorite-document.ts"
Cohesion: 0.33
Nodes (8): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite(), DocumentListItem

### Community 75 - "ue-documents-content.tsx"
Cohesion: 0.20
Nodes (9): UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, AcademicPageHeaderSkeleton(), DocumentResults(), DocumentResultsSkeleton() (+1 more)

### Community 76 - "moderation-content.tsx"
Cohesion: 0.23
Nodes (5): metadata, ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata

### Community 77 - "filiere-detail-content.tsx"
Cohesion: 0.16
Nodes (15): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SKELETON_KEYS, AcademicNotFound(), ErrorPanel() (+7 more)

### Community 78 - "charter-content.tsx"
Cohesion: 0.33
Nodes (4): CharterContent(), COMMITMENTS, SANCTIONS, metadata

### Community 80 - "academic-navigation.ts"
Cohesion: 0.17
Nodes (17): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+9 more)

### Community 81 - "academic-labels.ts"
Cohesion: 0.11
Nodes (23): EntityDialog(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS, NODE_KIND_PLURAL_LABELS (+15 more)

### Community 82 - "profil/[id]/page.tsx"
Cohesion: 0.33
Nodes (4): ProfileSkeleton(), PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 83 - "filieres/[id]/page.tsx"
Cohesion: 0.33
Nodes (3): FiliereDetailSkeleton(), FilierePageProps, metadata

### Community 84 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 85 - "mocks/academic.ts"
Cohesion: 0.12
Nodes (18): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+10 more)

### Community 87 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 88 - "routes.ts"
Cohesion: 0.08
Nodes (27): AdminHeader(), AdminHeaderSearch(), AdminMobileMenu(), AdminNotifications(), AdminShell(), AdminSidebar(), instant, FavoritesList() (+19 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.18
Nodes (7): metadata, metadata, metadata, AdminAccess(), AdminPageGuard(), AdminPlaceholder(), AdminShellSkeleton()

### Community 90 - "profil/page.tsx"
Cohesion: 0.32
Nodes (5): ProfileContent(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 92 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 93 - "document-card.tsx"
Cohesion: 0.18
Nodes (12): DocumentCardAction(), CardVariant, DocumentCardProps, GridContent(), DocumentStatusBadge(), STATUS_STYLES, UploadedDocumentCard(), FormatBadge() (+4 more)

### Community 94 - "filiere-filters.tsx"
Cohesion: 0.70
Nodes (4): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre()

### Community 95 - "search-filters.tsx"
Cohesion: 0.11
Nodes (18): CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, SearchFiltersProps, SheetOptions, TypeFilterRow(), TypeChip(), UeTypeChips() (+10 more)

### Community 96 - "register-screen.tsx"
Cohesion: 0.13
Nodes (17): AdminAccountMenu(), AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), OnboardingFlow(), handleContinue() (+9 more)

### Community 97 - "use-document-reaction.ts"
Cohesion: 0.60
Nodes (4): ReactionVariables, useDocumentReaction(), setDocumentReaction(), applyReaction()

### Community 99 - "use-download-document.ts"
Cohesion: 0.60
Nodes (4): DownloadVariables, saveFile(), useDownloadDocument(), downloadDocument()

### Community 100 - "profile.test.ts"
Cohesion: 0.50
Nodes (3): EditProfileFormValues, editProfileSchema, zod

## Knowledge Gaps
- **479 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+474 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 633 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin-tree-content.tsx`, `report-detail-content.tsx`, `admin-users-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `lucide-react`, `container.tsx`, `category-section.tsx`, `public-profile-content.tsx`, `admin-academic-tree.ts`, `skeleton.tsx`, `next`, `login-form.tsx`, `api/documents.ts`, `cn`, `forgot-password-screen.tsx`, `profile-document-grid.tsx`, `use-new-document-flow.ts`, `format.ts`, `document-detail-page.tsx`, `use-profile-documents.ts`, `footer.tsx`, `edit-document-content.tsx`, `admin/moderation/[id]/page.tsx`, `ue-documents-content.tsx`, `moderation-content.tsx`, `filiere-detail-content.tsx`, `auth-modal.tsx`, `academic-navigation.ts`, `profil/[id]/page.tsx`, `filieres/[id]/page.tsx`, `recherche/page.tsx`, `app/layout.tsx`, `routes.ts`, `admin-page-guard.tsx`, `profil/page.tsx`, `search-filters.tsx`, `register-screen.tsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `admin-tree-content.tsx`, `report-detail-content.tsx`, `admin-users-content.tsx`, `react`, `lucide-react`, `container.tsx`, `category-section.tsx`, `admin-academic-tree.ts`, `skeleton.tsx`, `login-form.tsx`, `profile-document-grid.tsx`, `profile-tabs.tsx`, `use-new-document-flow.ts`, `format.ts`, `document-detail-page.tsx`, `edit-profile-content.tsx`, `edit-document-content.tsx`, `ue-documents-content.tsx`, `filiere-detail-content.tsx`, `routes.ts`, `AuthSelect`, `document-card.tsx`, `search-filters.tsx`, `register-screen.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `report-detail-content.tsx`, `admin-users-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `admin-academic-tree.ts`, `withNextPath`, `skeleton.tsx`, `login-form.tsx`, `cn`, `profile-document-grid.tsx`, `profile-tabs.tsx`, `format.ts`, `document-detail-page.tsx`, `edit-profile-content.tsx`, `admin/moderation/[id]/page.tsx`, `lib/profile.ts`, `ue-documents-content.tsx`, `moderation-content.tsx`, `filiere-detail-content.tsx`, `charter-content.tsx`, `academic-navigation.ts`, `profil/[id]/page.tsx`, `filieres/[id]/page.tsx`, `recherche/page.tsx`, `app/layout.tsx`, `routes.ts`, `admin-page-guard.tsx`, `profil/page.tsx`, `register-screen.tsx`, `categories/page.tsx`, `favoris/page.tsx`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _479 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `admin-tree-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11596638655462185 - nodes in this community are weakly interconnected._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0578386605783866 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09982174688057041 - nodes in this community are weakly interconnected._