# Graph Report - uldocs  (2026-12-08)

## Corpus Check
- 425 files · ~137,923 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2129 nodes · 6495 edges · 109 communities (96 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dd217d2a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useSession
- mocks/admin-academic.ts
- report-detail-content.tsx
- mocks/documents.ts
- admin-users-content.tsx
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
- DocumentDetail
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- mocks/two-factor.ts
- favorites-content.tsx
- devDependencies
- routes/documents.ts
- react
- pdf-viewer.tsx
- uldocs
- problem-report-form.tsx
- Product Brief : UL Docs
- admin-documents-content.tsx
- scripts
- admin-tree-content.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- lib/copyright.ts
- web/AGENTS.md
- document-detail.ts
- next
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- contribute-link.tsx
- cn
- academic-navigation.ts
- mocks/admin.ts
- lib/document-upload.ts
- admin-page-guard.tsx
- admin-academic-tree.ts
- container.tsx
- mocks/academic.ts
- login-screen.tsx
- useAcademicTree
- format.ts
- use-new-document-flow.ts
- profile-settings.tsx
- useNewDocumentFlow
- categories-content.tsx
- onboarding-flow.tsx
- skeleton.tsx
- confirm-dialog.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- ue-documents-content.tsx
- api.ts
- mocks/users.ts
- lucide-react
- routes.ts
- button.tsx
- admin/profil/page.tsx
- admin/moderation/[id]/page.tsx
- lib/profile.ts
- Button
- api/auth.ts
- api/documents.ts
- admin-audit-content.tsx
- src/index.ts
- use-profile-summary.ts
- user.ts
- use-admin-settings.ts
- OnboardingFlow
- admin-user-detail-content.tsx
- academic-labels.ts
- document-detail-page.tsx
- server.ts
- app/layout.tsx
- @tanstack/react-query
- public-profile-content.tsx
- use-profile-documents.ts
- profile-content.tsx
- ProfileDocumentGrid
- use-favorite-document.ts
- profil/[id]/page.tsx
- mocks/admin-settings.ts
- formatCount
- use-admin-academic-tree.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 164 edges
2. `react` - 123 edges
3. `lucide-react` - 95 edges
4. `mockRequest()` - 79 edges
5. `routes` - 76 edges
6. `apiFetch()` - 62 edges
7. `ApiError` - 61 edges
8. `next` - 55 edges
9. `useSession()` - 48 edges
10. `@tanstack/react-query` - 44 edges

## Surprising Connections (you probably didn't know these)
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `EditDocumentPanel()` --calls--> `useAcademicTree()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/modifier/components/edit-document-content.tsx → apps/web/hooks/use-academic-tree.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (109 total, 4 thin omitted)

### Community 0 - "useSession"
Cohesion: 0.22
Nodes (16): AdminAccountMenu(), AdminMobileMenu(), COPYRIGHT_MOTIF, DocumentReportDialog(), DesktopAccountMenu(), MobileMenu(), UserAvatar(), useDialog() (+8 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "report-detail-content.tsx"
Cohesion: 0.05
Nodes (59): metadata, ModerationAccess(), ModerationContent(), ModerationDashboard(), ModerationFilters(), ModerationFiltersProps, ModerationReportCard(), ModerationCardsSkeleton() (+51 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (34): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+26 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.12
Nodes (23): ACTION_CONFIRM_LABELS, AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters(), AdminUsersSkeleton() (+15 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "mocks/reports.ts"
Cohesion: 0.13
Nodes (28): getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), countMockReportsForUploader(), ensureActionable() (+20 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (27): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+19 more)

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

### Community 14 - "document-card.tsx"
Cohesion: 0.09
Nodes (26): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), ReportDetailView(), CardVariant, DocumentCardProps, GridContent(), RatingMeta() (+18 more)

### Community 15 - "DocumentDetail"
Cohesion: 0.21
Nodes (11): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentMobileBar(), DocumentShareButton(), ShareVariant, FavoriteButton(), useFavoriteToggle() (+3 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.16
Nodes (33): ApiError, getUeContext(), getMockAdminUser(), updateMockAdminUser(), createMockDocument(), updateMockDocument(), delay(), mockRequest() (+25 more)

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

### Community 23 - "mocks/two-factor.ts"
Cohesion: 0.11
Nodes (21): AdminTwoFactorSetup(), TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus(), cancelAdminTwoFactorSetup(), createAdminTwoFactorSetup(), getAdminTwoFactorStatus(), verifyAdminTwoFactorSetup() (+13 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.31
Nodes (8): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VoteDocument, VOTES_DOCUMENT

### Community 27 - "react"
Cohesion: 0.08
Nodes (22): OtpCodeInput(), SetupStep, AuthDialogProps, PdfToolbar(), CopyrightReportPageContent(), CopyrightReportDialog(), CopyrightReportFlow(), handleProofChange() (+14 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.10
Nodes (16): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, PageStepper(), commit(), PAGE_WIDTH_CLASS, pageElementId(), PagePicker() (+8 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "problem-report-form.tsx"
Cohesion: 0.14
Nodes (20): ProblemReportFormProps, useSubmitCopyrightReport(), useSubmitProblemReport(), submitCopyrightReport(), submitProblemReport(), getMockProblemReports(), problemReports, resetMockProblemReports() (+12 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "admin-documents-content.tsx"
Cohesion: 0.15
Nodes (13): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsToolbar(), PROFILE_GRID_SKELETON_KEYS, ProfileEmptyState, getPageItems(), PageItem, SearchPagination() (+5 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "admin-tree-content.tsx"
Cohesion: 0.11
Nodes (38): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+30 more)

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

### Community 40 - "lib/copyright.ts"
Cohesion: 0.09
Nodes (26): buildCopyrightReportFormData(), COPYRIGHT_EMAIL_MAX_LENGTH, COPYRIGHT_MESSAGE_MAX_LENGTH, COPYRIGHT_MESSAGE_MIN_LENGTH, COPYRIGHT_NAME_MAX_LENGTH, COPYRIGHT_NAME_MIN_LENGTH, COPYRIGHT_PROOF_ACCEPT, COPYRIGHT_PROOF_MAX_BYTES (+18 more)

### Community 42 - "document-detail.ts"
Cohesion: 0.17
Nodes (18): DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop(), ReactionVariables, useDocumentReaction(), setDocumentReaction() (+10 more)

### Community 43 - "next"
Cohesion: 0.14
Nodes (8): metadata, NewDocumentFlow(), NewDocumentForm(), metadata, AUTH_PATHS, getSafeNextPath(), nextConfig, next

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.17
Nodes (19): AuthLink(), RegisterForm(), EMPTY_DRAFT, FloatingInput, FloatingInputProps, LoadingDots(), PasswordInput, PasswordInputProps (+11 more)

### Community 49 - "contribute-link.tsx"
Cohesion: 0.17
Nodes (10): CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+2 more)

### Community 50 - "cn"
Cohesion: 0.11
Nodes (20): AdminFloatingControls(), ConfigurationSection(), Section, SECTIONS, DocumentFavoriteRow(), PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton() (+12 more)

### Community 51 - "academic-navigation.ts"
Cohesion: 0.18
Nodes (16): SearchFilters(), FiliereFilters(), useFiliereFilters(), formatNiveau(), formatSemestre(), AcademicFiliere, AcademicNiveau, AcademicSemestre (+8 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.12
Nodes (25): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+17 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.13
Nodes (24): ContributeSection(), UploadStep(), handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+16 more)

### Community 60 - "admin-page-guard.tsx"
Cohesion: 0.05
Nodes (23): metadata, SKELETON_KEYS, AdminDocumentsContent(), AdminDocumentEditPageProps, metadata, metadata, metadata, metadata (+15 more)

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (31): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+23 more)

### Community 62 - "container.tsx"
Cohesion: 0.15
Nodes (14): FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), EmptyResults(), CategorySection(), DocumentSection() (+6 more)

### Community 63 - "mocks/academic.ts"
Cohesion: 0.11
Nodes (19): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), MockFiliere, MockNiveau, MockSemestre (+11 more)

### Community 64 - "login-screen.tsx"
Cohesion: 0.11
Nodes (7): AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), RegisterScreen(), useAppShellInert(), useNextPath()

### Community 65 - "useAcademicTree"
Cohesion: 0.10
Nodes (24): useAdminDocumentFilterOptions(), CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailContent(), FiliereDetailSkeleton() (+16 more)

### Community 66 - "format.ts"
Cohesion: 0.14
Nodes (26): AdminDashboard(), AdminEvolutionChart(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, useAdminStats(), ADMIN_CHART_METRIC_LABELS (+18 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.17
Nodes (15): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues (+7 more)

### Community 68 - "profile-settings.tsx"
Cohesion: 0.28
Nodes (5): SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), changePassword(), deleteMyAccount()

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (11): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+3 more)

### Community 70 - "categories-content.tsx"
Cohesion: 0.18
Nodes (10): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+2 more)

### Community 71 - "onboarding-flow.tsx"
Cohesion: 0.13
Nodes (18): AuthDialog(), getFocusableElements(), handleKeyDown(), Step, STEP_CONTENT, STEPS, RegisterSuccess(), AuthSelect() (+10 more)

### Community 72 - "skeleton.tsx"
Cohesion: 0.11
Nodes (11): AdminDashboardSkeleton(), AdminDocumentsSkeleton(), SKELETON_KEYS, DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps, metadata, DocumentCardSkeleton() (+3 more)

### Community 73 - "confirm-dialog.tsx"
Cohesion: 0.09
Nodes (19): AdminDocumentMenu(), ConfirmDialog(), ConfirmDialogProps, TONE_STYLES, DocumentOwnerMenuProps, ActionMenu(), ActionMenuItem, ActionMenuProps (+11 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.20
Nodes (8): AdminAccess(), EditProfileContent(), EditProfileForm(), metadata, ProfileLocked(), ButtonLink(), useUpdateProfile(), withNextPath()

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.13
Nodes (15): DocumentEditContext, EditDocumentContent(), EditDocumentForm(), EditDocumentPanel(), EditDocumentSkeleton(), EditDocumentPageProps, useUpdateDocument(), getAcademicCascadeOptions() (+7 more)

### Community 76 - "ue-documents-content.tsx"
Cohesion: 0.16
Nodes (14): UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, FACULTE_DESCRIPTIONS, FALLBACK_DESCRIPTION, FILIERE_DESCRIPTIONS (+6 more)

### Community 77 - "api.ts"
Cohesion: 0.09
Nodes (32): request(), AdminAcademicCounts, AdminFaculteBulkDeletePayload, AdminFaculteBulkDeleteResult, AdminFaculteCreatePayload, AdminFaculteTree, AdminFaculteUpdatePayload, AdminFiliereCreatePayload (+24 more)

### Community 78 - "mocks/users.ts"
Cohesion: 0.10
Nodes (23): mockAcademic, resetMockAdminState(), analyses, anglais, clearStoredSessionUserId(), CURRENT_USER, droitPrive, economie (+15 more)

### Community 79 - "lucide-react"
Cohesion: 0.16
Nodes (9): AdminHeader(), AdminShell(), AdminSidebar(), instant, SUGGESTIONS, ADMIN_NAV_ITEMS, AdminNavItem, isAdminNavItemActive() (+1 more)

### Community 80 - "routes.ts"
Cohesion: 0.25
Nodes (8): AdminHeaderSearch(), AdminNotifications(), AuthMobileTopBar(), HeaderSearch(), PRESERVED_KEYS, SearchBar(), SearchBarProps, routes

### Community 81 - "button.tsx"
Cohesion: 0.14
Nodes (14): ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), SuccessStep(), DocumentCard(), ButtonLinkProps, ButtonProps, ButtonSize (+6 more)

### Community 82 - "admin/profil/page.tsx"
Cohesion: 0.21
Nodes (8): metadata, ProfileContent(), PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 83 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 84 - "lib/profile.ts"
Cohesion: 0.16
Nodes (14): EditProfilePanel(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, ProfileAcademicInfo, resolveAcademicSelection(), filterProfileDocuments(), formatProfileAcademic() (+6 more)

### Community 85 - "Button"
Cohesion: 0.13
Nodes (21): AdminDocumentsSearch, MobileFilterRow(), SearchFiltersProps, SheetOptions, TypeChip(), UeTypeChips(), FilterButton(), FilterField() (+13 more)

### Community 86 - "api/auth.ts"
Cohesion: 0.16
Nodes (14): useForgotPassword(), useLogin(), useRegister(), forgotPassword(), getMe(), getSession(), login(), logout() (+6 more)

### Community 87 - "api/documents.ts"
Cohesion: 0.20
Nodes (10): useReportDocument(), useSimilarDocuments(), UpdateDocumentVariables, listDocuments(), reportDocument(), updateDocument(), endpoints, DocumentListItem (+2 more)

### Community 88 - "admin-audit-content.tsx"
Cohesion: 0.11
Nodes (27): AdminRecentActivity(), AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, useAdminAuditSearch(), useAdminAudit() (+19 more)

### Community 89 - "src/index.ts"
Cohesion: 0.29
Nodes (11): getAdminStats(), listAdminDocuments(), listAdminUsers(), listAudit(), toQuery(), apiFetchPaginated(), AdminSearchParams, AdminStats (+3 more)

### Community 90 - "use-profile-summary.ts"
Cohesion: 0.33
Nodes (6): BADGE_ICONS, ProfileBadges(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge, ProfileBadgeIcon

### Community 91 - "user.ts"
Cohesion: 0.27
Nodes (12): AdminSearchResults(), useAdminDocuments(), useAdminUsers(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS, STATUT_UTILISATEUR_OPTIONS (+4 more)

### Community 92 - "use-admin-settings.ts"
Cohesion: 0.15
Nodes (11): AdminSettingsContent(), Footer(), FooterLinks(), Header(), PlatformAvailability(), ADMIN_SETTINGS_QUERY_KEY, useAdminSettings(), useUpdateAdminSettings() (+3 more)

### Community 93 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 94 - "admin-user-detail-content.tsx"
Cohesion: 0.21
Nodes (10): AdminUserActionDialog(), actionColor(), actionLabel(), AdminUserDetailContent(), UpdateAdminUserVariables, useAdminUserUpdate(), useAdminUser(), getAdminUser() (+2 more)

### Community 95 - "academic-labels.ts"
Cohesion: 0.10
Nodes (21): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+13 more)

### Community 96 - "document-detail-page.tsx"
Cohesion: 0.17
Nodes (12): DocumentDetailPage(), DocumentOptionsSheet(), DocumentCardAction(), DocumentOwnerMenu(), useDeleteDocument(), useDocument(), copyWithTextarea(), useShareDocument() (+4 more)

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "@tanstack/react-query"
Cohesion: 0.24
Nodes (9): useAdminDocumentBulkDelete(), DownloadVariables, saveFile(), useDownloadDocument(), BulkAction, deleteDocument(), downloadDocument(), queryKeys (+1 more)

### Community 100 - "public-profile-content.tsx"
Cohesion: 0.29
Nodes (9): PublicProfileView(), usePublicProfileSummary(), usePublicUserProfile(), usePublicUserDocuments(), getPublicUserProfile(), listPublicUserDocuments(), buildPublicProfileBadges(), PROFILE_PAGE_SIZE (+1 more)

### Community 101 - "use-profile-documents.ts"
Cohesion: 0.29
Nodes (9): FavoritesList(), SKELETON_KEYS, useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), listFavoriteDocuments() (+1 more)

### Community 102 - "profile-content.tsx"
Cohesion: 0.23
Nodes (8): ProfileDetails(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, ProfileTabs(), TabLink(), useProfileSummary(), ProfileTab

### Community 103 - "ProfileDocumentGrid"
Cohesion: 0.22
Nodes (4): DocumentsQuery, ProfileDocumentGrid(), PublicProfileDocuments(), useProfileDocumentBulkAction()

### Community 104 - "use-favorite-document.ts"
Cohesion: 0.39
Nodes (7): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), addFavorite(), removeFavorite()

### Community 105 - "profil/[id]/page.tsx"
Cohesion: 0.33
Nodes (4): PublicProfileContent(), PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 106 - "mocks/admin-settings.ts"
Cohesion: 0.40
Nodes (5): DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), AdminSettings, FORMATS_DOCUMENT

### Community 107 - "formatCount"
Cohesion: 0.50
Nodes (4): ProfileStats(), ProfileStatsProps, DownloadsMeta(), formatCount()

## Knowledge Gaps
- **533 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+528 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 726 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useSession`, `report-detail-content.tsx`, `admin-users-content.tsx`, `use-documents-search.ts`, `web/package.json`, `document-card.tsx`, `DocumentDetail`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `admin-documents-content.tsx`, `admin-tree-content.tsx`, `next`, `register-screen.tsx`, `contribute-link.tsx`, `cn`, `academic-navigation.ts`, `admin-page-guard.tsx`, `admin-academic-tree.ts`, `container.tsx`, `login-screen.tsx`, `useAcademicTree`, `format.ts`, `use-new-document-flow.ts`, `profile-settings.tsx`, `categories-content.tsx`, `onboarding-flow.tsx`, `skeleton.tsx`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `ue-documents-content.tsx`, `lucide-react`, `routes.ts`, `button.tsx`, `admin/profil/page.tsx`, `admin/moderation/[id]/page.tsx`, `Button`, `api/documents.ts`, `admin-audit-content.tsx`, `use-admin-settings.ts`, `admin-user-detail-content.tsx`, `document-detail-page.tsx`, `app/layout.tsx`, `public-profile-content.tsx`, `use-profile-documents.ts`, `profil/[id]/page.tsx`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `useSession`, `report-detail-content.tsx`, `admin-users-content.tsx`, `document-card.tsx`, `DocumentDetail`, `react`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `admin-documents-content.tsx`, `admin-tree-content.tsx`, `document-detail.ts`, `register-screen.tsx`, `lib/document-upload.ts`, `admin-academic-tree.ts`, `container.tsx`, `login-screen.tsx`, `useAcademicTree`, `format.ts`, `categories-content.tsx`, `onboarding-flow.tsx`, `skeleton.tsx`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `lucide-react`, `routes.ts`, `button.tsx`, `Button`, `use-admin-settings.ts`, `OnboardingFlow`, `admin-user-detail-content.tsx`, `profile-content.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Why does `lucide-react` connect `lucide-react` to `useSession`, `report-detail-content.tsx`, `admin-users-content.tsx`, `web/package.json`, `document-card.tsx`, `DocumentDetail`, `favorites-content.tsx`, `react`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `admin-documents-content.tsx`, `document-detail.ts`, `register-screen.tsx`, `contribute-link.tsx`, `cn`, `lib/document-upload.ts`, `admin-academic-tree.ts`, `container.tsx`, `useAcademicTree`, `format.ts`, `profile-settings.tsx`, `categories-content.tsx`, `onboarding-flow.tsx`, `confirm-dialog.tsx`, `edit-profile-content.tsx`, `edit-document-content.tsx`, `routes.ts`, `button.tsx`, `Button`, `admin-audit-content.tsx`, `use-profile-summary.ts`, `user.ts`, `admin-user-detail-content.tsx`, `document-detail-page.tsx`, `use-profile-documents.ts`, `profile-content.tsx`, `ProfileDocumentGrid`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _533 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `report-detail-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05322128851540616 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09041835357624832 - nodes in this community are weakly interconnected._
- **Should `admin-users-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12315270935960591 - nodes in this community are weakly interconnected._