# Graph Report - uldocs  (2026-12-05)

## Corpus Check
- 410 files · ~133,424 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2053 nodes · 6248 edges · 96 communities (85 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `be4a30f2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- report-detail-content.tsx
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
- admin-two-factor-setup.tsx
- categories-content.tsx
- devDependencies
- routes/documents.ts
- ApiError
- pdf-viewer.tsx
- uldocs
- problem-report-form.tsx
- Product Brief : UL Docs
- mocks/academic.ts
- scripts
- react
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- entity-dialog.tsx
- web/AGENTS.md
- document-card.tsx
- lucide-react
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- admin-academic-tree.ts
- admin-settings-content.tsx
- filiere-detail-content.tsx
- mocks/admin.ts
- lib/document-upload.ts
- TypeDocument
- skeleton.tsx
- useAcademicTree
- admin-audit-content.tsx
- academic-navigation.ts
- lib/profile.ts
- admin-documents-content.tsx
- use-new-document-flow.ts
- errors.ts
- useNewDocumentFlow
- upload-step.tsx
- document-upload-schema.ts
- new-document-form.tsx
- action-menu.tsx
- app/layout.tsx
- edit-document-content.tsx
- admin-tree-content.tsx
- api.ts
- @tanstack/react-query
- admin/profil/page.tsx
- button.tsx
- profile-document-grid.tsx
- api/reports.ts
- useSession
- ue-documents-content.tsx
- faq-section.tsx
- use-download-document.ts
- src/index.ts
- moderation-content.tsx
- next
- DocumentListItem
- profile-settings.tsx
- search-filters.tsx
- server.ts
- academic-content.test.ts
- api/documents.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 158 edges
2. `react` - 115 edges
3. `lucide-react` - 92 edges
4. `mockRequest()` - 76 edges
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

## Communities (96 total, 2 thin omitted)

### Community 0 - "report-detail-content.tsx"
Cohesion: 0.11
Nodes (22): AdminModerationReportPageProps, metadata, ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationDecisionForm(), ReportDetailContent(), ReportDetailError() (+14 more)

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
Cohesion: 0.24
Nodes (15): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+7 more)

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
Cohesion: 0.16
Nodes (18): AdminFloatingControls(), DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentShareButton(), ShareVariant (+10 more)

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

### Community 23 - "admin-two-factor-setup.tsx"
Cohesion: 0.13
Nodes (13): AdminTwoFactorSetup(), OtpCodeInput(), SetupStep, TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus(), cancelAdminTwoFactorSetup(), createAdminTwoFactorSetup() (+5 more)

### Community 24 - "categories-content.tsx"
Cohesion: 0.19
Nodes (9): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+1 more)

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

### Community 34 - "react"
Cohesion: 0.11
Nodes (13): DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps, Footer(), FooterLinks(), Header(), HeaderShell(), PlatformAvailability() (+5 more)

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

### Community 42 - "document-card.tsx"
Cohesion: 0.06
Nodes (48): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments() (+40 more)

### Community 43 - "lucide-react"
Cohesion: 0.12
Nodes (22): AdminAccountMenu(), AdminHeaderSearch(), AdminNotifications(), RegisterSuccess(), FavoritesList(), SKELETON_KEYS, ProfileDetails(), ProfileHeader() (+14 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.05
Nodes (42): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthLink(), AuthMobileTopBar(), AuthModal(), ForgotPasswordScreen() (+34 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (30): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+22 more)

### Community 50 - "admin-settings-content.tsx"
Cohesion: 0.13
Nodes (12): AdminSettingsContent(), ConfigurationSection(), Section, SECTIONS, SecuritySection(), metadata, CopyrightReportPage(), ADMIN_SETTINGS_QUERY_KEY (+4 more)

### Community 51 - "filiere-detail-content.tsx"
Cohesion: 0.11
Nodes (19): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps (+11 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (27): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+19 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.16
Nodes (17): handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, getDocumentFormat(), getFileExtension() (+9 more)

### Community 60 - "TypeDocument"
Cohesion: 0.22
Nodes (10): AdminDocumentsContent(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS (+2 more)

### Community 61 - "skeleton.tsx"
Cohesion: 0.12
Nodes (10): AdminSearchContent(), AdminSearchSkeleton(), metadata, AdminShellSkeleton(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, metadata (+2 more)

### Community 62 - "useAcademicTree"
Cohesion: 0.23
Nodes (9): Hero(), HomeContent(), DocumentsContent(), CategorySection(), DocumentSection(), DocumentSectionProps, useAcademicTree(), useDocuments() (+1 more)

### Community 63 - "admin-audit-content.tsx"
Cohesion: 0.07
Nodes (49): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone (+41 more)

### Community 64 - "academic-navigation.ts"
Cohesion: 0.17
Nodes (17): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+9 more)

### Community 65 - "lib/profile.ts"
Cohesion: 0.13
Nodes (22): BADGE_ICONS, ProfileBadges(), PublicProfileContent(), PublicProfileView(), useProfileSummary(), usePublicProfileSummary(), usePublicUserProfile(), usePublicUserDocuments() (+14 more)

### Community 66 - "admin-documents-content.tsx"
Cohesion: 0.21
Nodes (11): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), SelectionCheckbox() (+3 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (10): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+2 more)

### Community 68 - "errors.ts"
Cohesion: 0.16
Nodes (15): DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), cancelMockTwoFactorSetup(), createMockTwoFactorSetup(), DEMO_RECOVERY_CODES, getMockTwoFactorStatus(), pendingSetups (+7 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.11
Nodes (12): NewDocumentForm(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed() (+4 more)

### Community 70 - "upload-step.tsx"
Cohesion: 0.42
Nodes (7): ContributeSection(), UploadStep(), fileSizeInKiloOctets(), MAX_UPLOAD_FILES, uploadAccept(), uploadFormatsLabel(), uploadSizeLabel()

### Community 71 - "document-upload-schema.ts"
Cohesion: 0.33
Nodes (4): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT

### Community 72 - "new-document-form.tsx"
Cohesion: 0.22
Nodes (8): ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), DocumentCard(), AuthSelectOption, AuthSelectProps, NewDocumentFlowController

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
Cohesion: 0.22
Nodes (13): UpdateAdminUserVariables, useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useSimilarDocuments(), listDocuments(), listFavoriteDocuments() (+5 more)

### Community 79 - "admin/profil/page.tsx"
Cohesion: 0.14
Nodes (11): metadata, ProfileContent(), PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), ProfileTabContent(), PublicProfileRoute(), metadata, PublicProfilePageProps (+3 more)

### Community 80 - "button.tsx"
Cohesion: 0.11
Nodes (17): CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+9 more)

### Community 81 - "profile-document-grid.tsx"
Cohesion: 0.14
Nodes (11): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, PublicProfileDocuments(), ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps (+3 more)

### Community 82 - "api/reports.ts"
Cohesion: 0.29
Nodes (7): ReportDetail(), useReport(), useReports(), getReport(), listReports(), RejectReportPayload, ReportSearchParams

### Community 83 - "useSession"
Cohesion: 0.12
Nodes (12): AdminHeader(), AdminShell(), AdminSidebar(), instant, NewDocumentFlow(), metadata, FavoritesContent(), metadata (+4 more)

### Community 84 - "ue-documents-content.tsx"
Cohesion: 0.13
Nodes (14): EmptyResults(), SUGGESTIONS, UeDocumentsContent(), UeDocumentsSkeleton(), MatierePageProps, metadata, DocumentResults(), DocumentResultsSkeleton() (+6 more)

### Community 85 - "faq-section.tsx"
Cohesion: 0.36
Nodes (5): FAQ_ITEMS, FaqSection(), Accordion(), AccordionItem, SectionHeading()

### Community 86 - "use-download-document.ts"
Cohesion: 0.60
Nodes (4): DownloadVariables, saveFile(), useDownloadDocument(), downloadDocument()

### Community 87 - "src/index.ts"
Cohesion: 0.15
Nodes (14): EditProfileForm(), useLogin(), useRegister(), useUpdateProfile(), getMe(), getSession(), login(), logout() (+6 more)

### Community 88 - "moderation-content.tsx"
Cohesion: 0.17
Nodes (9): metadata, ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useOpenReportsCount(), FILTER_KEYS (+1 more)

### Community 89 - "next"
Cohesion: 0.09
Nodes (15): metadata, SKELETON_KEYS, AdminDocumentEditPageProps, metadata, metadata, metadata, metadata, metadata (+7 more)

### Community 90 - "DocumentListItem"
Cohesion: 0.23
Nodes (6): AdminDocumentMenu(), DocumentOwnerMenu(), DocumentOwnerMenuProps, ActionMenuItem, useDeleteDocument(), DocumentListItem

### Community 91 - "profile-settings.tsx"
Cohesion: 0.14
Nodes (9): ProfileDocumentGrid(), INITIAL_NOTIFICATIONS, ProfileSettings(), ProfileTabs(), TabLink(), useProfileDocuments(), changePassword(), deleteMyAccount() (+1 more)

### Community 95 - "search-filters.tsx"
Cohesion: 0.11
Nodes (22): MobileFilterRow(), SearchFilters(), SearchFiltersProps, SheetOptions, FiliereFilters(), TypeFilterRow(), UeFilters(), TypeChip() (+14 more)

### Community 99 - "academic-content.test.ts"
Cohesion: 0.33
Nodes (8): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres, ues

### Community 103 - "api/documents.ts"
Cohesion: 0.16
Nodes (15): useAdminDocumentBulkDelete(), DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), BulkAction, useProfileDocumentBulkAction() (+7 more)

## Knowledge Gaps
- **512 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+507 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 696 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `report-detail-content.tsx`, `lib/reports.ts`, `admin-users-content.tsx`, `mobile-menu.tsx`, `use-documents-search.ts`, `web/package.json`, `cn`, `admin-two-factor-setup.tsx`, `categories-content.tsx`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `entity-dialog.tsx`, `document-card.tsx`, `lucide-react`, `register-screen.tsx`, `admin-academic-tree.ts`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `TypeDocument`, `skeleton.tsx`, `admin-audit-content.tsx`, `academic-navigation.ts`, `lib/profile.ts`, `admin-documents-content.tsx`, `use-new-document-flow.ts`, `upload-step.tsx`, `new-document-form.tsx`, `action-menu.tsx`, `app/layout.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `@tanstack/react-query`, `admin/profil/page.tsx`, `button.tsx`, `profile-document-grid.tsx`, `useSession`, `ue-documents-content.tsx`, `faq-section.tsx`, `moderation-content.tsx`, `next`, `DocumentListItem`, `profile-settings.tsx`, `search-filters.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `report-detail-content.tsx`, `lib/reports.ts`, `mobile-menu.tsx`, `categories-content.tsx`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `react`, `document-card.tsx`, `lucide-react`, `register-screen.tsx`, `admin-academic-tree.ts`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `skeleton.tsx`, `admin-audit-content.tsx`, `admin-documents-content.tsx`, `upload-step.tsx`, `new-document-form.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `admin-tree-content.tsx`, `button.tsx`, `profile-document-grid.tsx`, `useSession`, `ue-documents-content.tsx`, `faq-section.tsx`, `profile-settings.tsx`, `search-filters.tsx`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `report-detail-content.tsx`, `use-documents-search.ts`, `web/package.json`, `categories-content.tsx`, `document-card.tsx`, `lucide-react`, `register-screen.tsx`, `admin-academic-tree.ts`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `skeleton.tsx`, `admin-audit-content.tsx`, `academic-navigation.ts`, `lib/profile.ts`, `action-menu.tsx`, `app/layout.tsx`, `edit-document-content.tsx`, `admin/profil/page.tsx`, `button.tsx`, `profile-document-grid.tsx`, `useSession`, `ue-documents-content.tsx`, `moderation-content.tsx`, `profile-settings.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _512 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10588235294117647 - nodes in this community are weakly interconnected._
- **Should `lib/reports.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09230769230769231 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0957983193277311 - nodes in this community are weakly interconnected._