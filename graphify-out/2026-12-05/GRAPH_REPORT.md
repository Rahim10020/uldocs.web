# Graph Report - uldocs  (2026-12-05)

## Corpus Check
- 395 files · ~128,572 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1978 nodes · 6044 edges · 101 communities (89 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `80f432d0`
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
- api.ts
- cn
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- entity-dialog.tsx
- categories-content.tsx
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- login-form.tsx
- uldocs
- next
- Product Brief : UL Docs
- mocks/academic.ts
- scripts
- document-card.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- auth-schemas.ts
- web/AGENTS.md
- new-document-form.tsx
- lucide-react
- Backlog MVP — ce qu'il reste à faire
- auth-modal.tsx
- admin-academic-tree.ts
- edit-profile-content.tsx
- filiere-detail-content.tsx
- mocks/admin.ts
- useNewDocumentFlow
- admin-documents-content.tsx
- src/index.ts
- useAcademicTree
- admin-audit-content.tsx
- similar-documents.tsx
- lib/profile.ts
- document-detail-page.tsx
- mocks/users.ts
- admin-settings-content.tsx
- lib/document-upload.ts
- use-new-document-flow.ts
- profil/[id]/page.tsx
- Button
- document-owner-menu.tsx
- app/layout.tsx
- edit-document-content.tsx
- admin-tree-content.tsx
- apiFetch
- moderation-content.tsx
- admin/profil/page.tsx
- login-screen.tsx
- recherche/page.tsx
- moderation-report-card.tsx
- forgot-password-screen.tsx
- skeleton.tsx
- pdf-viewer.tsx
- OnboardingFlow
- api/auth.ts
- moderation-skeleton.tsx
- admin-page-guard.tsx
- register-screen.tsx
- profile-document-grid.tsx
- arborescence/page.tsx
- moderation.ts
- api/admin.ts
- search-filters.tsx
- server.ts
- (main)/layout.tsx
- public-profile-content.tsx
- use-favorite-document.ts
- react

## God Nodes (most connected - your core abstractions)
1. `cn()` - 156 edges
2. `react` - 111 edges
3. `lucide-react` - 90 edges
4. `routes` - 75 edges
5. `mockRequest()` - 73 edges
6. `next` - 54 edges
7. `apiFetch()` - 53 edges
8. `ApiError` - 49 edges
9. `useSession()` - 42 edges
10. `@tanstack/react-query` - 40 edges

## Surprising Connections (you probably didn't know these)
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `SecuritySection()` --indirect_call--> `changePassword()`  [INFERRED]
  apps/web/app/(admin)/admin/parametres/components/admin-settings-content.tsx → apps/web/lib/api/auth.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts

## Import Cycles
- None detected.

## Communities (101 total, 3 thin omitted)

### Community 0 - "report-detail-content.tsx"
Cohesion: 0.18
Nodes (9): AdminModerationReportPageProps, metadata, ModerationAccess(), ReportDetail(), ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps (+1 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.13
Nodes (23): ModerationFilters(), ModerationFiltersProps, ModerationDecisionForm(), ReportDecisionSummary(), useModerationForm(), ModerationContext, getModerationReasonFieldCopy(), MODERATION_DECISION_LABELS (+15 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (29): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+21 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.10
Nodes (33): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+25 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "useSession"
Cohesion: 0.23
Nodes (14): UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, DesktopAccountMenu(), HeaderSearch(), MobileMenu() (+6 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.08
Nodes (23): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+15 more)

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

### Community 14 - "api.ts"
Cohesion: 0.11
Nodes (24): AdminAcademicCounts, AdminFaculteTree, ApiResponse, DocumentCreatePayload, DocumentReactionPayload, PaginatedResponse, RejectReportPayload, SignalementDocumentSummary (+16 more)

### Community 15 - "cn"
Cohesion: 0.10
Nodes (26): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant, PageThumbnail() (+18 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.14
Nodes (36): request(), ApiError, getUeContext(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), updateMockAdminUser(), createMockDocument() (+28 more)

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
Nodes (22): AdminTreeToolbar(), EntityDialog(), dismiss(), SearchInput(), SearchInputProps, CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS (+14 more)

### Community 24 - "categories-content.tsx"
Cohesion: 0.21
Nodes (8): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.13
Nodes (30): getMockDocument(), resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed() (+22 more)

### Community 28 - "login-form.tsx"
Cohesion: 0.36
Nodes (7): AuthLink(), FloatingInput, FloatingInputProps, PasswordInput, PasswordInputProps, AuthMode, react-hook-form

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "next"
Cohesion: 0.26
Nodes (7): RegisterForm(), toggle(), AUTH_PATHS, getSafeNextPath(), withNextPath(), nextConfig, next

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.10
Nodes (23): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+15 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-card.tsx"
Cohesion: 0.11
Nodes (22): AdminDocumentsSkeleton(), SKELETON_KEYS, ReportDetailView(), DocumentCardAction(), CardVariant, DocumentCard(), DocumentCardProps, DocumentCardSkeleton() (+14 more)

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

### Community 40 - "auth-schemas.ts"
Cohesion: 0.27
Nodes (8): emailSchema, ForgotPasswordFormValues, forgotPasswordSchema, LoginFormValues, loginSchema, passwordSchema, RegisterFormValues, registerSchema

### Community 42 - "new-document-form.tsx"
Cohesion: 0.15
Nodes (16): ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), NewDocumentForm(), SuccessStep(), AuthSelect(), handleKeyDown(), openList() (+8 more)

### Community 43 - "lucide-react"
Cohesion: 0.09
Nodes (25): AdminHeaderSearch(), AdminNotifications(), CharterContent(), COMMITMENTS, SANCTIONS, metadata, FavoritesContent(), FavoritesList() (+17 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "auth-modal.tsx"
Cohesion: 0.21
Nodes (3): AuthModal(), RegisterScreen(), useAppShellInert()

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.13
Nodes (34): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+26 more)

### Community 50 - "edit-profile-content.tsx"
Cohesion: 0.19
Nodes (8): EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, useUpdateProfile(), updateProfile(), EditProfileFormValues, editProfileSchema

### Community 51 - "filiere-detail-content.tsx"
Cohesion: 0.07
Nodes (38): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailContent(), FiliereDetailSkeleton(), SKELETON_KEYS (+30 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (27): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+19 more)

### Community 58 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (12): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+4 more)

### Community 60 - "admin-documents-content.tsx"
Cohesion: 0.22
Nodes (10): AdminDocumentsContent(), AdminDocumentsToolbar(), SelectionCheckbox(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters() (+2 more)

### Community 61 - "src/index.ts"
Cohesion: 0.15
Nodes (19): useAdminDocumentBulkDelete(), DownloadVariables, saveFile(), useDownloadDocument(), UpdateDocumentVariables, useUpdateDocument(), deleteDocument(), downloadDocument() (+11 more)

### Community 62 - "useAcademicTree"
Cohesion: 0.15
Nodes (15): FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), CategorySection(), DocumentSection(), DocumentSectionProps (+7 more)

### Community 63 - "admin-audit-content.tsx"
Cohesion: 0.07
Nodes (50): AdminDashboard(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, AdminAuditContent() (+42 more)

### Community 64 - "similar-documents.tsx"
Cohesion: 0.28
Nodes (7): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), RatingMeta(), FormatBadge(), LABELS, formatRating(), FormatDocument

### Community 65 - "lib/profile.ts"
Cohesion: 0.15
Nodes (19): BADGE_ICONS, ProfileBadges(), ProfileContent(), ProfileDetails(), ProfileHeader(), ProfileTabContent(), ProfileLocked(), useProfileSummary() (+11 more)

### Community 66 - "document-detail-page.tsx"
Cohesion: 0.11
Nodes (16): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentMobileBar(), SimilarDocuments(), DocumentPageProps, NewDocumentFlow(), metadata (+8 more)

### Community 67 - "mocks/users.ts"
Cohesion: 0.10
Nodes (20): analyses, anglais, clearStoredSessionUserId(), CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser() (+12 more)

### Community 68 - "admin-settings-content.tsx"
Cohesion: 0.12
Nodes (14): AdminSettingsContent(), ConfigurationSection(), Section, SECTIONS, SecuritySection(), metadata, ReportPage(), ADMIN_SETTINGS_QUERY_KEY (+6 more)

### Community 69 - "lib/document-upload.ts"
Cohesion: 0.13
Nodes (25): ContributeSection(), UploadStep(), handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+17 more)

### Community 70 - "use-new-document-flow.ts"
Cohesion: 0.17
Nodes (14): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues (+6 more)

### Community 71 - "profil/[id]/page.tsx"
Cohesion: 0.40
Nodes (3): PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 72 - "Button"
Cohesion: 0.10
Nodes (19): AdminFloatingControls(), EmptyResults(), SUGGESTIONS, UeDocumentsContent(), UeDocumentsSkeleton(), MatierePageProps, metadata, AcademicNotFound() (+11 more)

### Community 73 - "document-owner-menu.tsx"
Cohesion: 0.11
Nodes (16): AdminDocumentMenu(), ConfirmDialog(), getFocusableElements(), handleKeyDown(), DocumentOwnerMenu(), DocumentOwnerMenuProps, ActionMenu(), ActionMenuItem (+8 more)

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.09
Nodes (20): AdminDocumentEditPageProps, metadata, DocumentEditContext, EditDocumentContent(), EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps (+12 more)

### Community 76 - "admin-tree-content.tsx"
Cohesion: 0.12
Nodes (23): AdminTreeContent(), SKELETON_KEYS, useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre() (+15 more)

### Community 77 - "apiFetch"
Cohesion: 0.16
Nodes (29): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+21 more)

### Community 78 - "moderation-content.tsx"
Cohesion: 0.20
Nodes (10): ModerationDashboard(), ModerationDecisionInput, useModerationDecision(), useOpenReportsCount(), useReports(), applyModerationAction(), getReport(), listReports() (+2 more)

### Community 79 - "admin/profil/page.tsx"
Cohesion: 0.24
Nodes (5): metadata, PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), metadata, ProfilePageProps

