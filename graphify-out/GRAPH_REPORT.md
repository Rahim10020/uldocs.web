# Graph Report - uldocs  (2026-12-02)

## Corpus Check
- 384 files · ~128,757 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1911 nodes · 5730 edges · 99 communities (87 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `031433c3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ue-documents-content.tsx
- mocks/admin-academic.ts
- report-detail-content.tsx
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
- react
- DocumentDetail
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- home-content.tsx
- categories-content.tsx
- devDependencies
- routes/documents.ts
- mocks/reports.ts
- admin-tree-content.tsx
- uldocs
- use-admin-academic-mutations.ts
- Product Brief : UL Docs
- mocks/academic.ts
- scripts
- document-card.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- useSession
- web/AGENTS.md
- cn
- confirm-dialog.tsx
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- admin-academic-tree.ts
- pdf-viewer.tsx
- button.tsx
- mocks/admin.ts
- footer.tsx
- useNewDocumentFlow
- api/documents.ts
- lib/document-upload.ts
- admin-evolution-chart.tsx
- document-detail-page.tsx
- document-detail.ts
- edit-profile-content.tsx
- mocks/users.ts
- query-keys.ts
- academic-content.test.ts
- api.ts
- client.ts
- admin/moderation/[id]/page.tsx
- DocumentListItem
- app/layout.tsx
- academic-selection.ts
- AdminTreeContent
- filiere-detail-content.tsx
- lucide-react
- [id]/modifier/page.tsx
- academic-navigation.ts
- academic-labels.ts
- src/index.ts
- container.tsx
- document-edit-schema.ts
- use-new-document-flow.ts
- queryKeys
- next
- use-favorite-document.ts
- profile-document-grid.tsx
- auth-select.tsx
- lib/profile.ts
- Button
- server.ts
- useAcademicTree
- clampPage
- user.ts
- filiere-filters.tsx
- use-download-document.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 142 edges
2. `react` - 105 edges
3. `lucide-react` - 90 edges
4. `mockRequest()` - 69 edges
5. `routes` - 67 edges
6. `apiFetch()` - 48 edges
7. `next` - 48 edges
8. `ApiError` - 44 edges
9. `useSession()` - 42 edges
10. `Button()` - 37 edges

## Surprising Connections (you probably didn't know these)
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `MobileFilterRow()` --calls--> `useHorizontalScroll()`  [EXTRACTED]
  apps/web/app/(main)/documents/components/search-filters.tsx → apps/web/hooks/use-horizontal-scroll.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (99 total, 3 thin omitted)

### Community 0 - "ue-documents-content.tsx"
Cohesion: 0.13
Nodes (15): EmptyResults(), SUGGESTIONS, UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, CategorySection() (+7 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "report-detail-content.tsx"
Cohesion: 0.07
Nodes (47): ModerationAccess(), ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationDecisionForm(), ReportDecisionSummary() (+39 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (33): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+25 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.12
Nodes (24): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+16 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "mobile-menu.tsx"
Cohesion: 0.14
Nodes (20): AdminAccountMenu(), RegisterSuccess(), UeDocumentsEmpty(), MyDocumentsPage(), ProfileSettingsPage(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+12 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (22): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+14 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.20
Nodes (20): DocumentsContent(), DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch() (+12 more)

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
Cohesion: 0.22
Nodes (11): EntityDialog(), dismiss(), AuthDialogProps, DocumentReportDialog(), getFocusableElements(), handleKeyDown(), FilterSheet(), Modal() (+3 more)

### Community 15 - "DocumentDetail"
Cohesion: 0.21
Nodes (11): DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentShareButton(), ShareVariant, FavoriteButton(), useFavoriteToggle() (+3 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.18
Nodes (28): request(), ApiError, getUeContext(), updateMockAdminUser(), createMockDocument(), updateMockDocument(), delay(), mockRequest() (+20 more)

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
Nodes (11): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentSection(), DocumentSectionProps, Accordion() (+3 more)

### Community 24 - "categories-content.tsx"
Cohesion: 0.18
Nodes (10): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+2 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.14
Nodes (27): getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), ensureActionable(), getMockReport() (+19 more)

### Community 28 - "admin-tree-content.tsx"
Cohesion: 0.32
Nodes (5): SKELETON_KEYS, AdminTreeToolbar(), useAdminAcademicTree(), PARENT_KIND, getAdminAcademicTree()

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "use-admin-academic-mutations.ts"
Cohesion: 0.11
Nodes (46): useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre(), useCreateAdminUe(), useDeleteAdminFaculte() (+38 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.09
Nodes (26): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), MockFiliere, MockNiveau, MockSemestre (+18 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-card.tsx"
Cohesion: 0.11
Nodes (24): DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ReportDetailView(), ProfileStats(), ProfileStatsProps, CardVariant (+16 more)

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

### Community 40 - "useSession"
Cohesion: 0.13
Nodes (8): AdminHeader(), AdminShell(), instant, NewDocumentFlow(), metadata, FavoritesContent(), metadata, useSession()

### Community 42 - "cn"
Cohesion: 0.19
Nodes (13): AdminFloatingControls(), TypeChip(), UeTypeChips(), ActionMenuProps, DesktopItem(), ItemIcon(), itemStyles(), MobileItem() (+5 more)

### Community 43 - "confirm-dialog.tsx"
Cohesion: 0.17
Nodes (10): INITIAL_NOTIFICATIONS, ProfileSettings(), ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps, TONE_STYLES, buttonStyles() (+2 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.05
Nodes (43): AdminAccess(), AuthDialog(), getFocusableElements(), handleKeyDown(), AuthLink(), AuthModal(), ForgotPasswordScreen(), LoginForm() (+35 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (31): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+23 more)

### Community 50 - "pdf-viewer.tsx"
Cohesion: 0.11
Nodes (13): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PdfToolbar(), PAGE_WIDTH_CLASS, pageElementId(), PdfPage() (+5 more)

### Community 51 - "button.tsx"
Cohesion: 0.14
Nodes (13): ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), DocumentCard(), ButtonLinkProps, ButtonProps, ButtonSize (+5 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (29): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+21 more)

### Community 58 - "footer.tsx"
Cohesion: 0.24
Nodes (4): Footer(), Header(), FOOTER_LINKS, MOBILE_NAV_LINKS

### Community 60 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): NewDocumentForm(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed() (+3 more)

### Community 61 - "api/documents.ts"
Cohesion: 0.15
Nodes (16): useAdminDocumentBulkDelete(), ReactionVariables, BulkAction, useReportDocument(), UpdateDocumentVariables, useUpdateDocument(), deleteDocument(), getDocument() (+8 more)

### Community 62 - "lib/document-upload.ts"
Cohesion: 0.15
Nodes (21): UploadStep(), handleFilesAdd(), academicYearOptions(), addFilesToSelection(), currentAcademicYear(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+13 more)

### Community 63 - "admin-evolution-chart.tsx"
Cohesion: 0.08
Nodes (35): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone (+27 more)

### Community 64 - "document-detail-page.tsx"
Cohesion: 0.12
Nodes (14): DocumentActionBar(), DocumentDetailPage(), DocumentDetailSkeleton(), DocumentOptionsSheet(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentPageProps (+6 more)

### Community 65 - "document-detail.ts"
Cohesion: 0.11
Nodes (18): DocumentReaction(), vote(), ReactionVariant, VOTES, PdfViewer(), DocumentCardAction(), DocumentOwnerMenu(), useDocumentReaction() (+10 more)

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.25
Nodes (4): EditProfileContent(), metadata, EditProfileFormValues, editProfileSchema

### Community 67 - "mocks/users.ts"
Cohesion: 0.11
Nodes (21): analyses, anglais, clearStoredSessionUserId(), CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser() (+13 more)

### Community 68 - "query-keys.ts"
Cohesion: 0.23
Nodes (14): UpdateAdminUserVariables, useAdminUserUpdate(), getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser() (+6 more)

### Community 69 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 70 - "api.ts"
Cohesion: 0.09
Nodes (30): AdminAcademicCounts, AdminFaculteTree, AdminFiliereNode, AdminNiveauNode, AdminSemestreNode, AdminUeNode, ApiResponse, DocumentCreatePayload (+22 more)

### Community 71 - "client.ts"
Cohesion: 0.24
Nodes (8): ModerationDashboard(), useOpenReportsCount(), useReports(), endpoints, getReport(), listReports(), Paginated, ReportSearchParams

### Community 72 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 73 - "DocumentListItem"
Cohesion: 0.21
Nodes (6): AdminDocumentMenu(), DocumentOwnerMenuProps, ActionMenu(), ActionMenuItem, useDeleteDocument(), DocumentListItem

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "academic-selection.ts"
Cohesion: 0.23
Nodes (10): EditDocumentForm(), EditProfilePanel(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions(), ProfileAcademicInfo, resolveAcademicSelection() (+2 more)

### Community 77 - "filiere-detail-content.tsx"
Cohesion: 0.11
Nodes (18): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps (+10 more)

### Community 78 - "lucide-react"
Cohesion: 0.14
Nodes (17): AdminHeaderSearch(), AdminMobileMenu(), AdminNotifications(), AdminSidebar(), AuthMobileTopBar(), FavoritesList(), SKELETON_KEYS, PRESERVED_KEYS (+9 more)

### Community 79 - "[id]/modifier/page.tsx"
Cohesion: 0.33
Nodes (3): EditDocumentContent(), EditDocumentSkeleton(), EditDocumentPageProps

### Community 80 - "academic-navigation.ts"
Cohesion: 0.18
Nodes (17): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+9 more)

### Community 81 - "academic-labels.ts"
Cohesion: 0.14
Nodes (14): CATEGORIE_FACULTE_LABELS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS, NODE_KIND_PLURAL_LABELS, AdminAcademicEntityKind, AdminAcademicEntityValues (+6 more)

### Community 83 - "src/index.ts"
Cohesion: 0.23
Nodes (11): EditProfileForm(), useRegister(), useUpdateProfile(), getMe(), getSession(), login(), register(), updateProfile() (+3 more)

### Community 84 - "container.tsx"
Cohesion: 0.15
Nodes (7): CharterContent(), COMMITMENTS, SANCTIONS, metadata, metadata, HeaderShell(), Container()

### Community 85 - "document-edit-schema.ts"
Cohesion: 0.16
Nodes (10): DOCUMENT_DESCRIPTION_MAX_LENGTH, DOCUMENT_TITLE_MAX_LENGTH, documentEditSchema, DocumentEditValues, toDocumentUpdatePayload(), documentMetadataSchema, DocumentMetadataValues, validValues (+2 more)

### Community 86 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (10): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+2 more)

### Community 87 - "queryKeys"
Cohesion: 0.38
Nodes (8): useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), listFavoriteDocuments(), listMyDocuments(), queryKeys

### Community 89 - "next"
Cohesion: 0.07
Nodes (20): metadata, SKELETON_KEYS, metadata, metadata, metadata, metadata, AdminSearchSkeleton(), metadata (+12 more)

### Community 90 - "use-favorite-document.ts"
Cohesion: 0.39
Nodes (7): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite()

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.14
Nodes (17): AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, DocumentCardSkeleton(), getPageItems(), PageItem (+9 more)

### Community 92 - "auth-select.tsx"
Cohesion: 0.27
Nodes (9): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), AuthSelectOption, AuthSelectProps (+1 more)

### Community 93 - "lib/profile.ts"
Cohesion: 0.07
Nodes (30): BADGE_ICONS, ProfileBadges(), ProfileContent(), DocumentsQuery, ProfileDocumentGrid(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser (+22 more)

### Community 95 - "Button"
Cohesion: 0.12
Nodes (22): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), MobileFilterRow(), SearchFiltersProps, SheetOptions, TypeFilterRow() (+14 more)

### Community 100 - "useAcademicTree"
Cohesion: 0.19
Nodes (14): EditDocumentPanel(), ProfileDetails(), PublicProfileContent(), PublicProfileView(), useAcademicTree(), useProfileSummary(), usePublicProfileSummary(), usePublicUserProfile() (+6 more)

### Community 101 - "clampPage"
Cohesion: 0.60
Nodes (5): PageStepper(), commit(), PagePicker(), commit(), clampPage()

### Community 103 - "user.ts"
Cohesion: 0.23
Nodes (13): AdminSearchContent(), AdminSearchResults(), useAdminDocuments(), useAdminUsers(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS (+5 more)

### Community 105 - "filiere-filters.tsx"
Cohesion: 0.70
Nodes (4): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre()

### Community 106 - "use-download-document.ts"
Cohesion: 0.39
Nodes (7): DownloadButton(), DownloadVariables, saveFile(), useDownloadAction(), download(), useDownloadDocument(), downloadDocument()

## Knowledge Gaps
- **483 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+478 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 644 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `ue-documents-content.tsx`, `report-detail-content.tsx`, `admin-users-content.tsx`, `mobile-menu.tsx`, `use-documents-search.ts`, `web/package.json`, `DocumentDetail`, `home-content.tsx`, `categories-content.tsx`, `admin-tree-content.tsx`, `document-card.tsx`, `useSession`, `cn`, `confirm-dialog.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `pdf-viewer.tsx`, `button.tsx`, `footer.tsx`, `api/documents.ts`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `admin/moderation/[id]/page.tsx`, `DocumentListItem`, `app/layout.tsx`, `filiere-detail-content.tsx`, `lucide-react`, `[id]/modifier/page.tsx`, `academic-navigation.ts`, `container.tsx`, `use-new-document-flow.ts`, `queryKeys`, `next`, `profile-document-grid.tsx`, `auth-select.tsx`, `lib/profile.ts`, `Button`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `ue-documents-content.tsx`, `report-detail-content.tsx`, `mobile-menu.tsx`, `react`, `DocumentDetail`, `home-content.tsx`, `categories-content.tsx`, `admin-tree-content.tsx`, `document-card.tsx`, `confirm-dialog.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `pdf-viewer.tsx`, `button.tsx`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `document-detail.ts`, `DocumentListItem`, `academic-selection.ts`, `AdminTreeContent`, `filiere-detail-content.tsx`, `lucide-react`, `container.tsx`, `next`, `profile-document-grid.tsx`, `auth-select.tsx`, `lib/profile.ts`, `Button`, `use-download-document.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `ue-documents-content.tsx`, `admin-users-content.tsx`, `mobile-menu.tsx`, `web/package.json`, `react`, `DocumentDetail`, `home-content.tsx`, `categories-content.tsx`, `document-card.tsx`, `useSession`, `cn`, `confirm-dialog.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `pdf-viewer.tsx`, `button.tsx`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `document-detail.ts`, `edit-profile-content.tsx`, `DocumentListItem`, `filiere-detail-content.tsx`, `container.tsx`, `next`, `profile-document-grid.tsx`, `auth-select.tsx`, `lib/profile.ts`, `Button`, `user.ts`, `use-download-document.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _483 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ue-documents-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12666666666666668 - nodes in this community are weakly interconnected._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06821787414066631 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09388335704125178 - nodes in this community are weakly interconnected._