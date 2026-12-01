# Graph Report - uldocs  (2026-12-01)

## Corpus Check
- 368 files · ~122,314 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1850 nodes · 5495 edges · 88 communities (75 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `120cee36`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-tree-content.tsx
- mocks/admin-academic.ts
- report-detail-content.tsx
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- document-detail-page.tsx
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- lucide-react
- document-options-sheet.tsx
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- container.tsx
- useAcademicTree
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
- login-screen.tsx
- api.ts
- Backlog MVP — ce qu'il reste à faire
- forgot-password-screen.tsx
- src/index.ts
- mocks/users.ts
- ForgotPasswordScreen
- mocks/admin.ts
- lib/profile.ts
- use-new-document-flow.ts
- format.ts
- pdf-viewer.tsx
- edit-profile-content.tsx
- academic-content.test.ts
- edit-document-content.tsx
- admin/moderation/[id]/page.tsx
- profile-content.tsx
- ue-documents-content.tsx
- moderation-content.tsx
- filiere-detail-content.tsx
- RegisterScreen
- academic-navigation.ts
- academic-labels.ts
- recherche/page.tsx
- mocks/academic.ts
- next
- routes.ts
- admin-page-guard.tsx
- profil/page.tsx
- ProfileDocumentGrid
- AuthSelect
- document-card.tsx
- filiere-filters.tsx
- cn
- OnboardingFlow
- server.ts
- document-detail-skeleton.tsx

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
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `TabLink()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/profil/components/profile-tabs.tsx → apps/web/lib/utils.ts
- `GridContent()` --calls--> `cn()`  [EXTRACTED]
  apps/web/components/shared/document-card.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (88 total, 4 thin omitted)

### Community 0 - "admin-tree-content.tsx"
Cohesion: 0.12
Nodes (24): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+16 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "report-detail-content.tsx"
Cohesion: 0.08
Nodes (45): ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail() (+37 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.12
Nodes (25): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+17 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.06
Nodes (52): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+44 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "document-detail-page.tsx"
Cohesion: 0.11
Nodes (19): AdminHeader(), AdminShell(), instant, DocumentDetailPage(), DocumentReportDialog(), getFocusableElements(), handleKeyDown(), EditDocumentContent() (+11 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (22): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+14 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.19
Nodes (22): DocumentSection(), DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch() (+14 more)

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

### Community 14 - "lucide-react"
Cohesion: 0.07
Nodes (29): RegisterSuccess(), SUGGESTIONS, FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata, PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState (+21 more)

### Community 15 - "document-options-sheet.tsx"
Cohesion: 0.18
Nodes (11): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant (+3 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.15
Nodes (35): request(), ApiError, getUeContext(), listMockAudit(), updateMockAdminUser(), createMockDocument(), deleteMockDocument(), listMockFavoriteDocuments() (+27 more)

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
Nodes (8): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), AccordionItem, Container(), SectionHeading()

### Community 24 - "useAcademicTree"
Cohesion: 0.15
Nodes (14): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, EditDocumentPanel(), CategoryCard(), CategoryCardSkeleton() (+6 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.31
Nodes (8): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VoteDocument, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.12
Nodes (33): resetMockAdminState(), getMockDocument(), MOCK_DOCUMENTS, resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction() (+25 more)

### Community 28 - "public-profile-content.tsx"
Cohesion: 0.13
Nodes (14): DocumentsQuery, ProfileStats(), ProfileStatsProps, PublicProfileContent(), PublicProfileView(), PublicProfileDocuments(), PublicProfileRoute(), metadata (+6 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (30): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+22 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "withNextPath"
Cohesion: 0.22
Nodes (8): LoginForm(), RegisterForm(), ModerationAccess(), ProfileLocked(), toggle(), AUTH_PATHS, getSafeNextPath(), withNextPath()

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "skeleton.tsx"
Cohesion: 0.27
Nodes (3): metadata, PROFILE_STAT_SKELETON_KEYS, Skeleton()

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

### Community 43 - "api.ts"
Cohesion: 0.11
Nodes (41): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+33 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.34
Nodes (8): AuthLink(), FloatingInput, FloatingInputProps, PasswordInput, PasswordInputProps, AuthMode, RegisterStage, react-hook-form

### Community 49 - "src/index.ts"
Cohesion: 0.05
Nodes (79): ModerationDashboard(), EditProfileForm(), UpdateAdminUserVariables, useAdminUserUpdate(), ReactionVariables, useDocumentReaction(), DownloadVariables, saveFile() (+71 more)

### Community 50 - "mocks/users.ts"
Cohesion: 0.12
Nodes (14): analyses, anglais, CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser(), informatique (+6 more)

### Community 51 - "ForgotPasswordScreen"
Cohesion: 0.33
Nodes (3): ForgotPasswordScreen(), useForgotPassword(), forgotPassword()

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (25): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+17 more)

### Community 60 - "lib/profile.ts"
Cohesion: 0.16
Nodes (12): ProfileSettings(), ProfileTabs(), TabLink(), MyDocumentsPage(), ProfileSettingsPage(), buildPublicProfileBadges(), filterProfileDocuments(), formatProfileAcademic() (+4 more)

### Community 62 - "use-new-document-flow.ts"
Cohesion: 0.05
Nodes (49): ClassificationStep(), ConfirmCancelDialog(), NewDocumentForm(), UploadStep(), getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments() (+41 more)

### Community 63 - "format.ts"
Cohesion: 0.09
Nodes (35): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone (+27 more)

### Community 64 - "pdf-viewer.tsx"
Cohesion: 0.06
Nodes (36): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop() (+28 more)

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.13
Nodes (15): EditDocumentForm(), EditProfileContent(), EditProfilePanel(), metadata, AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions() (+7 more)

### Community 69 - "academic-content.test.ts"
Cohesion: 0.33
Nodes (8): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), UE_DESCRIPTIONS, filieres, ues

### Community 71 - "edit-document-content.tsx"
Cohesion: 0.21
Nodes (7): EditDocumentSkeleton(), EditDocumentPageProps, DOCUMENT_DESCRIPTION_MAX_LENGTH, DOCUMENT_TITLE_MAX_LENGTH, documentEditSchema, DocumentEditValues, toDocumentUpdatePayload()

### Community 72 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 73 - "profile-content.tsx"
Cohesion: 0.19
Nodes (12): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, useProfileSummary(), PROFILE_BADGES (+4 more)

### Community 75 - "ue-documents-content.tsx"
Cohesion: 0.12
Nodes (17): DocumentsContent(), EmptyResults(), UeDocumentsContent(), UeDocumentsSkeleton(), UeDocumentsEmpty(), UeFilters(), MatierePageProps, metadata (+9 more)

### Community 76 - "moderation-content.tsx"
Cohesion: 0.23
Nodes (5): metadata, ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata

### Community 77 - "filiere-detail-content.tsx"
Cohesion: 0.15
Nodes (15): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SKELETON_KEYS, AcademicNotFound(), ErrorPanel() (+7 more)

### Community 79 - "RegisterScreen"
Cohesion: 0.21
Nodes (3): AuthModal(), RegisterScreen(), useAppShellInert()

### Community 80 - "academic-navigation.ts"
Cohesion: 0.12
Nodes (20): FiliereDetailContent(), FiliereDetailSkeleton(), FilierePageProps, metadata, useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre (+12 more)

### Community 81 - "academic-labels.ts"
Cohesion: 0.13
Nodes (20): EntityDialog(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+12 more)

### Community 84 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 85 - "mocks/academic.ts"
Cohesion: 0.10
Nodes (22): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+14 more)

### Community 87 - "next"
Cohesion: 0.17
Nodes (7): metadata, satoshi, NewDocumentFlow(), metadata, Providers(), nextConfig, next

### Community 88 - "routes.ts"
Cohesion: 0.08
Nodes (33): AdminAccountMenu(), AdminHeaderSearch(), AdminMobileMenu(), AdminNotifications(), AdminSidebar(), CharterContent(), COMMITMENTS, SANCTIONS (+25 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.13
Nodes (9): metadata, SKELETON_KEYS, metadata, metadata, metadata, AdminAccess(), AdminPageGuard(), AdminPlaceholder() (+1 more)

### Community 90 - "profil/page.tsx"
Cohesion: 0.28
Nodes (6): ProfileContent(), ProfileSkeleton(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 92 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 93 - "document-card.tsx"
Cohesion: 0.12
Nodes (19): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), CardVariant, DocumentCardProps, GridContent(), RatingMeta(), DocumentStatusBadge() (+11 more)

### Community 94 - "filiere-filters.tsx"
Cohesion: 0.70
Nodes (4): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre()

### Community 95 - "cn"
Cohesion: 0.07
Nodes (44): AdminFloatingControls(), AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), Step, STEP_CONTENT (+36 more)

### Community 96 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 103 - "document-detail-skeleton.tsx"
Cohesion: 0.33
Nodes (3): DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps

## Knowledge Gaps
- **479 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+474 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 633 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `cn` to `admin-tree-content.tsx`, `report-detail-content.tsx`, `admin-users-content.tsx`, `document-detail-page.tsx`, `use-documents-search.ts`, `web/package.json`, `lucide-react`, `document-options-sheet.tsx`, `container.tsx`, `useAcademicTree`, `public-profile-content.tsx`, `admin-academic-tree.ts`, `skeleton.tsx`, `login-screen.tsx`, `forgot-password-screen.tsx`, `src/index.ts`, `use-new-document-flow.ts`, `format.ts`, `pdf-viewer.tsx`, `edit-document-content.tsx`, `admin/moderation/[id]/page.tsx`, `ue-documents-content.tsx`, `moderation-content.tsx`, `filiere-detail-content.tsx`, `RegisterScreen`, `academic-navigation.ts`, `recherche/page.tsx`, `next`, `routes.ts`, `admin-page-guard.tsx`, `profil/page.tsx`, `document-detail-skeleton.tsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `admin-tree-content.tsx`, `report-detail-content.tsx`, `admin-users-content.tsx`, `document-detail-page.tsx`, `lucide-react`, `document-options-sheet.tsx`, `container.tsx`, `useAcademicTree`, `admin-academic-tree.ts`, `skeleton.tsx`, `forgot-password-screen.tsx`, `lib/profile.ts`, `use-new-document-flow.ts`, `format.ts`, `pdf-viewer.tsx`, `edit-profile-content.tsx`, `edit-document-content.tsx`, `ue-documents-content.tsx`, `filiere-detail-content.tsx`, `routes.ts`, `AuthSelect`, `document-card.tsx`, `OnboardingFlow`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `report-detail-content.tsx`, `admin-users-content.tsx`, `use-documents-search.ts`, `web/package.json`, `lucide-react`, `useAcademicTree`, `public-profile-content.tsx`, `admin-academic-tree.ts`, `withNextPath`, `skeleton.tsx`, `login-screen.tsx`, `forgot-password-screen.tsx`, `lib/profile.ts`, `format.ts`, `pdf-viewer.tsx`, `edit-profile-content.tsx`, `admin/moderation/[id]/page.tsx`, `ue-documents-content.tsx`, `moderation-content.tsx`, `filiere-detail-content.tsx`, `academic-navigation.ts`, `recherche/page.tsx`, `routes.ts`, `admin-page-guard.tsx`, `profil/page.tsx`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _479 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `admin-tree-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11596638655462185 - nodes in this community are weakly interconnected._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07894736842105263 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11822660098522167 - nodes in this community are weakly interconnected._