### Community 80 - "login-screen.tsx"
Cohesion: 0.31
Nodes (3): LoginForm(), LoginScreen(), useNextPath()

### Community 81 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 82 - "moderation-report-card.tsx"
Cohesion: 0.28
Nodes (7): ModerationReportCard(), ReportStatus(), STATUS_TONES, moderationReportHref(), MOTIF_SIGNALEMENT_LABELS, STATUT_SIGNALEMENT_LABELS, StatutSignalement

### Community 83 - "forgot-password-screen.tsx"
Cohesion: 0.39
Nodes (3): ForgotPasswordScreen(), useForgotPassword(), forgotPassword()

### Community 84 - "skeleton.tsx"
Cohesion: 0.23
Nodes (5): AdminDashboardSkeleton(), AdminUsersSkeleton(), AdminShellSkeleton(), metadata, Skeleton()

### Community 85 - "pdf-viewer.tsx"
Cohesion: 0.07
Nodes (39): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop() (+31 more)

### Community 86 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 87 - "api/auth.ts"
Cohesion: 0.13
Nodes (14): INITIAL_NOTIFICATIONS, ProfileSettings(), useLogin(), useRegister(), getAcademicTree(), changePassword(), deleteMyAccount(), getMe() (+6 more)

### Community 88 - "moderation-skeleton.tsx"
Cohesion: 0.33
Nodes (4): ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.14
Nodes (7): metadata, metadata, metadata, metadata, metadata, AdminAccess(), AdminPageGuard()

