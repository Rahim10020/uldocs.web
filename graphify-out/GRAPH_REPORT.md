# Graph Report - uldocs  (2026-12-04)

## Corpus Check
- 384 files · ~124,163 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1915 nodes · 5794 edges · 103 communities (92 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4ad82b2f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin/moderation/[id]/page.tsx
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
- entity-dialog.tsx
- documents-content.tsx
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- pdf-viewer.tsx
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
- ue-documents-content.tsx
- web/AGENTS.md
- routes.ts
- button.tsx
- Backlog MVP — ce qu'il reste à faire
- forgot-password-screen.tsx
- admin-academic-tree.ts
- cn
- academic-navigation.ts
- mocks/admin.ts
- document-upload-schema.ts
- use-new-document-flow.ts
- api/documents.ts
- container.tsx
- admin-evolution-chart.tsx
- document-detail-page.tsx
- skeleton.tsx
- profile-content.tsx
- mocks/users.ts
- query-keys.ts
- useNewDocumentFlow
- admin-documents-content.tsx
- profile-skeleton.tsx
- useAcademicTree
- action-menu.tsx
- app/layout.tsx
- edit-document-content.tsx
- admin-tree-content.tsx
- filiere-detail-content.tsx
- header.tsx
- moderation.ts
- use-profile-documents.ts
- client.ts
- format.ts
- src/index.ts
- moderation-content.tsx
- admin-recent-activity.tsx
- user.ts
- footer.tsx
- api/reports.ts
- admin-page-guard.tsx
- report-detail-content.tsx
- profile-document-grid.tsx
- AuthSelect
- entities.ts
- lib/profile.ts
- react
- use-profile-summary.ts
- public-profile-content.tsx
- server.ts
- OnboardingFlow
- filiere-filters.tsx
- use-download-document.ts
- next

## God Nodes (most connected - your core abstractions)
1. `cn()` - 152 edges
2. `react` - 107 edges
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
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts
- `MobileFilterRow()` --calls--> `useHorizontalScroll()`  [EXTRACTED]
  apps/web/app/(main)/documents/components/search-filters.tsx → apps/web/hooks/use-horizontal-scroll.ts

## Import Cycles
- None detected.

## Communities (103 total, 2 thin omitted)

### Community 0 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.13
Nodes (22): ModerationFilters(), ModerationFiltersProps, MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema (+14 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (29): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+21 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.13
Nodes (22): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+14 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "useSession"
Cohesion: 0.19
Nodes (20): AdminAccountMenu(), AdminMobileMenu(), DocumentOptionsSheet(), DocumentReportDialog(), getFocusableElements(), handleKeyDown(), DesktopAccountMenu(), MobileMenu() (+12 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (22): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+14 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.19
Nodes (21): DocumentsContent(), DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch() (+13 more)

### Community 10 - "web/package.json"
Cohesion: 0.04
Nodes (44): dependencies, clsx, @hookform/resolvers, lucide-react, next, react, react-dom, react-hook-form (+36 more)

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
Nodes (7): AuthModal(), ForgotPasswordScreen(), LoginScreen(), RegisterScreen(), useAppShellInert(), useNextPath(), getSafeNextPath()

### Community 15 - "lucide-react"
Cohesion: 0.17
Nodes (14): DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentShareButton(), ShareVariant, DocumentOwnerMenu(), DocumentOwnerMenuProps, DownloadButton() (+6 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.14
Nodes (36): request(), ApiError, getUeContext(), listMockAudit(), updateMockAdminUser(), createMockDocument(), deleteMockDocument(), listMockFavoriteDocuments() (+28 more)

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
Cohesion: 0.13
Nodes (20): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+12 more)

### Community 24 - "documents-content.tsx"
Cohesion: 0.14
Nodes (14): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), CategorySection(), DocumentResults(), DocumentResultsSkeleton() (+6 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.13
Nodes (30): resetMockAdminState(), getMockDocument(), resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at() (+22 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.07
Nodes (35): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop() (+27 more)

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
Cohesion: 0.10
Nodes (22): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+14 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-card.tsx"
Cohesion: 0.11
Nodes (19): metadata, CardVariant, DocumentCard(), DocumentCardProps, DocumentCardSkeleton(), DownloadsMeta(), GridContent(), SearchListContent() (+11 more)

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

### Community 40 - "ue-documents-content.tsx"
Cohesion: 0.14
Nodes (16): UeDocumentsContent(), UeDocumentsSkeleton(), UeDocumentsEmpty(), UeFilters(), MatierePageProps, metadata, FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION (+8 more)

### Community 42 - "routes.ts"
Cohesion: 0.18
Nodes (14): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), Step, STEP_CONTENT, STEPS (+6 more)

### Community 43 - "button.tsx"
Cohesion: 0.09
Nodes (21): EmptyResults(), SUGGESTIONS, ProfileHeaderProps, ProfileHeaderUser, INITIAL_NOTIFICATIONS, ConfirmDialog(), getFocusableElements(), handleKeyDown() (+13 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.16
Nodes (18): AuthLink(), LoginForm(), FloatingInput, FloatingInputProps, LoadingDots(), PasswordInput, PasswordInputProps, useLogin() (+10 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (31): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+23 more)

### Community 50 - "cn"
Cohesion: 0.13
Nodes (18): AdminFloatingControls(), PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, SuccessStep(), TypeChip(), UeTypeChips() (+10 more)

### Community 51 - "academic-navigation.ts"
Cohesion: 0.17
Nodes (17): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+9 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (25): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+17 more)

### Community 58 - "document-upload-schema.ts"
Cohesion: 0.29
Nodes (5): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT, zod

### Community 60 - "use-new-document-flow.ts"
Cohesion: 0.09
Nodes (35): ClassificationStep(), ConfirmCancelDialog(), NewDocumentForm(), UploadStep(), getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments() (+27 more)

### Community 61 - "api/documents.ts"
Cohesion: 0.12
Nodes (24): useAdminDocumentBulkDelete(), ReactionVariables, DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), BulkAction (+16 more)

### Community 62 - "container.tsx"
Cohesion: 0.18
Nodes (5): SIMILAR_SKELETON_KEYS, FavoritesContent(), metadata, HeaderShell(), Container()

### Community 63 - "admin-evolution-chart.tsx"
Cohesion: 0.19
Nodes (19): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+11 more)

### Community 64 - "document-detail-page.tsx"
Cohesion: 0.15
Nodes (14): DocumentActionBar(), DocumentDetailPage(), DocumentDetailSkeleton(), DocumentMobileBar(), EditDocumentContent(), DocumentPageProps, DocumentCardAction(), useDocument() (+6 more)

### Community 65 - "skeleton.tsx"
Cohesion: 0.15
Nodes (11): AdminDashboardSkeleton(), AdminSearchContent(), AdminSearchSkeleton(), metadata, AdminUsersSkeleton(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments() (+3 more)

### Community 66 - "profile-content.tsx"
Cohesion: 0.16
Nodes (10): ProfileContent(), ProfileDetails(), ProfileHeader(), ProfileSettings(), ProfileStats(), ProfileStatsProps, ProfileTabs(), TabLink() (+2 more)

### Community 67 - "mocks/users.ts"
Cohesion: 0.10
Nodes (20): analyses, anglais, clearStoredSessionUserId(), droitPrive, economie, genieLogiciel, getMockSessionUser(), getSessionStorage() (+12 more)

### Community 68 - "query-keys.ts"
Cohesion: 0.25
Nodes (12): UpdateAdminUserVariables, useAdminUserUpdate(), getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser() (+4 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.11
Nodes (13): EditProfilePanel(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed() (+5 more)

### Community 70 - "admin-documents-content.tsx"
Cohesion: 0.13
Nodes (20): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), useAdminDocumentFilterOptions(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), getPageItems(), PageItem (+12 more)

### Community 71 - "profile-skeleton.tsx"
Cohesion: 0.19
Nodes (7): PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), PublicProfileRoute(), metadata, PublicProfilePageProps, metadata, ProfilePageProps

### Community 72 - "useAcademicTree"
Cohesion: 0.18
Nodes (12): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+4 more)

### Community 73 - "action-menu.tsx"
Cohesion: 0.17
Nodes (9): AdminDocumentMenu(), ActionMenu(), ActionMenuItem, ActionMenuProps, DesktopItem(), ItemIcon(), itemStyles(), MobileItem() (+1 more)

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.07
Nodes (27): AdminDocumentEditPageProps, metadata, DocumentEditContext, EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps, EditProfileContent() (+19 more)

### Community 76 - "admin-tree-content.tsx"
Cohesion: 0.12
Nodes (24): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+16 more)

