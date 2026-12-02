# Graph Report - uldocs  (2026-12-02)

## Corpus Check
- 369 files · ~119,729 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1861 nodes · 5527 edges · 102 communities (89 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8ca47bf7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- moderation.ts
- mocks/admin-academic.ts
- lib/reports.ts
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- admin-mobile-menu.tsx
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- react
- document-options-sheet.tsx
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- home-content.tsx
- useAcademicTree
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- admin-tree-content.tsx
- uldocs
- api.ts
- Product Brief : UL Docs
- mocks/academic.ts
- scripts
- document-card.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- admin-shell.tsx
- web/AGENTS.md
- useSession
- register-screen.tsx
- Backlog MVP — ce qu'il reste à faire
- forgot-password-screen.tsx
- admin-academic-tree.ts
- pdf-viewer.tsx
- cn
- mocks/admin.ts
- mobile-menu.tsx
- useNewDocumentFlow
- api/documents.ts
- lib/document-upload.ts
- admin-evolution-chart.tsx
- document-detail-page.tsx
- auth-schemas.ts
- edit-profile-content.tsx
- mocks/users.ts
- api/admin.ts
- academic-content.test.ts
- login-screen.tsx
- queryKeys
- report-detail-content.tsx
- profile-content.tsx
- app/layout.tsx
- ue-documents-content.tsx
- moderation-content.tsx
- filiere-detail-content.tsx
- routes.ts
- RegisterScreen
- academic-navigation.ts
- entity-dialog.tsx
- public-profile-content.tsx
- api/auth.ts
- container.tsx
- edit-document-content.tsx
- use-new-document-flow.ts
- use-profile-documents.ts
- moderation-report-card.tsx
- next
- src/index.ts
- profile-document-grid.tsx
- auth-select.tsx
- profile-badges.tsx
- ForgotPasswordScreen
- lucide-react
- OnboardingFlow
- [id]/modifier/page.tsx
- server.ts
- moderation-filters.tsx
- use-academic-tree.ts
- ProfileSettings

## God Nodes (most connected - your core abstractions)
1. `cn()` - 135 edges
2. `react` - 98 edges
3. `lucide-react` - 88 edges
4. `mockRequest()` - 69 edges
5. `routes` - 66 edges
6. `apiFetch()` - 48 edges
7. `next` - 47 edges
8. `ApiError` - 44 edges
9. `useSession()` - 42 edges
10. `@tanstack/react-query` - 36 edges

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

## Communities (102 total, 4 thin omitted)

### Community 0 - "moderation.ts"
Cohesion: 0.29
Nodes (8): ReportDetailError(), FILTER_KEYS, useReportsSearch(), moderationDashboardHref(), ModerationSearchState, parseModerationSearchState(), readMotifSignalement(), readStatutSignalement()

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.19
Nodes (17): ModerationDecisionForm(), useModerationForm(), getModerationReasonFieldCopy(), MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MAX_LENGTH, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput (+9 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.11
Nodes (27): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+19 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.05
Nodes (56): AdminSearchContent(), AdminSearchResults(), AdminSearchSkeleton(), metadata, ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent() (+48 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "admin-mobile-menu.tsx"
Cohesion: 0.23
Nodes (12): AdminAccountMenu(), AdminMobileMenu(), MyDocumentsPage(), ProfileSettingsPage(), DesktopAccountMenu(), UserAvatar(), useLogout(), logout() (+4 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (22): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+14 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.23
Nodes (18): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+10 more)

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
Cohesion: 0.16
Nodes (15): DocumentReportDialog(), getFocusableElements(), handleKeyDown(), ConfirmCancelDialog(), ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps (+7 more)

### Community 15 - "document-options-sheet.tsx"
Cohesion: 0.21
Nodes (8): DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentOptionsSheet(), DownloadButton(), useDownloadAction(), download(), toDownloadFileName()

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.14
Nodes (37): request(), ApiError, getUeContext(), listMockAudit(), updateMockAdminUser(), createMockDocument(), deleteMockDocument(), listMockFavoriteDocuments() (+29 more)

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

### Community 23 - "home-content.tsx"
Cohesion: 0.18
Nodes (11): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentSection(), DocumentSectionProps, AccordionItem (+3 more)

### Community 24 - "useAcademicTree"
Cohesion: 0.15
Nodes (14): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, EditDocumentPanel(), CategoryCard(), CategoryCardSkeleton() (+6 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.14
Nodes (29): getMockDocument(), resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed() (+21 more)

### Community 28 - "admin-tree-content.tsx"
Cohesion: 0.12
Nodes (23): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+15 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "api.ts"
Cohesion: 0.13
Nodes (37): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+29 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.12
Nodes (18): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+10 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-card.tsx"
Cohesion: 0.10
Nodes (28): DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ReportDetailView(), CardVariant, DocumentCardProps, DownloadsMeta() (+20 more)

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

### Community 40 - "admin-shell.tsx"
Cohesion: 0.24
Nodes (7): AdminHeader(), AdminShell(), AdminSidebar(), instant, ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 42 - "useSession"
Cohesion: 0.18
Nodes (11): AdminAccess(), AdminPageGuard(), NewDocumentFlow(), metadata, DownloadVariables, saveFile(), useDownloadDocument(), useSession() (+3 more)

### Community 43 - "register-screen.tsx"
Cohesion: 0.18
Nodes (14): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), Step, STEP_CONTENT, STEPS (+6 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.29
Nodes (9): AuthLink(), INITIAL_NOTIFICATIONS, FloatingInput, FloatingInputProps, LoadingDots(), PasswordInput, PasswordInputProps, AuthMode (+1 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.14
Nodes (32): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+24 more)

### Community 50 - "pdf-viewer.tsx"
Cohesion: 0.07
Nodes (30): DocumentReaction(), vote(), ReactionVariant, VOTES, PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS (+22 more)

### Community 51 - "cn"
Cohesion: 0.11
Nodes (22): AdminFloatingControls(), SUGGESTIONS, ClassificationStep(), DetailsStep(), SuccessStep(), DocumentCard(), Accordion(), Button() (+14 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (25): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+17 more)

### Community 58 - "mobile-menu.tsx"
Cohesion: 0.11
Nodes (16): CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+8 more)

### Community 60 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): NewDocumentForm(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed() (+3 more)

### Community 61 - "api/documents.ts"
Cohesion: 0.13
Nodes (20): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), useFavoriteToggle(), toggle(), BulkAction (+12 more)

### Community 62 - "lib/document-upload.ts"
Cohesion: 0.14
Nodes (22): UploadStep(), handleFilesAdd(), academicYearOptions(), addFilesToSelection(), currentAcademicYear(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+14 more)

### Community 63 - "admin-evolution-chart.tsx"
Cohesion: 0.08
Nodes (37): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone (+29 more)

### Community 64 - "document-detail-page.tsx"
Cohesion: 0.09
Nodes (21): DocumentActionBar(), DocumentDetailPage(), DocumentDetailSkeleton(), DocumentMobileBar(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentShareButton() (+13 more)

### Community 65 - "auth-schemas.ts"
Cohesion: 0.27
Nodes (8): emailSchema, ForgotPasswordFormValues, forgotPasswordSchema, LoginFormValues, loginSchema, passwordSchema, RegisterFormValues, registerSchema

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.12
Nodes (18): ProfileDetails(), EditProfileContent(), EditProfilePanel(), metadata, useProfileSummary(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection (+10 more)

### Community 67 - "mocks/users.ts"
Cohesion: 0.10
Nodes (20): analyses, anglais, clearStoredSessionUserId(), CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser() (+12 more)

### Community 68 - "api/admin.ts"
Cohesion: 0.24
Nodes (11): useAdminAudit(), UpdateAdminUserVariables, getAdminStats(), listAdminDocuments(), listAudit(), toQuery(), updateAdminUser(), apiFetchPaginated() (+3 more)

### Community 69 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 70 - "login-screen.tsx"
Cohesion: 0.27
Nodes (4): LoginForm(), LoginScreen(), useNextPath(), getSafeNextPath()

### Community 71 - "queryKeys"
Cohesion: 0.23
Nodes (11): ModerationDecisionInput, useModerationDecision(), useReports(), applyModerationAction(), getReport(), listReports(), rejectReport(), queryKeys (+3 more)

### Community 72 - "report-detail-content.tsx"
Cohesion: 0.15
Nodes (11): AdminModerationReportPageProps, metadata, ModerationAccess(), ReportDecisionSummary(), ReportDetail(), ReportDetailContent(), ReportDetailSkeleton(), metadata (+3 more)

### Community 73 - "profile-content.tsx"
Cohesion: 0.14
Nodes (13): ProfileContent(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileSkeleton(), ProfileTabContent(), ProfileTabs(), TabLink() (+5 more)

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "ue-documents-content.tsx"
Cohesion: 0.18
Nodes (10): EmptyResults(), UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, DocumentResults(), DocumentResultsSkeleton() (+2 more)

### Community 76 - "moderation-content.tsx"
Cohesion: 0.15
Nodes (9): metadata, AdminNotifications(), ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useOpenReportsCount() (+1 more)

### Community 77 - "filiere-detail-content.tsx"
Cohesion: 0.11
Nodes (18): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps (+10 more)

### Community 78 - "routes.ts"
Cohesion: 0.15
Nodes (10): AdminHeaderSearch(), FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata, HeaderSearch(), PRESERVED_KEYS, ButtonLink() (+2 more)

### Community 79 - "RegisterScreen"
Cohesion: 0.21
Nodes (3): AuthModal(), RegisterScreen(), useAppShellInert()

### Community 80 - "academic-navigation.ts"
Cohesion: 0.14
Nodes (21): SearchFilters(), FiliereDetailContent(), FiliereFilters(), useFiliereFilters(), formatNiveau(), formatSemestre(), AcademicFiliere, AcademicNiveau (+13 more)

### Community 81 - "entity-dialog.tsx"
Cohesion: 0.11
Nodes (24): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+16 more)

### Community 82 - "public-profile-content.tsx"
Cohesion: 0.13
Nodes (17): ProfileStats(), ProfileStatsProps, PublicProfileContent(), PublicProfileView(), PublicProfileRoute(), metadata, PublicProfilePageProps, usePublicProfileSummary() (+9 more)

### Community 83 - "api/auth.ts"
Cohesion: 0.23
Nodes (10): EditProfileForm(), useLogin(), useRegister(), useUpdateProfile(), getMe(), getSession(), login(), register() (+2 more)

### Community 84 - "container.tsx"
Cohesion: 0.13
Nodes (10): metadata, SKELETON_KEYS, AdminShellSkeleton(), DocumentsContent(), SIMILAR_SKELETON_KEYS, metadata, PROFILE_STAT_SKELETON_KEYS, DocumentCardSkeleton() (+2 more)

### Community 85 - "edit-document-content.tsx"
Cohesion: 0.14
Nodes (15): EditDocumentForm(), useUpdateDocument(), getAcademicCascadeOptions(), resolveAcademicSelectionByUe(), DOCUMENT_DESCRIPTION_MAX_LENGTH, DOCUMENT_TITLE_MAX_LENGTH, documentEditSchema, DocumentEditValues (+7 more)

### Community 86 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (11): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+3 more)

### Community 87 - "use-profile-documents.ts"
Cohesion: 0.36
Nodes (7): useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), listFavoriteDocuments(), listMyDocuments()

### Community 88 - "moderation-report-card.tsx"
Cohesion: 0.28
Nodes (7): ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationContext, moderationReportHref(), MOTIF_SIGNALEMENT_LABELS, STATUT_SIGNALEMENT_LABELS

### Community 89 - "next"
Cohesion: 0.24
Nodes (5): metadata, metadata, AdminPlaceholder(), nextConfig, next

### Community 90 - "src/index.ts"
Cohesion: 0.39
Nodes (4): ReactionVariables, listDocuments(), setDocumentReaction(), DocumentSearchParams

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.11
Nodes (12): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), getPageItems(), PageItem, SearchPagination() (+4 more)

### Community 92 - "auth-select.tsx"
Cohesion: 0.27
Nodes (9): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), AuthSelectOption, AuthSelectProps (+1 more)

### Community 93 - "profile-badges.tsx"
Cohesion: 0.32
Nodes (6): BADGE_ICONS, ProfileBadges(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge, ProfileBadgeIcon

### Community 94 - "ForgotPasswordScreen"
Cohesion: 0.33
Nodes (3): ForgotPasswordScreen(), useForgotPassword(), forgotPassword()

### Community 95 - "lucide-react"
Cohesion: 0.13
Nodes (17): SearchFiltersProps, SheetOptions, TypeFilterRow(), TypeChip(), UeTypeChips(), FilterButton(), FilterField(), ResetFiltersButton() (+9 more)

### Community 96 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 97 - "[id]/modifier/page.tsx"
Cohesion: 0.33
Nodes (3): EditDocumentContent(), EditDocumentSkeleton(), EditDocumentPageProps

### Community 99 - "moderation-filters.tsx"
Cohesion: 0.40
Nodes (4): ModerationFilters(), ModerationFiltersProps, MOTIF_SIGNALEMENT_OPTIONS, STATUT_SIGNALEMENT_OPTIONS

## Knowledge Gaps
- **479 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+474 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 634 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `moderation.ts`, `admin-users-content.tsx`, `admin-mobile-menu.tsx`, `use-documents-search.ts`, `web/package.json`, `document-options-sheet.tsx`, `useAcademicTree`, `admin-tree-content.tsx`, `admin-shell.tsx`, `useSession`, `register-screen.tsx`, `forgot-password-screen.tsx`, `admin-academic-tree.ts`, `pdf-viewer.tsx`, `cn`, `mobile-menu.tsx`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `login-screen.tsx`, `report-detail-content.tsx`, `profile-content.tsx`, `app/layout.tsx`, `ue-documents-content.tsx`, `moderation-content.tsx`, `filiere-detail-content.tsx`, `routes.ts`, `RegisterScreen`, `academic-navigation.ts`, `entity-dialog.tsx`, `public-profile-content.tsx`, `container.tsx`, `edit-document-content.tsx`, `use-new-document-flow.ts`, `use-profile-documents.ts`, `next`, `src/index.ts`, `profile-document-grid.tsx`, `auth-select.tsx`, `lucide-react`, `[id]/modifier/page.tsx`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `admin-mobile-menu.tsx`, `react`, `document-options-sheet.tsx`, `home-content.tsx`, `useAcademicTree`, `admin-tree-content.tsx`, `document-card.tsx`, `admin-shell.tsx`, `register-screen.tsx`, `forgot-password-screen.tsx`, `admin-academic-tree.ts`, `pdf-viewer.tsx`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `profile-content.tsx`, `filiere-detail-content.tsx`, `routes.ts`, `container.tsx`, `edit-document-content.tsx`, `moderation-report-card.tsx`, `profile-document-grid.tsx`, `auth-select.tsx`, `lucide-react`, `OnboardingFlow`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `admin-users-content.tsx`, `admin-mobile-menu.tsx`, `web/package.json`, `react`, `document-options-sheet.tsx`, `home-content.tsx`, `useAcademicTree`, `document-card.tsx`, `admin-shell.tsx`, `useSession`, `register-screen.tsx`, `forgot-password-screen.tsx`, `admin-academic-tree.ts`, `pdf-viewer.tsx`, `cn`, `mobile-menu.tsx`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `edit-profile-content.tsx`, `profile-content.tsx`, `moderation-content.tsx`, `filiere-detail-content.tsx`, `routes.ts`, `edit-document-content.tsx`, `next`, `profile-document-grid.tsx`, `auth-select.tsx`, `profile-badges.tsx`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _479 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10967741935483871 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05220288781932617 - nodes in this community are weakly interconnected._
- **Should `biome.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._