### Community 90 - "register-screen.tsx"
Cohesion: 0.18
Nodes (14): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), Step, STEP_CONTENT, STEPS (+6 more)

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.10
Nodes (18): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, ProfileTabs(), TabLink(), PublicProfileDocuments(), useFavoriteDocuments() (+10 more)

### Community 93 - "moderation.ts"
Cohesion: 0.23
Nodes (10): ReportDetailError(), FILTER_KEYS, useReportsSearch(), MODERATION_PAGE_SIZE, moderationDashboardHref(), ModerationSearchState, parseModerationSearchState(), readMotifSignalement() (+2 more)

### Community 94 - "api/admin.ts"
Cohesion: 0.20
Nodes (16): AdminSearchResults(), useAdminDocuments(), useAdminUsers(), UpdateAdminUserVariables, useAdminUserUpdate(), getAdminStats(), listAdminDocuments(), listAdminUsers() (+8 more)

### Community 95 - "search-filters.tsx"
Cohesion: 0.10
Nodes (26): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), MobileFilterRow(), SearchFilters(), SearchFiltersProps, SheetOptions (+18 more)

### Community 99 - "(main)/layout.tsx"
Cohesion: 0.24
Nodes (5): Footer(), Header(), PlatformAvailability(), FOOTER_LINKS, MOBILE_NAV_LINKS

