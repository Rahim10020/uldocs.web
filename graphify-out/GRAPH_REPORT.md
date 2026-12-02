# Graph Report - uldocs  (2026-12-02)

## Corpus Check
- 371 files · ~119,863 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1865 nodes · 5551 edges · 107 communities (96 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7df045ba`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- moderation.ts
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
- react
- lucide-react
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- useAcademicTree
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
- admin-mobile-menu.tsx
- web/AGENTS.md
- next
- register-screen.tsx
- Backlog MVP — ce qu'il reste à faire
- forgot-password-screen.tsx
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
- src/index.ts
- ue-documents-content.tsx
- enums.ts
- @tanstack/react-query
- admin/moderation/[id]/page.tsx
- profil/page.tsx
- app/layout.tsx
- api.ts
- moderation-content.tsx
- filiere-detail-content.tsx
- routes.ts
- login-screen.tsx
- academic-navigation.ts
- academic-labels.ts
- public-profile-content.tsx
- apiFetch
- container.tsx
- edit-document-content.tsx
- use-new-document-flow.ts
- queryKeys
- format.ts
- admin-page-guard.tsx
- use-favorite-document.ts
- profile-document-grid.tsx
- Button
- lib/profile.ts
- report-detail-content.tsx
- search-filters.tsx
- OnboardingFlow
- admin-dashboard.tsx
- server.ts
- admin-recent-activity.tsx
- client.ts
- PdfViewer
- TypeDocument
- recherche/page.tsx
- charter-content.tsx
- filiere-filters.tsx
- use-download-document.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 137 edges
2. `react` - 98 edges
3. `lucide-react` - 87 edges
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
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts
- `TabLink()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/profil/components/profile-tabs.tsx → apps/web/lib/utils.ts
- `RatingMeta()` --calls--> `formatRating()`  [EXTRACTED]
  apps/web/components/shared/document-card.tsx → apps/web/lib/format.ts

## Import Cycles
- None detected.

## Communities (107 total, 2 thin omitted)

### Community 0 - "moderation.ts"
Cohesion: 0.18
Nodes (13): ModerationReportCard(), ReportStatus(), STATUS_TONES, FILTER_KEYS, useReportsSearch(), ModerationContext, moderationReportHref(), ModerationSearchState (+5 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.18
Nodes (15): ModerationFilters(), ModerationFiltersProps, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema, MOTIF_SIGNALEMENT_LABELS (+7 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (34): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+26 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.09
Nodes (36): AdminSearchResults(), ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges() (+28 more)

### Community 5 - "biome.json"
Cohesion: 0.08
Nodes (25): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+17 more)

### Community 6 - "useSession"
Cohesion: 0.20
Nodes (16): AdminAccountMenu(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, DesktopAccountMenu(), HeaderSearch(), MobileMenu() (+8 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.09
Nodes (22): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+14 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.20
Nodes (21): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useDocuments() (+13 more)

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
Cohesion: 0.14
Nodes (16): AuthDialogProps, DocumentOptionsSheet(), INITIAL_NOTIFICATIONS, ConfirmDialog(), getFocusableElements(), handleKeyDown(), ConfirmDialogProps, TONE_STYLES (+8 more)

### Community 15 - "lucide-react"
Cohesion: 0.15
Nodes (13): DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentShareButton(), ShareVariant, DocumentOwnerMenu(), DocumentOwnerMenuProps, DownloadButton() (+5 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.22
Nodes (22): getUeContext(), createMockDocument(), updateMockDocument(), delay(), mockRequest(), parseAdminSearchParams(), parseAdminStatsPeriod(), parseAdminUserSearchParams() (+14 more)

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

### Community 23 - "useAcademicTree"
Cohesion: 0.14
Nodes (15): ContributeSection(), FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), EditDocumentPanel(), ProfileDetails(), CategorySection() (+7 more)

### Community 24 - "categories-content.tsx"
Cohesion: 0.18
Nodes (10): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+2 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.31
Nodes (8): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VoteDocument, VOTES_DOCUMENT

### Community 27 - "mocks/reports.ts"
Cohesion: 0.17
Nodes (24): ApiError, getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), createMockReport() (+16 more)

### Community 28 - "admin-tree-content.tsx"
Cohesion: 0.32
Nodes (5): SKELETON_KEYS, AdminTreeToolbar(), useUpdateAdminFiliere(), useAdminAcademicTree(), getAdminAcademicTree()

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "use-admin-academic-mutations.ts"
Cohesion: 0.08
Nodes (45): AdminTreeContent(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre(), useCreateAdminUe() (+37 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "mocks/academic.ts"
Cohesion: 0.11
Nodes (19): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+11 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "document-card.tsx"
Cohesion: 0.17
Nodes (12): CardVariant, DocumentCardProps, DownloadsMeta(), GridContent(), RatingMeta(), DocumentStatusBadge(), STATUS_STYLES, UploadedDocumentCard() (+4 more)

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

### Community 40 - "admin-mobile-menu.tsx"
Cohesion: 0.23
Nodes (8): AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive()

### Community 42 - "next"
Cohesion: 0.14
Nodes (11): LoginForm(), RegisterForm(), NewDocumentFlow(), metadata, toggle(), useLogin(), AUTH_PATHS, getSafeNextPath() (+3 more)

### Community 43 - "register-screen.tsx"
Cohesion: 0.22
Nodes (5): EMPTY_DRAFT, RegisterScreen(), RegisterFormValues, AcademicDraft, RegisterStage

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.21
Nodes (14): AuthLink(), FloatingInput, FloatingInputProps, PasswordInput, PasswordInputProps, emailSchema, ForgotPasswordFormValues, forgotPasswordSchema (+6 more)

### Community 49 - "admin-academic-tree.ts"
Cohesion: 0.13
Nodes (33): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+25 more)

### Community 50 - "cn"
Cohesion: 0.11
Nodes (18): AdminFloatingControls(), PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PdfToolbar(), PAGE_WIDTH_CLASS, pageElementId() (+10 more)

### Community 51 - "button.tsx"
Cohesion: 0.13
Nodes (17): AuthDialog(), getFocusableElements(), handleKeyDown(), RegisterSuccess(), SUGGESTIONS, DocumentReportDialog(), getFocusableElements(), handleKeyDown() (+9 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (27): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+19 more)

### Community 58 - "footer.tsx"
Cohesion: 0.24
Nodes (4): Footer(), Header(), FOOTER_LINKS, MOBILE_NAV_LINKS

### Community 60 - "useNewDocumentFlow"
Cohesion: 0.11
Nodes (12): NewDocumentForm(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed() (+4 more)

### Community 61 - "api/documents.ts"
Cohesion: 0.16
Nodes (13): ReactionVariables, useReportDocument(), UpdateDocumentVariables, deleteDocument(), getDocument(), listDocuments(), reportDocument(), setDocumentReaction() (+5 more)

### Community 62 - "lib/document-upload.ts"
Cohesion: 0.15
Nodes (18): handleFilesAdd(), addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, getDocumentFormat(), getFileExtension(), getFileKey() (+10 more)

### Community 63 - "admin-evolution-chart.tsx"
Cohesion: 0.20
Nodes (18): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+10 more)

### Community 64 - "document-detail-page.tsx"
Cohesion: 0.13
Nodes (15): DocumentActionBar(), DocumentDetailPage(), DocumentDetailSkeleton(), DocumentMobileBar(), DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentPageProps (+7 more)

### Community 65 - "document-detail.ts"
Cohesion: 0.17
Nodes (17): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentCardAction(), useDocumentReaction(), applyReaction(), BreadcrumbItem (+9 more)

### Community 66 - "edit-profile-content.tsx"
Cohesion: 0.12
Nodes (17): EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, ProfileLocked(), usePublicProfileSummary(), useUpdateProfile(), AcademicSelection (+9 more)

### Community 67 - "mocks/users.ts"
Cohesion: 0.09
Nodes (25): resetMockAdminState(), analyses, anglais, clearStoredSessionUserId(), CURRENT_USER, droitPrive, economie, genieLogiciel (+17 more)

### Community 68 - "src/index.ts"
Cohesion: 0.26
Nodes (12): UpdateAdminUserVariables, getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), updateAdminUser(), AdminSearchParams (+4 more)

### Community 69 - "ue-documents-content.tsx"
Cohesion: 0.14
Nodes (15): UeDocumentsContent(), UeDocumentsSkeleton(), UeDocumentsEmpty(), UeFilters(), MatierePageProps, metadata, FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION (+7 more)

### Community 70 - "enums.ts"
Cohesion: 0.11
Nodes (18): FormatBadge(), LABELS, Document, Enseignant, Filiere, ModerationAction, Niveau, Semestre (+10 more)

### Community 71 - "@tanstack/react-query"
Cohesion: 0.23
Nodes (12): ModerationDashboard(), ModerationDecisionInput, useModerationDecision(), useOpenReportsCount(), useReports(), applyModerationAction(), getReport(), listReports() (+4 more)

### Community 72 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.18
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 73 - "profil/page.tsx"
Cohesion: 0.32
Nodes (5): ProfileContent(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 74 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 75 - "api.ts"
Cohesion: 0.12
Nodes (17): AdminAcademicCounts, AdminFaculteTree, AdminFiliereNode, AdminSemestreNode, AdminUeNode, ApiResponse, DocumentCreatePayload, DocumentReactionPayload (+9 more)

### Community 76 - "moderation-content.tsx"
Cohesion: 0.17
Nodes (7): metadata, ModerationAccess(), ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, MODERATION_PAGE_SIZE

### Community 77 - "filiere-detail-content.tsx"
Cohesion: 0.13
Nodes (14): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailSkeleton(), SKELETON_KEYS, FilierePageProps (+6 more)

### Community 78 - "routes.ts"
Cohesion: 0.14
Nodes (12): AdminHeaderSearch(), AdminNotifications(), AuthMobileTopBar(), FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata, PRESERVED_KEYS (+4 more)

### Community 79 - "login-screen.tsx"
Cohesion: 0.16
Nodes (5): AuthModal(), ForgotPasswordScreen(), LoginScreen(), useAppShellInert(), useNextPath()

### Community 80 - "academic-navigation.ts"
Cohesion: 0.16
Nodes (19): FiliereDetailContent(), useFiliereFilters(), AcademicFiliere, AcademicNiveau, AcademicSemestre, FiliereContext, findFaculte(), findFiliere() (+11 more)

### Community 81 - "academic-labels.ts"
Cohesion: 0.11
Nodes (18): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+10 more)

### Community 82 - "public-profile-content.tsx"
Cohesion: 0.13
Nodes (13): ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileSkeleton(), ProfileStats(), ProfileStatsProps, PublicProfileContent(), PublicProfileView() (+5 more)

### Community 83 - "apiFetch"
Cohesion: 0.20
Nodes (13): useForgotPassword(), useRegister(), forgotPassword(), getMe(), login(), register(), updateProfile(), apiFetch() (+5 more)

### Community 84 - "container.tsx"
Cohesion: 0.15
Nodes (10): DocumentsContent(), EmptyResults(), SIMILAR_SKELETON_KEYS, metadata, PROFILE_STAT_SKELETON_KEYS, DocumentResults(), DocumentResultsSkeleton(), HeaderShell() (+2 more)

### Community 85 - "edit-document-content.tsx"
Cohesion: 0.15
Nodes (14): EditDocumentContent(), EditDocumentForm(), EditDocumentSkeleton(), EditDocumentPageProps, useUpdateDocument(), getAcademicCascadeOptions(), resolveAcademicSelectionByUe(), DOCUMENT_DESCRIPTION_MAX_LENGTH (+6 more)

### Community 86 - "use-new-document-flow.ts"
Cohesion: 0.31
Nodes (10): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult, UploadFailure (+2 more)

### Community 87 - "queryKeys"
Cohesion: 0.38
Nodes (8): useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), listFavoriteDocuments(), listMyDocuments(), queryKeys

### Community 88 - "format.ts"
Cohesion: 0.22
Nodes (12): DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ReportDetailView(), SearchListContent(), formatCount(), formatDate() (+4 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.12
Nodes (10): metadata, SKELETON_KEYS, metadata, metadata, metadata, metadata, AdminAccess(), AdminPageGuard() (+2 more)

### Community 90 - "use-favorite-document.ts"
Cohesion: 0.16
Nodes (10): ProfileDocumentGrid(), DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), BulkAction, useProfileDocumentBulkAction() (+2 more)

### Community 91 - "profile-document-grid.tsx"
Cohesion: 0.14
Nodes (11): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, PublicProfileDocuments(), DocumentCard(), DocumentCardSkeleton(), getPageItems(), PageItem (+3 more)

### Community 92 - "Button"
Cohesion: 0.12
Nodes (21): Step, STEP_CONTENT, STEPS, ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), UploadStep() (+13 more)

### Community 93 - "lib/profile.ts"
Cohesion: 0.13
Nodes (17): BADGE_ICONS, ProfileBadges(), ProfileSettings(), ProfileTabs(), TabLink(), MyDocumentsPage(), ProfileSettingsPage(), PROFILE_BADGES (+9 more)

### Community 94 - "report-detail-content.tsx"
Cohesion: 0.26
Nodes (11): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail(), ReportDetailError(), useModerationForm(), useReport(), moderationDashboardHref(), getModerationReasonFieldCopy() (+3 more)

### Community 95 - "search-filters.tsx"
Cohesion: 0.11
Nodes (20): MobileFilterRow(), SearchFiltersProps, SheetOptions, TypeFilterRow(), TypeChip(), UeTypeChips(), FilterButton(), FilterField() (+12 more)

### Community 96 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 97 - "admin-dashboard.tsx"
Cohesion: 0.29
Nodes (9): AdminDashboard(), AdminDashboardSkeleton(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, useAdminStats(), formatNumber() (+1 more)

### Community 99 - "admin-recent-activity.tsx"
Cohesion: 0.27
Nodes (9): AdminRecentActivity(), useAdminAudit(), AUDIT_ACTION_ICONS, AUDIT_ACTION_LABELS, AUDIT_TARGET_LABELS, getAuditTargetHref(), AuditEntry, AuditAction (+1 more)

### Community 100 - "client.ts"
Cohesion: 0.25
Nodes (8): usePublicUserProfile(), getAcademicTree(), apiFetchPaginated(), endpoints, getPublicUserProfile(), listPublicUserDocuments(), Paginated, PublicUserProfile

### Community 101 - "PdfViewer"
Cohesion: 0.24
Nodes (6): PageStepper(), commit(), PagePicker(), commit(), PdfViewer(), clampPage()

### Community 102 - "TypeDocument"
Cohesion: 0.29
Nodes (5): documentMetadataSchema, DocumentMetadataValues, validValues, TypeDocument, TYPES_DOCUMENT

### Community 103 - "recherche/page.tsx"
Cohesion: 0.38
Nodes (3): AdminSearchContent(), AdminSearchSkeleton(), metadata

### Community 104 - "charter-content.tsx"
Cohesion: 0.33
Nodes (4): CharterContent(), COMMITMENTS, SANCTIONS, metadata

### Community 105 - "filiere-filters.tsx"
Cohesion: 0.70
Nodes (4): SearchFilters(), FiliereFilters(), formatNiveau(), formatSemestre()

### Community 106 - "use-download-document.ts"
Cohesion: 0.60
Nodes (4): DownloadVariables, saveFile(), useDownloadDocument(), downloadDocument()

## Knowledge Gaps
- **479 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+474 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 633 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `moderation.ts`, `admin-users-content.tsx`, `useSession`, `use-documents-search.ts`, `web/package.json`, `lucide-react`, `categories-content.tsx`, `admin-tree-content.tsx`, `admin-mobile-menu.tsx`, `next`, `register-screen.tsx`, `forgot-password-screen.tsx`, `admin-academic-tree.ts`, `cn`, `button.tsx`, `footer.tsx`, `api/documents.ts`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `ue-documents-content.tsx`, `admin/moderation/[id]/page.tsx`, `profil/page.tsx`, `app/layout.tsx`, `moderation-content.tsx`, `filiere-detail-content.tsx`, `routes.ts`, `login-screen.tsx`, `academic-navigation.ts`, `public-profile-content.tsx`, `container.tsx`, `edit-document-content.tsx`, `use-new-document-flow.ts`, `queryKeys`, `admin-page-guard.tsx`, `profile-document-grid.tsx`, `Button`, `search-filters.tsx`, `admin-dashboard.tsx`, `recherche/page.tsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `moderation.ts`, `useSession`, `react`, `lucide-react`, `useAcademicTree`, `categories-content.tsx`, `admin-tree-content.tsx`, `use-admin-academic-mutations.ts`, `document-card.tsx`, `admin-mobile-menu.tsx`, `forgot-password-screen.tsx`, `admin-academic-tree.ts`, `button.tsx`, `admin-evolution-chart.tsx`, `document-detail-page.tsx`, `document-detail.ts`, `enums.ts`, `filiere-detail-content.tsx`, `routes.ts`, `container.tsx`, `edit-document-content.tsx`, `profile-document-grid.tsx`, `Button`, `lib/profile.ts`, `search-filters.tsx`, `OnboardingFlow`, `admin-dashboard.tsx`, `PdfViewer`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Why does `ApiError` connect `mocks/reports.ts` to `document-detail-page.tsx`, `mocks/admin-academic.ts`, `mocks/users.ts`, `admin-users-content.tsx`, `client.ts`, `register-screen.tsx`, `forgot-password-screen.tsx`, `handlers.ts`, `public-profile-content.tsx`, `apiFetch`, `edit-document-content.tsx`, `use-new-document-flow.ts`, `mocks/admin.ts`, `report-detail-content.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _479 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09041835357624832 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0927536231884058 - nodes in this community are weakly interconnected._
- **Should `biome.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._