### Community 77 - "filiere-detail-content.tsx"
Cohesion: 0.12
Nodes (16): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps (+8 more)

### Community 78 - "header.tsx"
Cohesion: 0.13
Nodes (13): AdminHeader(), AdminHeaderSearch(), AdminShell(), AdminSidebar(), instant, Header(), HeaderSearch(), PRESERVED_KEYS (+5 more)

### Community 79 - "moderation.ts"
Cohesion: 0.24
Nodes (10): ModerationReportCard(), FILTER_KEYS, useReportsSearch(), MODERATION_PAGE_SIZE, ModerationContext, moderationReportHref(), ModerationSearchState, parseModerationSearchState() (+2 more)

### Community 80 - "use-profile-documents.ts"
Cohesion: 0.36
Nodes (7): FavoritesList(), SKELETON_KEYS, useFavoriteDocuments(), useMyDocuments(), useProfileDocuments(), listFavoriteDocuments(), listMyDocuments()

### Community 81 - "client.ts"
Cohesion: 0.26
Nodes (7): PublicProfileView(), usePublicUserDocuments(), endpoints, listPublicUserDocuments(), ApiResponse, Paginated, PaginatedResponse

### Community 82 - "format.ts"
Cohesion: 0.36
Nodes (8): AdminDashboard(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, useAdminStats(), formatNumber(), formatSignedNumber()

### Community 83 - "src/index.ts"
Cohesion: 0.27
Nodes (7): useForgotPassword(), useRegister(), forgotPassword(), getMe(), getSession(), login(), register()

### Community 84 - "moderation-content.tsx"
Cohesion: 0.20
Nodes (7): metadata, ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useReports()

### Community 85 - "admin-recent-activity.tsx"
Cohesion: 0.17
Nodes (12): AdminRecentActivity(), ReportDetailView(), useAdminAudit(), AUDIT_ACTION_ICONS, AUDIT_ACTION_LABELS, AUDIT_TARGET_LABELS, getAuditTargetHref(), formatRelativeTime() (+4 more)

### Community 86 - "user.ts"
Cohesion: 0.24
Nodes (13): AdminSearchResults(), useAdminDocuments(), useAdminUsers(), CATEGORIE_CONTRIBUTION_LABELS, CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS (+5 more)

### Community 87 - "footer.tsx"
Cohesion: 0.38
Nodes (3): Footer(), FOOTER_LINKS, MOBILE_NAV_LINKS

### Community 88 - "api/reports.ts"
Cohesion: 0.18
Nodes (13): AdminNotifications(), ReportDetail(), ModerationDecisionInput, useModerationDecision(), useOpenReportsCount(), useReport(), applyModerationAction(), getReport() (+5 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.09
Nodes (10): metadata, SKELETON_KEYS, AdminDocumentsContent(), metadata, metadata, metadata, metadata, AdminPageGuard() (+2 more)

### Community 90 - "report-detail-content.tsx"
Cohesion: 0.36
Nodes (8): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetailError(), useModerationForm(), moderationDashboardHref(), getModerationReasonFieldCopy(), MODERATION_REASON_MAX_LENGTH, SignalementDetail

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.15
Nodes (9): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), useProfileDocumentBulkAction(), listAllPages(), useAllProfileDocuments() (+1 more)

### Community 92 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 93 - "entities.ts"
Cohesion: 0.14
Nodes (12): ReportStatus(), STATUS_TONES, STATUT_SIGNALEMENT_LABELS, Document, Enseignant, Filiere, ModerationAction, Niveau (+4 more)

### Community 94 - "lib/profile.ts"
Cohesion: 0.29
Nodes (7): ProfileTabContent(), filterProfileDocuments(), normalizeProfileSearch(), parseProfileTab(), PROFILE_TABS, EditProfileFormValues, editProfileSchema

### Community 95 - "react"
Cohesion: 0.14
Nodes (20): AdminDocumentsSearch, MobileFilterRow(), SearchFiltersProps, SheetOptions, DetailsStep(), TypeFilterRow(), FilterButton(), FilterField() (+12 more)

### Community 96 - "use-profile-summary.ts"
Cohesion: 0.33
Nodes (6): BADGE_ICONS, ProfileBadges(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge, ProfileBadgeIcon

### Community 97 - "public-profile-content.tsx"
Cohesion: 0.39
Nodes (6): PublicProfileContent(), usePublicProfileSummary(), usePublicUserProfile(), getPublicUserProfile(), buildPublicProfileBadges(), formatProfileAcademic()

### Community 99 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 100 - "filiere-filters.tsx"
Cohesion: 0.70
Nodes (4): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre()

### Community 101 - "use-download-document.ts"
Cohesion: 0.60
Nodes (4): DownloadVariables, saveFile(), useDownloadDocument(), downloadDocument()

### Community 106 - "next"
Cohesion: 0.09
Nodes (19): AdminAccess(), RegisterForm(), CharterContent(), COMMITMENTS, SANCTIONS, metadata, NewDocumentFlow(), metadata (+11 more)

## Knowledge Gaps
- **484 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+479 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 648 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin/moderation/[id]/page.tsx`, `admin-users-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `login-screen.tsx`, `lucide-react`, `entity-dialog.tsx`, `documents-content.tsx`, `pdf-viewer.tsx`, `document-card.tsx`, `ue-documents-content.tsx`, `routes.ts`, `button.tsx`, `forgot-password-screen.tsx`, `admin-academic-tree.ts`, `cn`, `academic-navigation.ts`, `use-new-document-flow.ts`, `api/documents.ts`, `container.tsx`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `skeleton.tsx`, `admin-documents-content.tsx`, `profile-skeleton.tsx`, `useAcademicTree`, `action-menu.tsx`, `app/layout.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `filiere-detail-content.tsx`, `header.tsx`, `moderation.ts`, `use-profile-documents.ts`, `format.ts`, `moderation-content.tsx`, `footer.tsx`, `admin-page-guard.tsx`, `profile-document-grid.tsx`, `public-profile-content.tsx`, `next`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `useSession`, `login-screen.tsx`, `lucide-react`, `documents-content.tsx`, `pdf-viewer.tsx`, `document-card.tsx`, `routes.ts`, `button.tsx`, `forgot-password-screen.tsx`, `admin-academic-tree.ts`, `use-new-document-flow.ts`, `container.tsx`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `skeleton.tsx`, `profile-content.tsx`, `admin-documents-content.tsx`, `useAcademicTree`, `action-menu.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `filiere-detail-content.tsx`, `header.tsx`, `format.ts`, `AuthSelect`, `entities.ts`, `react`, `OnboardingFlow`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Why does `ApiError` connect `handlers.ts` to `document-detail-page.tsx`, `public-profile-content.tsx`, `mocks/admin-academic.ts`, `mocks/users.ts`, `admin-users-content.tsx`, `routes.ts`, `edit-document-content.tsx`, `forgot-password-screen.tsx`, `client.ts`, `src/index.ts`, `mocks/admin.ts`, `report-detail-content.tsx`, `mocks/reports.ts`, `use-new-document-flow.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _484 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/reports.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1282051282051282 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10160427807486631 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13227513227513227 - nodes in this community are weakly interconnected._