### Community 102 - "public-profile-content.tsx"
Cohesion: 0.24
Nodes (10): ProfileStats(), ProfileStatsProps, PublicProfileContent(), PublicProfileView(), usePublicProfileSummary(), usePublicUserProfile(), usePublicUserDocuments(), getPublicUserProfile() (+2 more)

### Community 103 - "use-favorite-document.ts"
Cohesion: 0.39
Nodes (7): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite()

### Community 106 - "react"
Cohesion: 0.12
Nodes (20): AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, DocumentReportDialog(), getFocusableElements(), handleKeyDown() (+12 more)

## Knowledge Gaps
- **501 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+496 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 674 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `report-detail-content.tsx`, `admin-users-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `cn`, `entity-dialog.tsx`, `categories-content.tsx`, `login-form.tsx`, `next`, `document-card.tsx`, `new-document-form.tsx`, `lucide-react`, `auth-modal.tsx`, `admin-academic-tree.ts`, `filiere-detail-content.tsx`, `admin-documents-content.tsx`, `src/index.ts`, `useAcademicTree`, `admin-audit-content.tsx`, `document-detail-page.tsx`, `admin-settings-content.tsx`, `lib/document-upload.ts`, `use-new-document-flow.ts`, `profil/[id]/page.tsx`, `Button`, `document-owner-menu.tsx`, `app/layout.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `moderation-content.tsx`, `admin/profil/page.tsx`, `recherche/page.tsx`, `forgot-password-screen.tsx`, `skeleton.tsx`, `pdf-viewer.tsx`, `api/auth.ts`, `moderation-skeleton.tsx`, `admin-page-guard.tsx`, `register-screen.tsx`, `profile-document-grid.tsx`, `arborescence/page.tsx`, `moderation.ts`, `search-filters.tsx`, `(main)/layout.tsx`, `public-profile-content.tsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `admin-users-content.tsx`, `useSession`, `entity-dialog.tsx`, `categories-content.tsx`, `login-form.tsx`, `document-card.tsx`, `new-document-form.tsx`, `lucide-react`, `auth-modal.tsx`, `admin-academic-tree.ts`, `filiere-detail-content.tsx`, `admin-documents-content.tsx`, `useAcademicTree`, `admin-audit-content.tsx`, `similar-documents.tsx`, `document-detail-page.tsx`, `admin-settings-content.tsx`, `lib/document-upload.ts`, `Button`, `document-owner-menu.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `moderation-report-card.tsx`, `skeleton.tsx`, `pdf-viewer.tsx`, `OnboardingFlow`, `register-screen.tsx`, `profile-document-grid.tsx`, `search-filters.tsx`, `react`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `report-detail-content.tsx`, `use-documents-search.ts`, `web/package.json`, `cn`, `categories-content.tsx`, `login-form.tsx`, `lucide-react`, `admin-academic-tree.ts`, `edit-profile-content.tsx`, `filiere-detail-content.tsx`, `admin-audit-content.tsx`, `lib/profile.ts`, `document-detail-page.tsx`, `admin-settings-content.tsx`, `profil/[id]/page.tsx`, `Button`, `document-owner-menu.tsx`, `app/layout.tsx`, `edit-document-content.tsx`, `admin/profil/page.tsx`, `recherche/page.tsx`, `skeleton.tsx`, `pdf-viewer.tsx`, `moderation-skeleton.tsx`, `admin-page-guard.tsx`, `register-screen.tsx`, `profile-document-grid.tsx`, `arborescence/page.tsx`, `moderation.ts`, `react`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _501 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/reports.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1330049261083744 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10037878787878787 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10048309178743961 - nodes in this community are weakly interconnected._