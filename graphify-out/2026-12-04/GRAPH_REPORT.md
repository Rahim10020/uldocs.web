# Graph Report - uldocs  (2026-12-04)

## Corpus Check
- 393 files · ~128,301 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1972 nodes · 6018 edges · 94 communities (80 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `552c2795`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- report-detail-content.tsx
- mocks/admin-academic.ts
- moderation-content.tsx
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
- cn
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
- academic-navigation.ts
- mocks/admin.ts
- useNewDocumentFlow
- admin-documents-content.tsx
- src/index.ts
- useAcademicTree
- admin-audit-content.tsx
- document-detail-page.tsx
- profile-content.tsx
- skeleton.tsx
- mocks/users.ts
- use-admin-settings.ts
- lib/document-upload.ts
- use-new-document-flow.ts
- public-profile-content.tsx
- academic-content.test.ts
- react
- app/layout.tsx
- edit-document-content.tsx
- admin-tree-content.tsx
- upload-step.tsx
- header.tsx
- profil/page.tsx
- new-document-form.tsx
- recherche/page.tsx
- AdminSettingsContent
- filieres/[id]/page.tsx
- arborescence/page.tsx
- document-detail.ts
- admin/documents/[id]/modifier/page.tsx
- search-pagination.tsx
- next
- admin-settings-content.tsx
- profile-document-grid.tsx
- search-filters.tsx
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
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts
- `TabLink()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/profil/components/profile-tabs.tsx → apps/web/lib/utils.ts
- `ReportPage()` --calls--> `useAdminSettings()`  [EXTRACTED]
  apps/web/app/(main)/signaler-un-probleme/page.tsx → apps/web/hooks/use-admin-settings.ts

## Import Cycles
- None detected.

## Communities (94 total, 5 thin omitted)

### Community 0 - "report-detail-content.tsx"
Cohesion: 0.19
Nodes (8): AdminModerationReportPageProps, metadata, ReportDetail(), ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps, useReport()

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "moderation-content.tsx"
Cohesion: 0.06
Nodes (48): metadata, AdminNotifications(), ModerationAccess(), ModerationContent(), ModerationDashboard(), ModerationFilters(), ModerationFiltersProps, ModerationReportCard() (+40 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (31): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+23 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.10
Nodes (34): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+26 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "useSession"
Cohesion: 0.16
Nodes (19): AdminAccountMenu(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, DesktopAccountMenu(), DocumentCardAction(), MobileMenu() (+11 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.08
Nodes (23): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+15 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.22
Nodes (19): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+11 more)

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
Cohesion: 0.09
Nodes (35): AdminAcademicCounts, AdminFaculteBulkDeleteResult, AdminFaculteTree, AdminFiliereCreatePayload, AdminNiveauCreatePayload, AdminSemestreUpdatePayload, ApiResponse, DocumentCreatePayload (+27 more)

### Community 15 - "lucide-react"
Cohesion: 0.17
Nodes (12): DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant, DownloadButton(), FavoriteButton() (+4 more)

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
Cohesion: 0.13
Nodes (19): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+11 more)

### Community 24 - "container.tsx"
Cohesion: 0.12
Nodes (13): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CharterContent(), COMMITMENTS, SANCTIONS (+5 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.18
Nodes (22): getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), ensureActionable(), getMockReport() (+14 more)

### Community 28 - "cn"
Cohesion: 0.08
Nodes (27): FAQ_ITEMS, FaqSection(), DocumentActionBar(), PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PageStepper() (+19 more)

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
Cohesion: 0.12
Nodes (18): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+10 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-card.tsx"
Cohesion: 0.10
Nodes (22): SimilarDocumentCard(), ReportDetailView(), ProfileStats(), ProfileStatsProps, CardVariant, DocumentCardProps, DownloadsMeta(), GridContent() (+14 more)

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
Cohesion: 0.11
Nodes (21): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SKELETON_KEYS, UeDocumentsContent(), UeDocumentsSkeleton() (+13 more)

### Community 42 - "onboarding-flow.tsx"
Cohesion: 0.16
Nodes (15): AuthDialog(), getFocusableElements(), handleKeyDown(), Step, STEP_CONTENT, STEPS, AuthSelect(), handleKeyDown() (+7 more)

### Community 43 - "button.tsx"
Cohesion: 0.14
Nodes (16): AdminFloatingControls(), RegisterSuccess(), SUGGESTIONS, DocumentReportDialog(), getFocusableElements(), handleKeyDown(), Button(), ButtonLinkProps (+8 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.06
Nodes (37): AuthLink(), AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), OnboardingFlow(), handleContinue(), handleFinish() (+29 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.12
Nodes (36): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+28 more)

### Community 50 - "edit-profile-content.tsx"
Cohesion: 0.15
Nodes (11): EditProfileContent(), EditProfilePanel(), metadata, AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, ProfileAcademicInfo, resolveAcademicSelection() (+3 more)

### Community 51 - "academic-navigation.ts"
Cohesion: 0.15
Nodes (20): SearchFilters(), FiliereDetailContent(), FiliereFilters(), useFiliereFilters(), formatNiveau(), formatSemestre(), AcademicFiliere, AcademicNiveau (+12 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (29): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+21 more)

### Community 58 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 60 - "admin-documents-content.tsx"
Cohesion: 0.12
Nodes (18): AdminDocumentMenu(), AdminDocumentsContent(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), useAdminDocumentFilterOptions(), AdminDocumentsToolbar(), SearchResultsHeader(), SelectionCheckbox() (+10 more)

### Community 61 - "src/index.ts"
Cohesion: 0.05
Nodes (72): FavoritesList(), EditProfileForm(), useAdminAudit(), useAdminDocumentBulkDelete(), UpdateAdminUserVariables, useDeleteDocument(), DownloadVariables, saveFile() (+64 more)

### Community 62 - "useAcademicTree"
Cohesion: 0.11
Nodes (19): AdminDocumentsSkeleton(), SKELETON_KEYS, Hero(), HomeContent(), DocumentsContent(), EmptyResults(), EditDocumentPanel(), metadata (+11 more)

### Community 63 - "admin-audit-content.tsx"
Cohesion: 0.07
Nodes (48): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone (+40 more)

### Community 64 - "document-detail-page.tsx"
Cohesion: 0.14
Nodes (14): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentMobileBar(), SIMILAR_SKELETON_KEYS, SimilarDocuments(), EditDocumentContent(), DocumentPageProps (+6 more)

### Community 65 - "profile-content.tsx"
Cohesion: 0.16
Nodes (14): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileTabs(), ProfileLocked() (+6 more)

### Community 66 - "skeleton.tsx"
Cohesion: 0.14
Nodes (9): AdminUsersSkeleton(), AdminShellSkeleton(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, NewDocumentFlow(), NewDocumentForm(), metadata (+1 more)

### Community 67 - "mocks/users.ts"
Cohesion: 0.12
Nodes (18): analyses, anglais, clearStoredSessionUserId(), droitPrive, economie, genieLogiciel, getMockSessionUser(), getSessionStorage() (+10 more)

### Community 68 - "use-admin-settings.ts"
Cohesion: 0.21
Nodes (9): Header(), PlatformAvailability(), ADMIN_SETTINGS_QUERY_KEY, useAdminSettings(), useUpdateAdminSettings(), getAdminSettings(), updateAdminSettings(), AdminSettings (+1 more)

### Community 69 - "lib/document-upload.ts"
Cohesion: 0.16
Nodes (17): handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, getDocumentFormat(), getFileExtension() (+9 more)

### Community 70 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (10): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+2 more)

### Community 71 - "public-profile-content.tsx"
Cohesion: 0.15
Nodes (13): DocumentsQuery, PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), PublicProfileContent(), PublicProfileView(), PublicProfileDocuments(), PublicProfileRoute(), metadata (+5 more)

### Community 72 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 73 - "react"
Cohesion: 0.11
Nodes (20): AuthDialogProps, ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps, TONE_STYLES, DocumentOwnerMenu(), DocumentOwnerMenuProps (+12 more)

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.14
Nodes (12): DocumentEditContext, EditDocumentForm(), EditDocumentSkeleton(), EditDocumentPageProps, getAcademicCascadeOptions(), resolveAcademicSelectionByUe(), DOCUMENT_DESCRIPTION_MAX_LENGTH, DOCUMENT_TITLE_MAX_LENGTH (+4 more)

### Community 76 - "admin-tree-content.tsx"
Cohesion: 0.09
Nodes (48): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+40 more)

### Community 77 - "upload-step.tsx"
Cohesion: 0.42
Nodes (7): ContributeSection(), UploadStep(), fileSizeInKiloOctets(), MAX_UPLOAD_FILES, uploadAccept(), uploadFormatsLabel(), uploadSizeLabel()

### Community 78 - "header.tsx"
Cohesion: 0.17
Nodes (12): AdminHeader(), AdminHeaderSearch(), UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, HeaderSearch() (+4 more)

### Community 79 - "profil/page.tsx"
Cohesion: 0.32
Nodes (5): ProfileContent(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 80 - "new-document-form.tsx"
Cohesion: 0.36
Nodes (5): ClassificationStep(), ConfirmCancelDialog(), SuccessStep(), NewDocumentFlowController, academicYearOptions()

### Community 81 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 83 - "filieres/[id]/page.tsx"
Cohesion: 0.33
Nodes (3): FiliereDetailSkeleton(), FilierePageProps, metadata

### Community 85 - "document-detail.ts"
Cohesion: 0.15
Nodes (22): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), ReactionVariables, useDocumentReaction(), setDocumentReaction() (+14 more)

### Community 87 - "search-pagination.tsx"
Cohesion: 0.50
Nodes (3): getPageItems(), PageItem, SearchPagination()

### Community 89 - "next"
Cohesion: 0.16
Nodes (8): metadata, metadata, metadata, metadata, AdminAccess(), AdminPageGuard(), nextConfig, next

### Community 90 - "admin-settings-content.tsx"
Cohesion: 0.15
Nodes (10): ConfigurationSection(), Section, SECTIONS, SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), Toggle(), ToggleProps (+2 more)

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.13
Nodes (12): PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, TabLink(), useProfileDocumentBulkAction(), listAllPages(), useAllProfileDocuments(), filterProfileDocuments() (+4 more)

### Community 95 - "search-filters.tsx"
Cohesion: 0.11
Nodes (23): AdminDocumentsSearch, MobileFilterRow(), SearchFiltersProps, SheetOptions, DetailsStep(), TypeFilterRow(), TypeChip(), UeTypeChips() (+15 more)

### Community 106 - "routes.ts"
Cohesion: 0.12
Nodes (12): AuthMobileTopBar(), FavoritesContent(), SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS, Footer() (+4 more)

## Knowledge Gaps
- **499 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+494 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 671 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `report-detail-content.tsx`, `moderation-content.tsx`, `admin-users-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `lucide-react`, `entity-dialog.tsx`, `container.tsx`, `cn`, `document-card.tsx`, `ue-documents-content.tsx`, `onboarding-flow.tsx`, `button.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `academic-navigation.ts`, `admin-documents-content.tsx`, `src/index.ts`, `useAcademicTree`, `admin-audit-content.tsx`, `document-detail-page.tsx`, `skeleton.tsx`, `use-admin-settings.ts`, `use-new-document-flow.ts`, `public-profile-content.tsx`, `app/layout.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `upload-step.tsx`, `header.tsx`, `profil/page.tsx`, `recherche/page.tsx`, `filieres/[id]/page.tsx`, `arborescence/page.tsx`, `admin/documents/[id]/modifier/page.tsx`, `search-pagination.tsx`, `next`, `admin-settings-content.tsx`, `profile-document-grid.tsx`, `search-filters.tsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `moderation-content.tsx`, `useSession`, `lucide-react`, `container.tsx`, `document-card.tsx`, `ue-documents-content.tsx`, `onboarding-flow.tsx`, `button.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `admin-documents-content.tsx`, `useAcademicTree`, `admin-audit-content.tsx`, `skeleton.tsx`, `react`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `upload-step.tsx`, `header.tsx`, `new-document-form.tsx`, `AdminSettingsContent`, `document-detail.ts`, `search-pagination.tsx`, `admin-settings-content.tsx`, `profile-document-grid.tsx`, `search-filters.tsx`, `routes.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `report-detail-content.tsx`, `moderation-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `container.tsx`, `ue-documents-content.tsx`, `button.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `edit-profile-content.tsx`, `academic-navigation.ts`, `useAcademicTree`, `admin-audit-content.tsx`, `skeleton.tsx`, `public-profile-content.tsx`, `react`, `app/layout.tsx`, `header.tsx`, `profil/page.tsx`, `recherche/page.tsx`, `AdminSettingsContent`, `filieres/[id]/page.tsx`, `arborescence/page.tsx`, `document-detail.ts`, `admin/documents/[id]/modifier/page.tsx`, `profile-document-grid.tsx`, `routes.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _499 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `moderation-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05839727195225917 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1036036036036036 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09966777408637874 - nodes in this community are weakly interconnected._