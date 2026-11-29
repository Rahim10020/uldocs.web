# Graph Report - uldocs  (2026-11-29)

## Corpus Check
- 346 files · ~124,508 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1658 nodes · 4670 edges · 103 communities (91 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e4d83bee`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- academic-navigation.ts
- home-content.tsx
- mocks/documents.ts
- admin-users-content.tsx
- biome.json
- header.tsx
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- use-profile-summary.ts
- lucide-react
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- categories-content.tsx
- next
- devDependencies
- routes/documents.ts
- auth-schemas.ts
- api/admin.ts
- uldocs
- mocks/users.ts
- Product Brief : UL Docs
- admin-recent-activity.tsx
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
- register-screen.tsx
- api/documents.ts
- matieres/[id]/page.tsx
- mocks/admin.ts
- src/index.ts
- mocks/reports.ts
- document-detail-page.tsx
- lib/document-upload.ts
- format.ts
- AuthSelect
- useSession
- edit-profile-content.tsx
- pdf-viewer.tsx
- categories/[id]/page.tsx
- academic-content.test.ts
- admin/moderation/[id]/page.tsx
- edit-document-content.tsx
- useNewDocumentFlow
- lib/profile.ts
- public-profile-content.tsx
- auth-modal.tsx
- RegisterScreen
- profil/page.tsx
- new-document-form.tsx
- login-screen.tsx
- button.tsx
- user.ts
- profile-document-grid.tsx
- admin-page-guard.tsx
- DocumentReportDialog
- api.ts
- useAcademicTree
- document-upload.test.ts
- contribute-link.tsx
- arborescence/page.tsx
- use-new-document-flow.ts
- recherche/page.tsx
- filiere-filters.tsx
- document-card.tsx
- routes.ts
- confirm-dialog.tsx
- app/layout.tsx
- document-upload-schema.ts
- filieres/[id]/page.tsx
- footer.tsx
- OnboardingFlow
- isDocumentOwner
- profile.test.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 119 edges
2. `react` - 92 edges
3. `lucide-react` - 81 edges
4. `routes` - 64 edges
5. `mockRequest()` - 51 edges
6. `next` - 46 edges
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
- `TabLink()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/profil/components/profile-tabs.tsx → apps/web/lib/utils.ts
- `GridContent()` --calls--> `cn()`  [EXTRACTED]
  apps/web/components/shared/document-card.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (103 total, 3 thin omitted)

### Community 0 - "react"
Cohesion: 0.13
Nodes (17): SearchFiltersProps, SheetOptions, UeTypeChips(), FilterButton(), FilterField(), FilterSheet(), ResetFiltersButton(), SearchInput() (+9 more)

### Community 1 - "academic-navigation.ts"
Cohesion: 0.18
Nodes (17): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFiliere(), listFiliereSemestres() (+9 more)

### Community 2 - "home-content.tsx"
Cohesion: 0.31
Nodes (6): ContributeSection(), Hero(), HomeContent(), CategorySection(), DocumentSection(), useDocuments()

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (29): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+21 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.12
Nodes (22): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters() (+14 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "header.tsx"
Cohesion: 0.17
Nodes (9): AdminHeader(), AdminHeaderSearch(), AdminShell(), instant, Header(), HeaderSearch(), PRESERVED_KEYS, SearchBar() (+1 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (21): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+13 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.21
Nodes (20): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+12 more)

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

### Community 14 - "use-profile-summary.ts"
Cohesion: 0.39
Nodes (5): BADGE_ICONS, PROFILE_BADGES, PROFILE_MOCK, ProfileBadge, ProfileBadgeIcon

### Community 15 - "lucide-react"
Cohesion: 0.16
Nodes (11): DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant, DocumentOwnerMenu(), DocumentOwnerMenuProps (+3 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.19
Nodes (28): ApiError, getUeContext(), updateMockAdminUser(), createMockDocument(), updateMockDocument(), delay(), mockRequest(), parseAdminSearchParams() (+20 more)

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

### Community 23 - "categories-content.tsx"
Cohesion: 0.12
Nodes (17): CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, FAQ_ITEMS, FaqSection(), CategoryCard(), CategoryCardSkeleton(), ICONS (+9 more)

### Community 24 - "next"
Cohesion: 0.18
Nodes (6): CategoriesContent(), metadata, CharterContent(), metadata, nextConfig, next

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "auth-schemas.ts"
Cohesion: 0.27
Nodes (8): emailSchema, ForgotPasswordFormValues, forgotPasswordSchema, LoginFormValues, loginSchema, passwordSchema, RegisterFormValues, registerSchema

### Community 28 - "api/admin.ts"
Cohesion: 0.22
Nodes (11): UpdateAdminUserVariables, useAdminUserUpdate(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser(), AdminSearchParams, AdminStats (+3 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "mocks/users.ts"
Cohesion: 0.09
Nodes (25): request(), resetMockAdminState(), resetMockDocuments(), resetMockReactions(), getMockPublicUserProfile(), analyses, anglais, CURRENT_USER (+17 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "admin-recent-activity.tsx"
Cohesion: 0.36
Nodes (7): AdminRecentActivity(), useAdminAudit(), AUDIT_ACTION_ICONS, AUDIT_ACTION_LABELS, AUDIT_TARGET_LABELS, getAuditTargetHref(), AuditEntry

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "cn"
Cohesion: 0.19
Nodes (13): AdminSidebar(), DocumentActionBar(), DetailsStep(), TypeFilterRow(), TypeChip(), AcademicPageHeaderSkeleton(), Breadcrumb(), BreadcrumbItem (+5 more)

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
Cohesion: 0.10
Nodes (26): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), PageStepper(), commit(), PdfToolbar() (+18 more)

### Community 43 - "mocks/academic.ts"
Cohesion: 0.10
Nodes (20): AcademicBuild, buildAcademicData(), built, contextsByUeName, createSemestres(), MockFiliere, MockNiveau, MockSemestre (+12 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.25
Nodes (10): AuthLink(), RegisterForm(), INITIAL_NOTIFICATIONS, FloatingInput, FloatingInputProps, LoadingDots(), PasswordInput, PasswordInputProps (+2 more)

### Community 49 - "register-screen.tsx"
Cohesion: 0.19
Nodes (14): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), Step, STEP_CONTENT, STEPS (+6 more)

### Community 50 - "api/documents.ts"
Cohesion: 0.05
Nodes (72): AdminNotifications(), ReportDetail(), PublicProfileView(), EditProfileForm(), useDeleteDocument(), useDocument(), DownloadVariables, saveFile() (+64 more)

### Community 51 - "matieres/[id]/page.tsx"
Cohesion: 0.25
Nodes (5): UeDocumentsContent(), UeDocumentsSkeleton(), MatierePageProps, metadata, findUe()

### Community 57 - "mocks/admin.ts"
Cohesion: 0.12
Nodes (25): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+17 more)

### Community 58 - "src/index.ts"
Cohesion: 0.07
Nodes (49): ModerationContent(), ModerationDashboard(), ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), ReportStatus() (+41 more)

### Community 60 - "mocks/reports.ts"
Cohesion: 0.18
Nodes (22): getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), ensureActionable(), getMockReport() (+14 more)

### Community 61 - "document-detail-page.tsx"
Cohesion: 0.14
Nodes (11): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentMobileBar(), DocumentPageProps, HeaderShell(), Container(), copyWithTextarea() (+3 more)

### Community 62 - "lib/document-upload.ts"
Cohesion: 0.23
Nodes (11): UploadStep(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, fileSizeInKiloOctets(), MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_LABEL, MAX_UPLOAD_FILES (+3 more)

### Community 63 - "format.ts"
Cohesion: 0.09
Nodes (34): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, ProfileStats() (+26 more)

### Community 64 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 65 - "useSession"
Cohesion: 0.32
Nodes (10): AdminAccountMenu(), AdminMobileMenu(), DesktopAccountMenu(), MobileMenu(), UserAvatar(), useLogout(), useSession(), isAdminNavItemActive() (+2 more)

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.13
Nodes (10): AdminAccess(), NewDocumentFlow(), metadata, ModerationAccess(), EditProfileContent(), metadata, ProfileLocked(), toggle() (+2 more)

### Community 67 - "pdf-viewer.tsx"
Cohesion: 0.10
Nodes (15): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PAGE_WIDTH_CLASS (+7 more)

### Community 68 - "categories/[id]/page.tsx"
Cohesion: 0.25
Nodes (5): CategoryDetailContent(), CategoryDetailSkeleton(), CategoryPageProps, metadata, findFaculte()

### Community 69 - "academic-content.test.ts"
Cohesion: 0.31
Nodes (9): FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS, getFaculteDescription(), getFiliereDescription(), getUeDescription(), UE_DESCRIPTIONS, filieres (+1 more)

### Community 70 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 71 - "edit-document-content.tsx"
Cohesion: 0.18
Nodes (13): EditDocumentForm(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions(), ProfileAcademicInfo, resolveAcademicSelectionByUe(), DOCUMENT_DESCRIPTION_MAX_LENGTH (+5 more)

### Community 72 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 73 - "lib/profile.ts"
Cohesion: 0.14
Nodes (10): ProfileDocumentGrid(), ProfileSettings(), ProfileTabs(), TabLink(), MyDocumentsPage(), filterProfileDocuments(), normalizeProfileSearch(), PROFILE_TABS (+2 more)

### Community 74 - "public-profile-content.tsx"
Cohesion: 0.14
Nodes (12): ProfileBadges(), ProfileContent(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), PublicProfileContent() (+4 more)

### Community 75 - "auth-modal.tsx"
Cohesion: 0.23
Nodes (3): AuthModal(), ForgotPasswordScreen(), useAppShellInert()

### Community 77 - "profil/page.tsx"
Cohesion: 0.38
Nodes (4): ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 78 - "new-document-form.tsx"
Cohesion: 0.31
Nodes (6): ClassificationStep(), ConfirmCancelDialog(), NewDocumentForm(), SuccessStep(), NewDocumentFlowController, academicYearOptions()

### Community 79 - "login-screen.tsx"
Cohesion: 0.27
Nodes (4): LoginForm(), LoginScreen(), useNextPath(), getSafeNextPath()

### Community 80 - "button.tsx"
Cohesion: 0.17
Nodes (16): SKELETON_KEYS, SKELETON_KEYS, AcademicNotFound(), ErrorPanel(), AcademicLinkCard(), AcademicLinkCardSkeleton(), AcademicPageHeader(), Button() (+8 more)

### Community 81 - "user.ts"
Cohesion: 0.24
Nodes (13): AdminSearchResults(), useAdminDocuments(), useAdminUsers(), listAdminDocuments(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS (+5 more)

### Community 82 - "profile-document-grid.tsx"
Cohesion: 0.11
Nodes (17): DocumentsContent(), EmptyResults(), SUGGESTIONS, metadata, UeFilters(), DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState (+9 more)

### Community 83 - "admin-page-guard.tsx"
Cohesion: 0.21
Nodes (5): metadata, metadata, metadata, AdminPageGuard(), AdminShellSkeleton()

### Community 84 - "DocumentReportDialog"
Cohesion: 1.00
Nodes (3): DocumentReportDialog(), getFocusableElements(), handleKeyDown()

### Community 85 - "api.ts"
Cohesion: 0.12
Nodes (29): ApiResponse, DocumentCreatePayload, PaginatedResponse, SignalementDocumentSummary, Document, Enseignant, Faculte, Filiere (+21 more)

### Community 86 - "useAcademicTree"
Cohesion: 0.23
Nodes (12): EditDocumentPanel(), ProfileDetails(), EditProfilePanel(), useAcademicTree(), useProfileSummary(), usePublicProfileSummary(), usePublicUserProfile(), resolveAcademicSelection() (+4 more)

### Community 87 - "document-upload.test.ts"
Cohesion: 0.30
Nodes (8): handleFilesAdd(), addFilesToSelection(), getDocumentFormat(), getFileExtension(), getFileKey(), titleFromFileName(), validateUploadFile(), readPdfPageCount()

### Community 88 - "contribute-link.tsx"
Cohesion: 0.31
Nodes (6): UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, useContributeHref()

### Community 89 - "arborescence/page.tsx"
Cohesion: 0.24
Nodes (4): metadata, metadata, metadata, AdminPlaceholder()

### Community 90 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (11): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+3 more)

### Community 91 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 92 - "filiere-filters.tsx"
Cohesion: 0.52
Nodes (5): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre(), NIVEAU_LABELS

### Community 93 - "document-card.tsx"
Cohesion: 0.12
Nodes (18): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), DocumentCardAction(), CardVariant, DocumentCardProps, GridContent(), RatingMeta() (+10 more)

### Community 94 - "routes.ts"
Cohesion: 0.14
Nodes (10): COMMITMENTS, SANCTIONS, FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata, ButtonLink(), ADMIN_NAV_ITEMS (+2 more)

### Community 95 - "confirm-dialog.tsx"
Cohesion: 0.40
Nodes (5): ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps, TONE_STYLES

### Community 96 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 97 - "document-upload-schema.ts"
Cohesion: 0.33
Nodes (4): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT

### Community 98 - "filieres/[id]/page.tsx"
Cohesion: 0.33
Nodes (3): FiliereDetailSkeleton(), FilierePageProps, metadata

### Community 99 - "footer.tsx"
Cohesion: 0.38
Nodes (3): Footer(), FOOTER_LINKS, MOBILE_NAV_LINKS

### Community 100 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 101 - "isDocumentOwner"
Cohesion: 0.29
Nodes (4): EditDocumentContent(), EditDocumentSkeleton(), EditDocumentPageProps, isDocumentOwner()

### Community 102 - "profile.test.ts"
Cohesion: 0.50
Nodes (3): EditProfileFormValues, editProfileSchema, zod

## Knowledge Gaps
- **465 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+460 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 609 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `academic-navigation.ts`, `admin-users-content.tsx`, `header.tsx`, `use-documents-search.ts`, `web/package.json`, `lucide-react`, `categories-content.tsx`, `cn`, `document-detail.ts`, `forgot-password-screen.tsx`, `register-screen.tsx`, `api/documents.ts`, `matieres/[id]/page.tsx`, `src/index.ts`, `document-detail-page.tsx`, `lib/document-upload.ts`, `format.ts`, `useSession`, `edit-profile-content.tsx`, `pdf-viewer.tsx`, `categories/[id]/page.tsx`, `admin/moderation/[id]/page.tsx`, `edit-document-content.tsx`, `public-profile-content.tsx`, `auth-modal.tsx`, `profil/page.tsx`, `login-screen.tsx`, `button.tsx`, `profile-document-grid.tsx`, `admin-page-guard.tsx`, `contribute-link.tsx`, `arborescence/page.tsx`, `use-new-document-flow.ts`, `recherche/page.tsx`, `confirm-dialog.tsx`, `app/layout.tsx`, `filieres/[id]/page.tsx`, `footer.tsx`, `isDocumentOwner`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `academic-navigation.ts`, `header.tsx`, `use-documents-search.ts`, `web/package.json`, `admin-recent-activity.tsx`, `cn`, `document-detail.ts`, `forgot-password-screen.tsx`, `register-screen.tsx`, `matieres/[id]/page.tsx`, `src/index.ts`, `edit-profile-content.tsx`, `categories/[id]/page.tsx`, `admin/moderation/[id]/page.tsx`, `lib/profile.ts`, `public-profile-content.tsx`, `profil/page.tsx`, `login-screen.tsx`, `button.tsx`, `profile-document-grid.tsx`, `admin-page-guard.tsx`, `contribute-link.tsx`, `arborescence/page.tsx`, `recherche/page.tsx`, `routes.ts`, `app/layout.tsx`, `filieres/[id]/page.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `react`, `admin-users-content.tsx`, `header.tsx`, `web/package.json`, `use-profile-summary.ts`, `categories-content.tsx`, `admin-recent-activity.tsx`, `cn`, `document-detail.ts`, `forgot-password-screen.tsx`, `register-screen.tsx`, `api/documents.ts`, `src/index.ts`, `document-detail-page.tsx`, `lib/document-upload.ts`, `format.ts`, `useSession`, `edit-profile-content.tsx`, `pdf-viewer.tsx`, `edit-document-content.tsx`, `public-profile-content.tsx`, `new-document-form.tsx`, `button.tsx`, `user.ts`, `profile-document-grid.tsx`, `contribute-link.tsx`, `arborescence/page.tsx`, `document-card.tsx`, `routes.ts`, `confirm-dialog.tsx`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _465 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.1319073083778966 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1032258064516129 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12315270935960591 - nodes in this community are weakly interconnected._