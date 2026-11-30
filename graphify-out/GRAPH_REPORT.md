# Graph Report - uldocs  (2026-11-30)

## Corpus Check
- 347 files · ~124,615 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1659 nodes · 4688 edges · 87 communities (75 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `41df004c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- search-filters.tsx
- academic-navigation.ts
- lib/reports.ts
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- apiFetch
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- moderation.ts
- document-action-bar.tsx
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
- report-detail-content.tsx
- lib/profile.ts
- uldocs
- mocks/users.ts
- Product Brief : UL Docs
- withNextPath
- scripts
- cn
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- server.ts
- web/AGENTS.md
- document-detail.ts
- mocks/academic.ts
- Backlog MVP — ce qu'il reste à faire
- forgot-password-screen.tsx
- api/documents.ts
- src/index.ts
- ue-documents-content.tsx
- mocks/admin.ts
- ButtonLink
- mocks/reports.ts
- document-detail-page.tsx
- use-new-document-flow.ts
- format.ts
- onboarding-flow.tsx
- register-screen.tsx
- edit-profile-content.tsx
- pdf-viewer.tsx
- use-filiere-filters.ts
- academic-content.test.ts
- auth-modal.tsx
- edit-document-content.tsx
- use-favorite-document.ts
- profile-content.tsx
- profile-skeleton.tsx
- ForgotPasswordScreen
- moderation-content.tsx
- categories/[id]/page.tsx
- filiere-detail-content.tsx
- profile-document-grid.tsx
- api.ts
- routes.ts
- next
- filiere-filters.tsx
- document-card.tsx
- react
- OnboardingFlow

## God Nodes (most connected - your core abstractions)
1. `cn()` - 121 edges
2. `react` - 92 edges
3. `lucide-react` - 82 edges
4. `routes` - 64 edges
5. `mockRequest()` - 51 edges
6. `next` - 45 edges
7. `useSession()` - 42 edges
8. `ApiError` - 39 edges
9. `@tanstack/react-query` - 34 edges
10. `Container()` - 32 edges

## Surprising Connections (you probably didn't know these)
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (87 total, 3 thin omitted)

### Community 0 - "search-filters.tsx"
Cohesion: 0.13
Nodes (15): SearchFiltersProps, SheetOptions, TypeFilterRow(), UeFilters(), TypeChip(), UeTypeChips(), FilterButton(), FilterField() (+7 more)

### Community 1 - "academic-navigation.ts"
Cohesion: 0.19
Nodes (12): CategoryDetailContent(), FiliereDetailContent(), AcademicNiveau, AcademicSemestre, FiliereContext, findFaculte(), findFiliere(), listFiliereUes() (+4 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.23
Nodes (12): ModerationFiltersProps, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema, MOTIF_SIGNALEMENT_OPTIONS, ReportDocumentFormOutput, ReportDocumentFormValues, reportDocumentSchema (+4 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (34): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+26 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.09
Nodes (37): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+29 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "apiFetch"
Cohesion: 0.18
Nodes (19): ModerationDecisionInput, useModerationDecision(), getAcademicTree(), getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery() (+11 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (21): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+13 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.22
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

### Community 14 - "moderation.ts"
Cohesion: 0.36
Nodes (6): FILTER_KEYS, useReportsSearch(), ModerationSearchState, parseModerationSearchState(), readMotifSignalement(), readStatutSignalement()

### Community 15 - "document-action-bar.tsx"
Cohesion: 0.16
Nodes (13): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentShareButton(), ShareVariant, DownloadButton() (+5 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.18
Nodes (28): ApiError, getUeContext(), createMockDocument(), setMockFavorite(), updateMockDocument(), delay(), mockRequest(), parseAdminSearchParams() (+20 more)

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
Nodes (13): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentCard(), DocumentSection(), DocumentSectionProps (+5 more)

### Community 24 - "useAcademicTree"
Cohesion: 0.15
Nodes (14): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, EditDocumentPanel(), CategoryCard(), CategoryCardSkeleton() (+6 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "report-detail-content.tsx"
Cohesion: 0.23
Nodes (13): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail(), ReportDetailError(), useModerationForm(), useReport(), ModerationContext, moderationDashboardHref() (+5 more)

### Community 28 - "lib/profile.ts"
Cohesion: 0.16
Nodes (16): ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, PublicProfileContent(), PublicProfileView(), usePublicProfileSummary(), usePublicUserProfile(), usePublicUserDocuments() (+8 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "mocks/users.ts"
Cohesion: 0.12
Nodes (15): analyses, anglais, CURRENT_USER, droitPrive, economie, genieLogiciel, informatique, logoutMock() (+7 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "withNextPath"
Cohesion: 0.16
Nodes (10): LoginForm(), LoginScreen(), RegisterForm(), ModerationAccess(), ProfileLocked(), toggle(), useNextPath(), AUTH_PATHS (+2 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "cn"
Cohesion: 0.09
Nodes (29): EmptyResults(), SUGGESTIONS, ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), AcademicPageHeaderSkeleton(), Breadcrumb() (+21 more)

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

### Community 42 - "document-detail.ts"
Cohesion: 0.11
Nodes (20): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), PageStepper(), commit(), PdfToolbar() (+12 more)

### Community 43 - "mocks/academic.ts"
Cohesion: 0.10
Nodes (20): AcademicBuild, buildAcademicData(), built, contextsByUeName, createSemestres(), MockFiliere, MockNiveau, MockSemestre (+12 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.21
Nodes (14): AuthLink(), FloatingInput, FloatingInputProps, PasswordInput, PasswordInputProps, emailSchema, ForgotPasswordFormValues, forgotPasswordSchema (+6 more)

### Community 49 - "api/documents.ts"
Cohesion: 0.16
Nodes (15): ReactionVariables, useDocumentReaction(), DownloadVariables, saveFile(), useDownloadDocument(), useReportDocument(), UpdateDocumentVariables, useUpdateDocument() (+7 more)

### Community 50 - "src/index.ts"
Cohesion: 0.14
Nodes (19): UpdateAdminUserVariables, useLogin(), BulkAction, useRegister(), getMe(), getSession(), login(), register() (+11 more)

### Community 51 - "ue-documents-content.tsx"
Cohesion: 0.12
Nodes (13): DocumentsContent(), metadata, UeDocumentsContent(), UeDocumentsSkeleton(), MatierePageProps, metadata, DocumentCardSkeleton(), DocumentResults() (+5 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (33): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+25 more)

### Community 58 - "ButtonLink"
Cohesion: 0.24
Nodes (8): ModerationReportCard(), ReportStatus(), STATUS_TONES, ButtonLink(), moderationReportHref(), MOTIF_SIGNALEMENT_LABELS, STATUT_SIGNALEMENT_LABELS, StatutSignalement

### Community 60 - "mocks/reports.ts"
Cohesion: 0.17
Nodes (22): getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), ensureActionable(), getMockReport() (+14 more)

### Community 61 - "document-detail-page.tsx"
Cohesion: 0.12
Nodes (13): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps, DocumentCardAction(), DocumentOwnerMenu(), useDeleteDocument(), copyWithTextarea() (+5 more)

### Community 62 - "use-new-document-flow.ts"
Cohesion: 0.06
Nodes (47): UploadStep(), getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDefaultValues(), mergeCreated(), useNewDocumentFlow() (+39 more)

### Community 63 - "format.ts"
Cohesion: 0.08
Nodes (41): AdminDashboard(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, ReportDetailView() (+33 more)

### Community 64 - "onboarding-flow.tsx"
Cohesion: 0.16
Nodes (15): AuthDialog(), getFocusableElements(), handleKeyDown(), Step, STEP_CONTENT, STEPS, AuthSelect(), handleKeyDown() (+7 more)

### Community 65 - "register-screen.tsx"
Cohesion: 0.16
Nodes (9): EMPTY_DRAFT, RegisterScreen(), RegisterSuccess(), EditProfileForm(), useUpdateProfile(), updateProfile(), RegisterFormValues, AcademicDraft (+1 more)

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.15
Nodes (12): EditProfileContent(), EditProfilePanel(), metadata, AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, ProfileAcademicInfo, resolveAcademicSelection() (+4 more)

### Community 67 - "pdf-viewer.tsx"
Cohesion: 0.09
Nodes (18): AdminDashboardSkeleton(), AdminUsersSkeleton(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton() (+10 more)

### Community 68 - "use-filiere-filters.ts"
Cohesion: 0.42
Nodes (7): useFiliereFilters(), AcademicFiliere, listFiliereSemestres(), FiliereFiltersState, parseFiliereFilters(), resolveFiliereFilters(), filiereCandidate

### Community 69 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 71 - "edit-document-content.tsx"
Cohesion: 0.16
Nodes (12): EditDocumentContent(), EditDocumentForm(), EditDocumentSkeleton(), EditDocumentPageProps, useDocument(), getAcademicCascadeOptions(), resolveAcademicSelectionByUe(), DOCUMENT_DESCRIPTION_MAX_LENGTH (+4 more)

### Community 72 - "use-favorite-document.ts"
Cohesion: 0.39
Nodes (7): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite()

### Community 73 - "profile-content.tsx"
Cohesion: 0.13
Nodes (17): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileSettings(), ProfileTabs(), TabLink(), useFavoriteDocuments(), useMyDocuments() (+9 more)

### Community 74 - "profile-skeleton.tsx"
Cohesion: 0.15
Nodes (10): ProfileContent(), PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), ProfileTabContent(), PublicProfileRoute(), metadata, PublicProfilePageProps, metadata (+2 more)

### Community 75 - "ForgotPasswordScreen"
Cohesion: 0.33
Nodes (3): ForgotPasswordScreen(), useForgotPassword(), forgotPassword()

### Community 76 - "moderation-content.tsx"
Cohesion: 0.15
Nodes (12): metadata, AdminNotifications(), ModerationContent(), ModerationDashboard(), ModerationFilters(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata (+4 more)

### Community 77 - "categories/[id]/page.tsx"
Cohesion: 0.33
Nodes (3): CategoryDetailSkeleton(), CategoryPageProps, metadata

### Community 80 - "filiere-detail-content.tsx"
Cohesion: 0.20
Nodes (10): SKELETON_KEYS, FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps, metadata, AcademicNotFound(), ErrorPanel(), AcademicLinkCard() (+2 more)

### Community 82 - "profile-document-grid.tsx"
Cohesion: 0.13
Nodes (11): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), SearchResultsHeader(), ViewButton(), useProfileDocumentBulkAction() (+3 more)

### Community 85 - "api.ts"
Cohesion: 0.11
Nodes (26): ApiResponse, DocumentCreatePayload, DocumentReactionPayload, PaginatedResponse, RejectReportPayload, SignalementDocumentSummary, Document, Enseignant (+18 more)

### Community 88 - "routes.ts"
Cohesion: 0.05
Nodes (45): AdminAccountMenu(), AdminHeader(), AdminHeaderSearch(), AdminShell(), instant, AuthMobileTopBar(), CharterContent(), COMMITMENTS (+37 more)

### Community 89 - "next"
Cohesion: 0.06
Nodes (23): metadata, metadata, metadata, AdminModerationReportPageProps, metadata, metadata, AdminSearchContent(), AdminSearchSkeleton() (+15 more)

### Community 92 - "filiere-filters.tsx"
Cohesion: 0.52
Nodes (5): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre(), NIVEAU_LABELS

### Community 93 - "document-card.tsx"
Cohesion: 0.13
Nodes (18): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), CardVariant, DocumentCardProps, GridContent(), RatingMeta(), SearchListContent() (+10 more)

### Community 95 - "react"
Cohesion: 0.14
Nodes (19): AdminMobileMenu(), AdminSidebar(), AuthDialogProps, DocumentOptionsSheet(), INITIAL_NOTIFICATIONS, ConfirmDialog(), getFocusableElements(), handleKeyDown() (+11 more)

### Community 100 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

## Knowledge Gaps
- **465 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+460 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 607 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `search-filters.tsx`, `admin-users-content.tsx`, `use-documents-search.ts`, `web/package.json`, `moderation.ts`, `document-action-bar.tsx`, `container.tsx`, `useAcademicTree`, `lib/profile.ts`, `withNextPath`, `cn`, `document-detail.ts`, `forgot-password-screen.tsx`, `src/index.ts`, `ue-documents-content.tsx`, `document-detail-page.tsx`, `use-new-document-flow.ts`, `format.ts`, `onboarding-flow.tsx`, `register-screen.tsx`, `pdf-viewer.tsx`, `use-filiere-filters.ts`, `auth-modal.tsx`, `edit-document-content.tsx`, `profile-content.tsx`, `profile-skeleton.tsx`, `moderation-content.tsx`, `categories/[id]/page.tsx`, `filiere-detail-content.tsx`, `profile-document-grid.tsx`, `routes.ts`, `next`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `use-documents-search.ts`, `web/package.json`, `moderation.ts`, `useAcademicTree`, `lib/profile.ts`, `withNextPath`, `cn`, `document-detail.ts`, `forgot-password-screen.tsx`, `ue-documents-content.tsx`, `format.ts`, `register-screen.tsx`, `edit-profile-content.tsx`, `use-filiere-filters.ts`, `profile-content.tsx`, `profile-skeleton.tsx`, `moderation-content.tsx`, `categories/[id]/page.tsx`, `filiere-detail-content.tsx`, `profile-document-grid.tsx`, `routes.ts`, `react`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `search-filters.tsx`, `document-action-bar.tsx`, `container.tsx`, `useAcademicTree`, `document-detail.ts`, `forgot-password-screen.tsx`, `ue-documents-content.tsx`, `ButtonLink`, `document-detail-page.tsx`, `use-new-document-flow.ts`, `format.ts`, `onboarding-flow.tsx`, `pdf-viewer.tsx`, `edit-document-content.tsx`, `profile-content.tsx`, `filiere-detail-content.tsx`, `profile-document-grid.tsx`, `routes.ts`, `document-card.tsx`, `react`, `OnboardingFlow`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _465 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `search-filters.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1349206349206349 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09103840682788052 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09250693802035152 - nodes in this community are weakly interconnected._