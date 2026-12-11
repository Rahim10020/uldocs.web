# Graph Report - uldocs  (2026-12-11)

## Corpus Check
- 453 files · ~145,866 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2256 nodes · 7004 edges · 113 communities (100 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3ff85121`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- admin-copyright-report-detail.tsx
- mocks/admin-academic.ts
- handlers.ts
- mocks/documents.ts
- mocks/two-factor.ts
- biome.json
- mocks/reports.ts
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- document-card.tsx
- document-owner-menu.tsx
- tasks
- mocks/users.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- profile-preferences.tsx
- src/index.ts
- devDependencies
- routes/documents.ts
- utils.ts
- pdf-viewer.tsx
- uldocs
- mocks/academic.ts
- Product Brief : UL Docs
- cn
- scripts
- apiFetch
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- copyright-report-flow.tsx
- web/AGENTS.md
- admin-academic-tree.ts
- filiere-detail-content.tsx
- Backlog MVP — ce qu'il reste à faire
- forgot-password-screen.tsx
- admin-users.ts
- format.ts
- user.ts
- mocks/admin.ts
- lib/document-upload.ts
- admin-users-content.tsx
- admin-tree-mobile.tsx
- container.tsx
- api/documents.ts
- api/admin.ts
- academic-labels.ts
- document-detail.ts
- use-new-document-flow.ts
- register-screen.tsx
- useNewDocumentFlow
- similar-documents.tsx
- api.ts
- ue-documents-content.tsx
- action-menu.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- categories-content.tsx
- routes.ts
- avatar-upload.tsx
- next
- api/reports.ts
- button.tsx
- react
- lib/reports.ts
- PdfViewer
- lucide-react
- admin-notifications.tsx
- admin-settings-content.tsx
- audit.ts
- use-profile-documents.ts
- lib/profile.ts
- admin-user-detail-content.tsx
- use-admin-settings.ts
- document-detail-page.tsx
- admin/moderation/[id]/page.tsx
- zod
- admin-documents-content.tsx
- report-detail-content.tsx
- app/layout.tsx
- moderation-content.tsx
- useBodyScrollLock
- AuthSelect
- admin-tree-content.tsx
- profile-document-grid.tsx
- moderation-filters.tsx
- public-profile-content.tsx
- use-public-profile.ts
- AdminSettingsContent
- use-download-document.ts
- use-admin-academic-tree.ts
- moderation.ts
- report-status.tsx
- server.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 173 edges
2. `react` - 131 edges
3. `lucide-react` - 102 edges
4. `mockRequest()` - 91 edges
5. `routes` - 80 edges
6. `apiFetch()` - 69 edges
7. `ApiError` - 67 edges
8. `next` - 57 edges
9. `useSession()` - 52 edges
10. `Button()` - 49 edges

## Surprising Connections (you probably didn't know these)
- `updatePreferences()` --calls--> `mockRequest()`  [EXTRACTED]
  apps/web/__tests__/lib/mocks/preferences.test.ts → apps/web/lib/mocks/handlers.ts
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (113 total, 4 thin omitted)

### Community 0 - "admin-copyright-report-detail.tsx"
Cohesion: 0.15
Nodes (15): AdminCopyrightReportDetail(), AdminCopyrightReportsContent(), useAdminCopyrightReport(), useAdminCopyrightReports(), useDecideAdminCopyrightReport(), getAcademicTree(), decideAdminCopyrightReport(), getAdminCopyrightReport() (+7 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (49): refreshMockAcademic(), assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe() (+41 more)

### Community 2 - "handlers.ts"
Cohesion: 0.08
Nodes (62): request(), ApiError, getUeContext(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), updateMockAdminUser(), copyrightReports (+54 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (33): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+25 more)

### Community 4 - "mocks/two-factor.ts"
Cohesion: 0.11
Nodes (21): AdminTwoFactorSetup(), TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus(), cancelAdminTwoFactorSetup(), createAdminTwoFactorSetup(), getAdminTwoFactorStatus(), verifyAdminTwoFactorSetup() (+13 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "mocks/reports.ts"
Cohesion: 0.14
Nodes (28): resetMockAdminState(), getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), createMockReport() (+20 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (29): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+21 more)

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

### Community 14 - "document-card.tsx"
Cohesion: 0.13
Nodes (15): AdminDocumentsSkeleton(), SKELETON_KEYS, AdminUserRecentDocuments(), CardVariant, DocumentCardProps, DocumentCardSkeleton(), GridContent(), SearchListContent() (+7 more)

### Community 15 - "document-owner-menu.tsx"
Cohesion: 0.13
Nodes (15): DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet(), DocumentShareButton(), ShareVariant, DocumentCardAction() (+7 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "mocks/users.ts"
Cohesion: 0.08
Nodes (30): resetMockUserPreferences(), analyses, anglais, clearStoredSessionUserId(), droitPrive, economie, genieLogiciel, getMockSessionUser() (+22 more)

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

### Community 23 - "profile-preferences.tsx"
Cohesion: 0.26
Nodes (10): ProfilePreferences(), Toggle(), ToggleProps, useUpdateUserPreferences(), useUserPreferences(), getMyPreferences(), updateMyPreferences(), isLangue() (+2 more)

### Community 24 - "src/index.ts"
Cohesion: 0.24
Nodes (8): useAdminDocumentBulkDelete(), UpdateAdminUserVariables, ReactionVariables, BulkAction, deleteDocument(), queryKeys, ReportSearchParams, @tanstack/react-query

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "utils.ts"
Cohesion: 0.18
Nodes (19): AdminAccountMenu(), AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, DesktopAccountMenu(), MobileMenu() (+11 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.10
Nodes (18): AdminShellSkeleton(), PreviewFallback(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, ImagePreview(), ImageStatus, PageThumbnail(), PageThumbnailRail() (+10 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "mocks/academic.ts"
Cohesion: 0.10
Nodes (23): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+15 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "cn"
Cohesion: 0.16
Nodes (12): AdminFloatingControls(), AUDIT_SKELETON_COLUMNS, SKELETON_ROWS, StatusFilterButton(), AcademicPageHeaderSkeleton(), Breadcrumb(), BreadcrumbItem, getPageItems() (+4 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "apiFetch"
Cohesion: 0.15
Nodes (30): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+22 more)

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

### Community 40 - "copyright-report-flow.tsx"
Cohesion: 0.05
Nodes (49): CopyrightReportPageContent(), CopyrightReportFlow(), handleProofChange(), CopyrightReportFlowProps, CopyrightReportStep, ProblemReportForm(), ProblemReportFormProps, formControlClass (+41 more)

### Community 42 - "admin-academic-tree.ts"
Cohesion: 0.22
Nodes (17): AdminTreeDesktop(), buildVisibleRows(), walk(), flattenTree(), getChildren(), getExpandableKeys(), idFromParams(), nodeKey() (+9 more)

### Community 43 - "filiere-detail-content.tsx"
Cohesion: 0.06
Nodes (43): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SearchFilters(), FiliereDetailContent(), FiliereDetailSkeleton() (+35 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (34): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+26 more)

### Community 48 - "forgot-password-screen.tsx"
Cohesion: 0.12
Nodes (18): AuthLink(), ForgotPasswordScreen(), LoginForm(), LoadingDots(), useForgotPassword(), useLogin(), forgotPassword(), emailSchema (+10 more)

### Community 49 - "admin-users.ts"
Cohesion: 0.18
Nodes (14): ACTION_CONFIRM_LABELS, AdminUserActionDialog(), AdminUserActions(), ADMIN_USER_ACTION_LABELS, ADMIN_USER_REASON_MAX_LENGTH, ADMIN_USER_REASON_MIN_LENGTH, ADMIN_USERS_PAGE_SIZE, adminUserReasonSchema (+6 more)

### Community 50 - "format.ts"
Cohesion: 0.18
Nodes (11): ReportDetailView(), ProfileStats(), ProfileStatsProps, DownloadsMeta(), UploadedDocumentCard(), FormatBadge(), LABELS, formatCount() (+3 more)

### Community 51 - "user.ts"
Cohesion: 0.20
Nodes (14): AdminUserPrivateInformation(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), LANGUE_LABELS, LANGUE_OPTIONS, ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS, STATUT_UTILISATEUR_OPTIONS (+6 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.11
Nodes (27): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+19 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.14
Nodes (24): ContributeSection(), UploadStep(), handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+16 more)

### Community 60 - "admin-users-content.tsx"
Cohesion: 0.14
Nodes (15): AdminUsersContent(), PendingAction, UserAccountBadges(), AdminUsersFilters(), AdminUsersSkeleton(), AdminUserDetailContent(), confirmAction(), metadata (+7 more)

### Community 61 - "admin-tree-mobile.tsx"
Cohesion: 0.20
Nodes (17): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT, EMPTY_PADDING (+9 more)

### Community 62 - "container.tsx"
Cohesion: 0.13
Nodes (15): FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), EmptyResults(), metadata, CategorySection() (+7 more)

### Community 63 - "api/documents.ts"
Cohesion: 0.13
Nodes (20): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), useReportDocument(), SEARCH_SUGGESTION_LIMIT, UpdateDocumentVariables (+12 more)

### Community 64 - "api/admin.ts"
Cohesion: 0.23
Nodes (14): AdminSearchResults(), useAdminDocuments(), useAdminUsers(), useAdminUser(), getAdminStats(), getAdminUser(), listAdminDocuments(), listAdminUsers() (+6 more)

### Community 65 - "academic-labels.ts"
Cohesion: 0.11
Nodes (18): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS (+10 more)

### Community 66 - "document-detail.ts"
Cohesion: 0.16
Nodes (19): DocumentActionBar(), DocumentPreview(), DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), useDocumentReaction() (+11 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (10): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+2 more)

### Community 68 - "register-screen.tsx"
Cohesion: 0.08
Nodes (23): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthMobileTopBar(), AuthModal(), LoginScreen(), OnboardingFlow() (+15 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.10
Nodes (15): ClassificationStep(), ConfirmCancelDialog(), NewDocumentForm(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue() (+7 more)

### Community 70 - "similar-documents.tsx"
Cohesion: 0.40
Nodes (5): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), RatingMeta(), formatRating()

### Community 71 - "api.ts"
Cohesion: 0.09
Nodes (37): AdminAcademicCounts, AdminFaculteTree, ApiResponse, ChangePasswordPayload, DocumentCreatePayload, DocumentReactionPayload, NotificationPreferences, PaginatedResponse (+29 more)

### Community 72 - "ue-documents-content.tsx"
Cohesion: 0.19
Nodes (9): UeDocumentsContent(), UeDocumentsSkeleton(), UeDocumentsEmpty(), MatierePageProps, metadata, AcademicPageHeader(), DocumentResults(), DocumentResultsSkeleton() (+1 more)

### Community 73 - "action-menu.tsx"
Cohesion: 0.21
Nodes (7): ActionMenu(), ActionMenuProps, DesktopItem(), ItemIcon(), itemStyles(), MobileItem(), useMediaQuery()

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.14
Nodes (14): EditDocumentPanel(), EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, useAcademicTree(), useUpdateProfile(), AcademicSelection (+6 more)

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.12
Nodes (14): AdminDocumentEditPageProps, metadata, DocumentEditContext, EditDocumentContent(), EditDocumentForm(), EditDocumentSkeleton(), EditDocumentPageProps, getAcademicCascadeOptions() (+6 more)

### Community 76 - "categories-content.tsx"
Cohesion: 0.20
Nodes (9): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+1 more)

### Community 77 - "routes.ts"
Cohesion: 0.10
Nodes (20): AdminHeaderSearch(), CharterContent(), COMMITMENTS, SANCTIONS, metadata, ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+12 more)

### Community 78 - "avatar-upload.tsx"
Cohesion: 0.24
Nodes (10): AvatarUpload(), handleFileChange(), useUploadAvatar(), uploadAvatar(), AVATAR_ACCEPT, AVATAR_ACCEPTED_TYPES, AVATAR_MAX_SIZE_BYTES, AVATAR_MAX_SIZE_MB (+2 more)

### Community 79 - "next"
Cohesion: 0.07
Nodes (21): metadata, SKELETON_KEYS, metadata, metadata, metadata, AdminSearchContent(), AdminSearchSkeleton(), metadata (+13 more)

### Community 80 - "api/reports.ts"
Cohesion: 0.27
Nodes (9): ReportDetail(), ModerationDecisionInput, useModerationDecision(), useReport(), applyModerationAction(), getReport(), rejectReport(), ModerationActionPayload (+1 more)

### Community 81 - "button.tsx"
Cohesion: 0.09
Nodes (23): SUGGESTIONS, DetailsStep(), SuccessStep(), FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata, ConfirmDialog() (+15 more)

### Community 82 - "react"
Cohesion: 0.14
Nodes (10): OtpCodeInput(), SetupStep, CopyrightReportDialog(), ProblemReportDialog(), AuthSelectOption, AuthSelectProps, TEXT_FIELD_FOCUS_CLASS, Modal() (+2 more)

### Community 83 - "lib/reports.ts"
Cohesion: 0.20
Nodes (14): COPYRIGHT_MOTIF, MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema, MOTIF_SIGNALEMENT_OPTIONS, ReportDocumentFormOutput (+6 more)

### Community 84 - "PdfViewer"
Cohesion: 0.18
Nodes (9): PageStepper(), commit(), pageElementId(), PagePicker(), commit(), PdfPage(), PdfViewer(), clampPage() (+1 more)

### Community 85 - "lucide-react"
Cohesion: 0.09
Nodes (32): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), MobileFilterRow(), SearchFiltersProps, SheetOptions, TypeFilterRow() (+24 more)

### Community 86 - "admin-notifications.tsx"
Cohesion: 0.43
Nodes (6): AdminNotifications(), ModerationDashboard(), usePendingAdminCopyrightReports(), useOpenReportsCount(), useReports(), listReports()

### Community 87 - "admin-settings-content.tsx"
Cohesion: 0.11
Nodes (17): ConfigurationSection(), Section, SECTIONS, SecuritySection(), ProfileSettings(), ProfileTabs(), TabLink(), MobileBackButton() (+9 more)

### Community 88 - "audit.ts"
Cohesion: 0.06
Nodes (48): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone (+40 more)

### Community 89 - "use-profile-documents.ts"
Cohesion: 0.40
Nodes (7): useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), listFavoriteDocuments(), listMyDocuments()

### Community 90 - "lib/profile.ts"
Cohesion: 0.14
Nodes (20): BADGE_ICONS, ProfileBadges(), ProfileContent(), ProfileDetails(), ProfileTabContent(), useProfileSummary(), usePublicProfileSummary(), PROFILE_BADGES (+12 more)

### Community 91 - "admin-user-detail-content.tsx"
Cohesion: 0.14
Nodes (13): actionColor(), AdminUserActionIconButton(), AdminUserActionTextButton(), AdminUserPublicProfileIconLink(), AdminUserDesktopActionBar(), AdminUserDetailIdentity(), AdminUserDetailSkeleton(), AdminUserDetailStatistics() (+5 more)

### Community 92 - "use-admin-settings.ts"
Cohesion: 0.17
Nodes (11): Footer(), FooterLinks(), Header(), PlatformAvailability(), ADMIN_SETTINGS_QUERY_KEY, useAdminSettings(), useUpdateAdminSettings(), getAdminSettings() (+3 more)

### Community 93 - "document-detail-page.tsx"
Cohesion: 0.13
Nodes (13): AdminDocumentMenu(), DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps, ActionMenuItem, useDeleteDocument(), useDocument() (+5 more)

### Community 94 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.14
Nodes (8): AdminModerationReportPageProps, metadata, AdminCopyrightReportRoute(), metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 95 - "zod"
Cohesion: 0.29
Nodes (5): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT, zod

### Community 96 - "admin-documents-content.tsx"
Cohesion: 0.22
Nodes (10): AdminDocumentsContent(), AdminDocumentsToolbar(), SelectionCheckbox(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters() (+2 more)

### Community 97 - "report-detail-content.tsx"
Cohesion: 0.36
Nodes (8): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetailError(), useModerationForm(), moderationDashboardHref(), getModerationReasonFieldCopy(), MODERATION_REASON_MAX_LENGTH, SignalementDetail

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "moderation-content.tsx"
Cohesion: 0.23
Nodes (5): metadata, ModerationContent(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata

### Community 100 - "useBodyScrollLock"
Cohesion: 0.38
Nodes (4): DocumentReportDialog(), useBodyScrollLock(), useDialog(), UseDialogOptions

### Community 101 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 102 - "admin-tree-content.tsx"
Cohesion: 0.13
Nodes (22): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+14 more)

### Community 103 - "profile-document-grid.tsx"
Cohesion: 0.13
Nodes (9): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), SearchResultsHeader(), ViewButton(), ViewToggle() (+1 more)

### Community 104 - "moderation-filters.tsx"
Cohesion: 0.33
Nodes (5): ModerationFilters(), ModerationFiltersProps, FILTER_KEYS, useReportsSearch(), STATUT_SIGNALEMENT_OPTIONS

### Community 105 - "public-profile-content.tsx"
Cohesion: 0.12
Nodes (14): ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), PublicProfileContent(), PublicProfileView(), PublicProfileRoute() (+6 more)

### Community 106 - "use-public-profile.ts"
Cohesion: 0.48
Nodes (4): usePublicUserProfile(), getPublicUserProfile(), listPublicUserDocuments(), PublicUserProfile

### Community 108 - "use-download-document.ts"
Cohesion: 0.60
Nodes (4): DownloadVariables, saveFile(), useDownloadDocument(), downloadDocument()

### Community 110 - "moderation.ts"
Cohesion: 0.27
Nodes (9): ModerationReportCard(), MODERATION_PAGE_SIZE, ModerationContext, moderationReportHref(), ModerationSearchState, parseModerationSearchState(), MOTIF_SIGNALEMENT_LABELS, readMotifSignalement() (+1 more)

### Community 112 - "report-status.tsx"
Cohesion: 0.50
Nodes (3): ReportStatus(), STATUS_TONES, STATUT_SIGNALEMENT_LABELS

## Knowledge Gaps
- **546 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+541 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 746 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin-copyright-report-detail.tsx`, `use-documents-search.ts`, `web/package.json`, `document-card.tsx`, `document-owner-menu.tsx`, `utils.ts`, `pdf-viewer.tsx`, `cn`, `copyright-report-flow.tsx`, `admin-academic-tree.ts`, `filiere-detail-content.tsx`, `forgot-password-screen.tsx`, `admin-users.ts`, `lib/document-upload.ts`, `admin-users-content.tsx`, `admin-tree-mobile.tsx`, `container.tsx`, `api/documents.ts`, `use-new-document-flow.ts`, `register-screen.tsx`, `ue-documents-content.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `categories-content.tsx`, `routes.ts`, `avatar-upload.tsx`, `next`, `button.tsx`, `lib/reports.ts`, `lucide-react`, `admin-settings-content.tsx`, `audit.ts`, `use-profile-documents.ts`, `admin-user-detail-content.tsx`, `use-admin-settings.ts`, `document-detail-page.tsx`, `admin/moderation/[id]/page.tsx`, `admin-documents-content.tsx`, `app/layout.tsx`, `moderation-content.tsx`, `useBodyScrollLock`, `admin-tree-content.tsx`, `profile-document-grid.tsx`, `moderation-filters.tsx`, `public-profile-content.tsx`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `document-card.tsx`, `document-owner-menu.tsx`, `profile-preferences.tsx`, `utils.ts`, `pdf-viewer.tsx`, `copyright-report-flow.tsx`, `filiere-detail-content.tsx`, `forgot-password-screen.tsx`, `admin-users.ts`, `format.ts`, `lib/document-upload.ts`, `admin-tree-mobile.tsx`, `container.tsx`, `document-detail.ts`, `register-screen.tsx`, `action-menu.tsx`, `edit-document-content.tsx`, `categories-content.tsx`, `routes.ts`, `button.tsx`, `react`, `lib/reports.ts`, `PdfViewer`, `lucide-react`, `admin-settings-content.tsx`, `audit.ts`, `admin-documents-content.tsx`, `useBodyScrollLock`, `AuthSelect`, `admin-tree-content.tsx`, `profile-document-grid.tsx`, `AdminSettingsContent`, `report-status.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `use-documents-search.ts`, `web/package.json`, `utils.ts`, `cn`, `filiere-detail-content.tsx`, `forgot-password-screen.tsx`, `admin-users-content.tsx`, `admin-tree-mobile.tsx`, `container.tsx`, `document-detail.ts`, `register-screen.tsx`, `ue-documents-content.tsx`, `action-menu.tsx`, `edit-profile-content.tsx`, `edit-document-content.tsx`, `categories-content.tsx`, `routes.ts`, `button.tsx`, `admin-settings-content.tsx`, `audit.ts`, `lib/profile.ts`, `admin-user-detail-content.tsx`, `admin/moderation/[id]/page.tsx`, `app/layout.tsx`, `moderation-content.tsx`, `profile-document-grid.tsx`, `moderation-filters.tsx`, `public-profile-content.tsx`, `AdminSettingsContent`, `moderation.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _546 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `admin-copyright-report-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14624505928853754 - nodes in this community are weakly interconnected._
- **Should `mocks/admin-academic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `handlers.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0761904761904762 - nodes in this community are weakly interconnected._