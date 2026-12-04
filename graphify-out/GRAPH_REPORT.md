# Graph Report - uldocs  (2026-12-04)

## Corpus Check
- 384 files · ~123,088 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1911 nodes · 5732 edges · 104 communities (91 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b35fcb63`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ue-documents-content.tsx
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
- use-admin-academic-tree.ts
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
- next
- web/AGENTS.md
- search-filters.tsx
- confirm-dialog.tsx
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- admin-academic-tree.ts
- cn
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
- public-profile-content.tsx
- api.ts
- @tanstack/react-query
- lucide-react
- DocumentListItem
- app/layout.tsx
- edit-document-content.tsx
- admin-tree-content.tsx
- filiere-detail-content.tsx
- routes.ts
- document-card-action.tsx
- lib/profile.ts
- academic-labels.ts
- format.ts
- src/index.ts
- container.tsx
- document-upload-schema.ts
- use-new-document-flow.ts
- use-profile-documents.ts
- api/reports.ts
- admin-page-guard.tsx
- use-favorite-document.ts
- profile-document-grid.tsx
- auth-select.tsx
- profile-content.tsx
- moderation-content.tsx
- admin-documents-filters.tsx
- admin-recent-activity.tsx
- action-menu.tsx
- server.ts
- (admin)/layout.tsx
- api/users.ts
- PdfViewer
- user.ts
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
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts
- `TabLink()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/profil/components/profile-tabs.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (104 total, 4 thin omitted)

### Community 0 - "ue-documents-content.tsx"
Cohesion: 0.14
Nodes (12): EmptyResults(), SUGGESTIONS, UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, DocumentResults() (+4 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "report-detail-content.tsx"
Cohesion: 0.06
Nodes (43): AdminModerationReportPageProps, metadata, ModerationAccess(), ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), ReportStatus(), STATUS_TONES (+35 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.08
Nodes (36): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+28 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.12
Nodes (22): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+14 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "useSession"
Cohesion: 0.16
Nodes (19): AdminAccountMenu(), UeDocumentsEmpty(), MyDocumentsPage(), ProfileSettingsPage(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps (+11 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (22): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+14 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.20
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

### Community 14 - "react"
Cohesion: 0.25
Nodes (9): AuthDialogProps, DocumentReportDialog(), getFocusableElements(), handleKeyDown(), FilterSheet(), Modal(), useBodyScrollLock(), getMotionDuration() (+1 more)

### Community 15 - "DocumentDetail"
Cohesion: 0.23
Nodes (10): DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentShareButton(), ShareVariant, FavoriteButton(), useFavoriteToggle(), toggle() (+2 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.19
Nodes (25): getUeContext(), buildAdminUserList(), updateMockAdminUser(), createMockDocument(), updateMockDocument(), delay(), mockRequest(), parseAdminSearchParams() (+17 more)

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
Cohesion: 0.15
Nodes (12): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+4 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.15
Nodes (27): request(), ApiError, getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed() (+19 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "use-admin-academic-mutations.ts"
Cohesion: 0.16
Nodes (29): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+21 more)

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
Cohesion: 0.13
Nodes (15): AdminDocumentsSkeleton(), SKELETON_KEYS, CardVariant, DocumentCardProps, DocumentCardSkeleton(), GridContent(), RatingMeta(), SearchListContent() (+7 more)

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

### Community 40 - "next"
Cohesion: 0.15
Nodes (8): CharterContent(), COMMITMENTS, SANCTIONS, metadata, FavoritesContent(), metadata, nextConfig, next

### Community 42 - "search-filters.tsx"
Cohesion: 0.23
Nodes (10): MobileFilterRow(), SearchFiltersProps, SheetOptions, TypeChip(), UeTypeChips(), Carousel(), ScrollArrowButton(), useHorizontalScroll() (+2 more)

### Community 43 - "confirm-dialog.tsx"
Cohesion: 0.20
Nodes (10): ConfirmCancelDialog(), INITIAL_NOTIFICATIONS, ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps, TONE_STYLES, buttonStyles() (+2 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.05
Nodes (43): AdminAccess(), AuthDialog(), getFocusableElements(), handleKeyDown(), AuthLink(), AuthModal(), ForgotPasswordScreen(), LoginForm() (+35 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (30): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+22 more)

### Community 50 - "cn"
Cohesion: 0.13
Nodes (15): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PdfToolbar(), PAGE_WIDTH_CLASS, pageElementId(), PdfPage() (+7 more)

### Community 51 - "button.tsx"
Cohesion: 0.17
Nodes (13): AdminFloatingControls(), ClassificationStep(), DetailsStep(), SuccessStep(), Button(), ButtonLinkProps, ButtonProps, ButtonSize (+5 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (28): AUDIT_ENTRIES, AUDIT_NOW, buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers(), getMetricTotal() (+20 more)

### Community 58 - "footer.tsx"
Cohesion: 0.24
Nodes (4): Footer(), Header(), FOOTER_LINKS, MOBILE_NAV_LINKS

### Community 60 - "useNewDocumentFlow"
Cohesion: 0.11
Nodes (12): NewDocumentForm(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed() (+4 more)

### Community 61 - "api/documents.ts"
Cohesion: 0.18
Nodes (13): ReactionVariables, useReportDocument(), UpdateDocumentVariables, useUpdateDocument(), getDocument(), listDocuments(), reportDocument(), setDocumentReaction() (+5 more)

### Community 62 - "lib/document-upload.ts"
Cohesion: 0.16
Nodes (19): UploadStep(), handleFilesAdd(), addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, fileSizeInKiloOctets(), getDocumentFormat() (+11 more)

### Community 63 - "admin-evolution-chart.tsx"
Cohesion: 0.09
Nodes (29): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, AdminDocumentsContent() (+21 more)

### Community 64 - "document-detail-page.tsx"
Cohesion: 0.12
Nodes (15): DocumentActionBar(), DocumentDetailPage(), DocumentDetailSkeleton(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS (+7 more)

### Community 65 - "document-detail.ts"
Cohesion: 0.20
Nodes (14): DocumentReaction(), vote(), ReactionVariant, VOTES, useDocumentReaction(), applyReaction(), BreadcrumbItem, buildDocumentBreadcrumb() (+6 more)

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.15
Nodes (13): EditProfileContent(), EditProfilePanel(), metadata, ProfileLocked(), useAcademicTree(), usePublicProfileSummary(), resolveAcademicSelection(), getAcademicTree() (+5 more)

### Community 67 - "mocks/users.ts"
Cohesion: 0.11
Nodes (22): analyses, anglais, clearStoredSessionUserId(), CURRENT_USER, droitPrive, economie, genieLogiciel, getMockSessionUser() (+14 more)

### Community 68 - "query-keys.ts"
Cohesion: 0.21
Nodes (15): UpdateAdminUserVariables, useAdminUserUpdate(), getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser() (+7 more)

### Community 69 - "public-profile-content.tsx"
Cohesion: 0.12
Nodes (10): DocumentsQuery, ProfileDocumentGrid(), PublicProfileContent(), PublicProfileDocuments(), PublicProfileRoute(), metadata, PublicProfilePageProps, useProfileDocumentBulkAction() (+2 more)

### Community 70 - "api.ts"
Cohesion: 0.10
Nodes (28): AdminAcademicCounts, AdminFaculteTree, AdminFiliereNode, AdminNiveauNode, AdminSemestreNode, AdminUeNode, ApiResponse, DocumentCreatePayload (+20 more)

### Community 71 - "@tanstack/react-query"
Cohesion: 0.48
Nodes (5): ModerationDashboard(), useOpenReportsCount(), useReports(), listReports(), @tanstack/react-query

### Community 72 - "lucide-react"
Cohesion: 0.20
Nodes (10): metadata, AdminHeader(), AdminMobileMenu(), AdminPlaceholder(), AdminShell(), AdminSidebar(), ADMIN_NAV_ITEMS, AdminNavItem (+2 more)

### Community 73 - "DocumentListItem"
Cohesion: 0.18
Nodes (8): AdminDocumentMenu(), DocumentOwnerMenuProps, ActionMenu(), ActionMenuItem, useAdminDocumentBulkDelete(), useDeleteDocument(), deleteDocument(), DocumentListItem

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.13
Nodes (16): EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps, AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions() (+8 more)

### Community 76 - "admin-tree-content.tsx"
Cohesion: 0.13
Nodes (22): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+14 more)

### Community 77 - "filiere-detail-content.tsx"
Cohesion: 0.06
Nodes (49): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SearchFilters(), FiliereDetailContent(), FiliereDetailSkeleton() (+41 more)

### Community 78 - "routes.ts"
Cohesion: 0.17
Nodes (10): AdminHeaderSearch(), AdminNotifications(), AuthMobileTopBar(), FavoritesList(), SKELETON_KEYS, PRESERVED_KEYS, ButtonLink(), SearchBar() (+2 more)

### Community 79 - "document-card-action.tsx"
Cohesion: 0.33
Nodes (4): EditDocumentContent(), DocumentCardAction(), DocumentOwnerMenu(), isDocumentOwner()

### Community 80 - "lib/profile.ts"
Cohesion: 0.19
Nodes (12): RegisterSuccess(), BADGE_ICONS, ProfileBadges(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge, ProfileBadgeIcon, filterProfileDocuments() (+4 more)

### Community 81 - "academic-labels.ts"
Cohesion: 0.12
Nodes (17): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+9 more)

### Community 82 - "format.ts"
Cohesion: 0.23
Nodes (12): DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ReportDetailView(), ProfileStats(), ProfileStatsProps, DownloadsMeta() (+4 more)

### Community 83 - "src/index.ts"
Cohesion: 0.23
Nodes (11): EditProfileForm(), useRegister(), useUpdateProfile(), getMe(), getSession(), login(), register(), updateProfile() (+3 more)

### Community 84 - "container.tsx"
Cohesion: 0.15
Nodes (8): SIMILAR_SKELETON_KEYS, NewDocumentFlow(), metadata, metadata, PROFILE_STAT_SKELETON_KEYS, HeaderShell(), Container(), Skeleton()

### Community 85 - "document-upload-schema.ts"
Cohesion: 0.29
Nodes (5): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT, zod

### Community 86 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (10): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+2 more)

### Community 87 - "use-profile-documents.ts"
Cohesion: 0.40
Nodes (7): useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), listFavoriteDocuments(), listMyDocuments()

### Community 88 - "api/reports.ts"
Cohesion: 0.20
Nodes (12): ReportDetail(), ModerationDecisionInput, useModerationDecision(), useModerationForm(), useReport(), applyModerationAction(), getReport(), rejectReport() (+4 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.15
Nodes (7): metadata, SKELETON_KEYS, metadata, AdminSearchSkeleton(), metadata, AdminPageGuard(), AdminShellSkeleton()

### Community 90 - "use-favorite-document.ts"
Cohesion: 0.29
Nodes (8): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), BulkAction, addFavorite(), removeFavorite()

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.16
Nodes (15): AdminDocumentsToolbar(), PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, DocumentCard(), getPageItems(), PageItem, SearchPagination(), SelectionCheckbox() (+7 more)

### Community 92 - "auth-select.tsx"
Cohesion: 0.27
Nodes (9): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), AuthSelectOption, AuthSelectProps (+1 more)

### Community 93 - "profile-content.tsx"
Cohesion: 0.11
Nodes (15): ProfileContent(), ProfileDetails(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileSettings(), ProfileSkeleton(), ProfileTabContent() (+7 more)

### Community 94 - "moderation-content.tsx"
Cohesion: 0.23
Nodes (5): metadata, ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata

### Community 95 - "admin-documents-filters.tsx"
Cohesion: 0.16
Nodes (15): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), TypeFilterRow(), FilterButton(), FilterField(), ResetFiltersButton() (+7 more)

### Community 96 - "admin-recent-activity.tsx"
Cohesion: 0.27
Nodes (9): AdminRecentActivity(), useAdminAudit(), AUDIT_ACTION_ICONS, AUDIT_ACTION_LABELS, AUDIT_TARGET_LABELS, getAuditTargetHref(), AuditEntry, AuditAction (+1 more)

### Community 97 - "action-menu.tsx"
Cohesion: 0.38
Nodes (6): ActionMenuProps, DesktopItem(), ItemIcon(), itemStyles(), MobileItem(), react-dom

### Community 100 - "api/users.ts"
Cohesion: 0.33
Nodes (5): PublicProfileView(), usePublicUserDocuments(), endpoints, getPublicUserProfile(), listPublicUserDocuments()

### Community 101 - "PdfViewer"
Cohesion: 0.24
Nodes (6): PageStepper(), commit(), PagePicker(), commit(), PdfViewer(), clampPage()

### Community 103 - "user.ts"
Cohesion: 0.19
Nodes (15): AdminSearchContent(), AdminSearchResults(), useAdminDocuments(), useAdminUsers(), CATEGORIE_CONTRIBUTION_LABELS, CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS (+7 more)

### Community 106 - "use-download-document.ts"
Cohesion: 0.39
Nodes (7): DownloadButton(), DownloadVariables, saveFile(), useDownloadAction(), download(), useDownloadDocument(), downloadDocument()

## Knowledge Gaps
- **482 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+477 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 643 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `ue-documents-content.tsx`, `report-detail-content.tsx`, `admin-users-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `DocumentDetail`, `home-content.tsx`, `categories-content.tsx`, `document-card.tsx`, `search-filters.tsx`, `confirm-dialog.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `cn`, `button.tsx`, `footer.tsx`, `api/documents.ts`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `public-profile-content.tsx`, `lucide-react`, `DocumentListItem`, `app/layout.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `filiere-detail-content.tsx`, `routes.ts`, `container.tsx`, `use-new-document-flow.ts`, `use-profile-documents.ts`, `admin-page-guard.tsx`, `profile-document-grid.tsx`, `auth-select.tsx`, `profile-content.tsx`, `moderation-content.tsx`, `admin-documents-filters.tsx`, `action-menu.tsx`, `(admin)/layout.tsx`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `ue-documents-content.tsx`, `report-detail-content.tsx`, `useSession`, `react`, `DocumentDetail`, `home-content.tsx`, `categories-content.tsx`, `document-card.tsx`, `search-filters.tsx`, `confirm-dialog.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `button.tsx`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `document-detail.ts`, `lucide-react`, `DocumentListItem`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `filiere-detail-content.tsx`, `routes.ts`, `container.tsx`, `profile-document-grid.tsx`, `auth-select.tsx`, `profile-content.tsx`, `admin-documents-filters.tsx`, `action-menu.tsx`, `PdfViewer`, `use-download-document.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `ue-documents-content.tsx`, `admin-users-content.tsx`, `useSession`, `web/package.json`, `react`, `DocumentDetail`, `home-content.tsx`, `categories-content.tsx`, `document-card.tsx`, `next`, `search-filters.tsx`, `confirm-dialog.tsx`, `register-screen.tsx`, `admin-academic-tree.ts`, `cn`, `button.tsx`, `lib/document-upload.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `document-detail.ts`, `edit-profile-content.tsx`, `public-profile-content.tsx`, `DocumentListItem`, `edit-document-content.tsx`, `filiere-detail-content.tsx`, `routes.ts`, `lib/profile.ts`, `format.ts`, `profile-document-grid.tsx`, `auth-select.tsx`, `profile-content.tsx`, `moderation-content.tsx`, `admin-documents-filters.tsx`, `admin-recent-activity.tsx`, `action-menu.tsx`, `user.ts`, `use-download-document.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _482 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ue-documents-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13852813852813853 - nodes in this community are weakly interconnected._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06451612903225806 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08478513356562137 - nodes in this community are weakly interconnected._