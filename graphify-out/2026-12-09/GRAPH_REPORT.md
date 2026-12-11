# Graph Report - uldocs  (2026-12-08)

## Corpus Check
- 434 files · ~138,603 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2148 nodes · 6567 edges · 104 communities (92 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c3d4853a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- copyright-report-flow.tsx
- mocks/admin-academic.ts
- lib/reports.ts
- mocks/documents.ts
- admin-users.ts
- biome.json
- ApiError
- compilerOptions
- 4. DTO publiques
- useAcademicTree
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- document-card.tsx
- lucide-react
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- mocks/two-factor.ts
- lib/support.ts
- devDependencies
- routes/documents.ts
- react
- pdf-viewer.tsx
- uldocs
- enums.ts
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
- skeleton.tsx
- forgot-password-screen.tsx
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- contribute-link.tsx
- admin-settings-content.tsx
- filiere-detail-content.tsx
- mocks/admin.ts
- lib/document-upload.ts
- admin-page-guard.tsx
- admin-academic-tree.ts
- container.tsx
- mocks/academic.ts
- admin-users-content.tsx
- favorites-content.tsx
- admin-evolution-chart.tsx
- use-new-document-flow.ts
- api/auth.ts
- useNewDocumentFlow
- profile-content.tsx
- (main)/documents/page.tsx
- ue-documents-content.tsx
- confirm-dialog.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- AdminSettingsContent
- api.ts
- mocks/users.ts
- useSession
- utils.ts
- next
- report-detail-content.tsx
- lib/profile.ts
- cn
- login-screen.tsx
- src/index.ts
- admin-audit-content.tsx
- admin/documents/[id]/modifier/page.tsx
- use-profile-summary.ts
- user.ts
- use-admin-settings.ts
- OnboardingFlow
- admin-user-detail-content.tsx
- academic-labels.ts
- TypeDocument
- server.ts
- app/layout.tsx
- moderation-content.tsx
- routes.ts
- profile-document-grid.tsx
- public-profile-content.tsx
- document-detail-skeleton.tsx
- document-upload-schema.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 164 edges
2. `react` - 124 edges
3. `lucide-react` - 98 edges
4. `mockRequest()` - 79 edges
5. `routes` - 77 edges
6. `apiFetch()` - 62 edges
7. `ApiError` - 61 edges
8. `next` - 55 edges
9. `useSession()` - 48 edges
10. `Button()` - 45 edges

## Surprising Connections (you probably didn't know these)
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `TabLink()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/profil/components/profile-tabs.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (104 total, 3 thin omitted)

### Community 0 - "copyright-report-flow.tsx"
Cohesion: 0.12
Nodes (12): CopyrightReportPageContent(), CopyrightReportFlow(), CopyrightReportFlowProps, CopyrightReportStep, ProblemReportForm(), ProblemReportFormProps, FloatingInputProps, formControlClass (+4 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "lib/reports.ts"
Cohesion: 0.13
Nodes (20): ModerationFilters(), ModerationFiltersProps, ReportStatus(), STATUS_TONES, MODERATION_DECISION_OPTIONS, MODERATION_REASON_MAX_LENGTH, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput (+12 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (34): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), deleteMockDocument(), DocumentSpec (+26 more)

### Community 4 - "admin-users.ts"
Cohesion: 0.21
Nodes (13): ACTION_CONFIRM_LABELS, AdminUserActions(), actionColor(), AdminUserActionIconButton(), AdminUserActionTextButton(), AdminUserPublicProfileIconLink(), ADMIN_USER_ACTION_LABELS, ADMIN_USER_REASON_MAX_LENGTH (+5 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "ApiError"
Cohesion: 0.09
Nodes (38): ApiError, DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), copyrightReports, getMockCopyrightReports(), MockCopyrightReport, resetMockCopyrightReports() (+30 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (27): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+19 more)

### Community 9 - "useAcademicTree"
Cohesion: 0.19
Nodes (20): EditDocumentPanel(), EditProfilePanel(), useAcademicTree(), DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux() (+12 more)

### Community 10 - "web/package.json"
Cohesion: 0.04
Nodes (45): dependencies, clsx, @hookform/resolvers, lucide-react, next, react, react-dom, react-hook-form (+37 more)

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
Nodes (28): AdminUserRecentDocuments(), DocumentTop(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), ReportDetailView(), ProfileStats(), ProfileStatsProps, CardVariant (+20 more)

### Community 15 - "lucide-react"
Cohesion: 0.09
Nodes (26): SUGGESTIONS, DocumentActionBar(), DocumentDetailPage(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentMobileBar(), DocumentOptionsSheet() (+18 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.20
Nodes (24): getUeContext(), createMockDocument(), updateMockDocument(), delay(), mockRequest(), parseAdminSearchParams(), parseAdminStatsPeriod(), parseAdminUserSearchParams() (+16 more)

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

### Community 24 - "lib/support.ts"
Cohesion: 0.16
Nodes (15): getMockProblemReports(), problemReports, resetMockProblemReports(), PROBLEM_DETAILS_MAX_LENGTH, PROBLEM_DETAILS_MIN_LENGTH, PROBLEM_DOCUMENT_URL_MAX_LENGTH, PROBLEM_EMAIL_MAX_LENGTH, ProblemReportFormOutput (+7 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "react"
Cohesion: 0.13
Nodes (15): OtpCodeInput(), SetupStep, AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, CopyrightReportDialog(), ProblemReportDialog() (+7 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.07
Nodes (32): DocumentReaction(), vote(), ReactionVariant, VOTES, PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS (+24 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "enums.ts"
Cohesion: 0.13
Nodes (18): ADMIN_USERS_PAGE_SIZE, Document, Enseignant, Filiere, ModerationAction, Niveau, Semestre, Tag (+10 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "admin-documents-content.tsx"
Cohesion: 0.20
Nodes (11): AdminDocumentsFilters(), AdminDocumentsFilterSelects(), useAdminDocumentFilterOptions(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), DocumentCardSkeleton(), SelectionCheckbox() (+3 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "admin-tree-content.tsx"
Cohesion: 0.12
Nodes (24): AdminTreeContent(), SKELETON_KEYS, AdminTreeToolbar(), useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau() (+16 more)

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
Cohesion: 0.11
Nodes (21): handleProofChange(), buildCopyrightReportFormData(), COPYRIGHT_EMAIL_MAX_LENGTH, COPYRIGHT_MESSAGE_MAX_LENGTH, COPYRIGHT_MESSAGE_MIN_LENGTH, COPYRIGHT_NAME_MAX_LENGTH, COPYRIGHT_NAME_MIN_LENGTH, COPYRIGHT_PROOF_ACCEPT (+13 more)

### Community 42 - "skeleton.tsx"
Cohesion: 0.20
Nodes (9): AdminSearchContent(), AdminSearchResults(), AdminSearchSkeleton(), metadata, AdminShellSkeleton(), Skeleton(), useAdminDocuments(), useAdminUsers() (+1 more)

### Community 43 - "forgot-password-screen.tsx"
Cohesion: 0.18
Nodes (11): ForgotPasswordScreen(), ModerationAccess(), ProfileLocked(), ButtonLink(), toggle(), useForgotPassword(), useNextPath(), forgotPassword() (+3 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.15
Nodes (19): AuthLink(), RegisterForm(), EMPTY_DRAFT, FloatingInput, PasswordInput, PasswordInputProps, emailSchema, ForgotPasswordFormValues (+11 more)

### Community 49 - "contribute-link.tsx"
Cohesion: 0.17
Nodes (10): CharterContent(), COMMITMENTS, SANCTIONS, metadata, UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink() (+2 more)

### Community 50 - "admin-settings-content.tsx"
Cohesion: 0.14
Nodes (11): ConfigurationSection(), Section, SECTIONS, AcademicPageHeaderSkeleton(), Breadcrumb(), BreadcrumbItem, MobileBackButton(), MobileBackButtonProps (+3 more)

### Community 51 - "filiere-detail-content.tsx"
Cohesion: 0.06
Nodes (45): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, SearchFilters(), FiliereDetailContent(), FiliereDetailSkeleton() (+37 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (31): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+23 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.15
Nodes (20): handleFilesAdd(), academicYearOptions(), ACCEPT_BY_FORMAT, addFilesToSelection(), currentAcademicYear(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+12 more)

### Community 60 - "admin-page-guard.tsx"
Cohesion: 0.13
Nodes (8): metadata, SKELETON_KEYS, metadata, metadata, metadata, metadata, AdminAccess(), AdminPageGuard()

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (30): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+22 more)

### Community 62 - "container.tsx"
Cohesion: 0.10
Nodes (24): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, ContributeSection(), FAQ_ITEMS, FaqSection() (+16 more)

### Community 63 - "mocks/academic.ts"
Cohesion: 0.11
Nodes (19): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), MockFiliere, MockNiveau, MockSemestre (+11 more)

### Community 64 - "admin-users-content.tsx"
Cohesion: 0.19
Nodes (11): AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters(), AdminUsersSkeleton(), useAdminUsersSearch(), getContributionCategory() (+3 more)

### Community 65 - "favorites-content.tsx"
Cohesion: 0.24
Nodes (5): FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata, useFavoriteDocuments()

### Community 66 - "admin-evolution-chart.tsx"
Cohesion: 0.11
Nodes (29): AdminDashboard(), AdminDashboardSkeleton(), AdminEvolutionChart(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, AdminUserDetailStatistics() (+21 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.29
Nodes (11): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+3 more)

### Community 68 - "api/auth.ts"
Cohesion: 0.15
Nodes (13): SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), useRegister(), changePassword(), deleteMyAccount(), getMe(), getSession() (+5 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.13
Nodes (10): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+2 more)

### Community 70 - "profile-content.tsx"
Cohesion: 0.27
Nodes (8): ProfileContent(), ProfileDetails(), ProfileTabs(), TabLink(), useMyDocuments(), useProfileDocuments(), useProfileSummary(), ProfileTab

### Community 71 - "(main)/documents/page.tsx"
Cohesion: 0.20
Nodes (5): HomeContent(), DocumentsContent(), metadata, DocumentSection(), useDocuments()

### Community 72 - "ue-documents-content.tsx"
Cohesion: 0.14
Nodes (14): EmptyResults(), UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, DocumentResults(), DocumentResultsSkeleton() (+6 more)

### Community 73 - "confirm-dialog.tsx"
Cohesion: 0.08
Nodes (23): AdminDocumentMenu(), RegisterSuccess(), ConfirmDialog(), ConfirmDialogProps, TONE_STYLES, DocumentOwnerMenu(), DocumentOwnerMenuProps, ActionMenu() (+15 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.14
Nodes (8): RegisterScreen(), EditProfileContent(), EditProfileForm(), metadata, useUpdateProfile(), EditProfileFormValues, editProfileSchema, zod

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.16
Nodes (13): DocumentEditContext, EditDocumentForm(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions(), ProfileAcademicInfo, resolveAcademicSelectionByUe() (+5 more)

### Community 77 - "api.ts"
Cohesion: 0.11
Nodes (40): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+32 more)

### Community 78 - "mocks/users.ts"
Cohesion: 0.09
Nodes (26): mockAcademic, resetMockAdminState(), getMockPublicUserProfile(), analyses, anglais, clearStoredSessionUserId(), CURRENT_USER, droitPrive (+18 more)

### Community 79 - "useSession"
Cohesion: 0.11
Nodes (26): AdminAccountMenu(), AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, COPYRIGHT_MOTIF, DocumentReportDialog() (+18 more)

### Community 81 - "utils.ts"
Cohesion: 0.09
Nodes (28): Step, STEP_CONTENT, STEPS, ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), UploadStep(), AuthSelect() (+20 more)

### Community 82 - "next"
Cohesion: 0.19
Nodes (9): metadata, PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab(), nextConfig (+1 more)

### Community 83 - "report-detail-content.tsx"
Cohesion: 0.13
Nodes (16): AdminModerationReportPageProps, metadata, ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail(), ReportDetailContent(), ReportDetailError(), ReportDetailSkeleton() (+8 more)

### Community 84 - "lib/profile.ts"
Cohesion: 0.39
Nodes (7): usePublicProfileSummary(), resolveAcademicSelection(), buildPublicProfileBadges(), filterProfileDocuments(), formatProfileAcademic(), normalizeProfileSearch(), PROFILE_TABS

### Community 85 - "cn"
Cohesion: 0.12
Nodes (27): AdminFloatingControls(), AdminDocumentsSearch, MobileFilterRow(), SearchFiltersProps, SheetOptions, TypeFilterRow(), TypeChip(), UeTypeChips() (+19 more)

### Community 86 - "login-screen.tsx"
Cohesion: 0.16
Nodes (6): AuthModal(), LoginForm(), LoginScreen(), useAppShellInert(), useLogin(), login()

### Community 87 - "src/index.ts"
Cohesion: 0.05
Nodes (69): PublicProfileView(), DownloadButton(), useAdminDocumentBulkDelete(), UpdateAdminUserVariables, useAdminUserUpdate(), useAdminUser(), useSubmitCopyrightReport(), ReactionVariables (+61 more)

### Community 88 - "admin-audit-content.tsx"
Cohesion: 0.14
Nodes (22): AdminRecentActivity(), AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, AdminUserModerationHistory(), useAdminAuditSearch() (+14 more)

### Community 89 - "admin/documents/[id]/modifier/page.tsx"
Cohesion: 0.20
Nodes (5): AdminDocumentEditPageProps, metadata, EditDocumentContent(), EditDocumentSkeleton(), EditDocumentPageProps

### Community 90 - "use-profile-summary.ts"
Cohesion: 0.33
Nodes (6): BADGE_ICONS, ProfileBadges(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge, ProfileBadgeIcon

### Community 91 - "user.ts"
Cohesion: 0.25
Nodes (11): AdminUserDetailIdentity(), AdminUserPrivateInformation(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS, STATUT_UTILISATEUR_OPTIONS, AdminUserListItem (+3 more)

### Community 92 - "use-admin-settings.ts"
Cohesion: 0.39
Nodes (6): ADMIN_SETTINGS_QUERY_KEY, useUpdateAdminSettings(), getAdminSettings(), updateAdminSettings(), AdminSettings, AdminSettingsUpdatePayload

### Community 93 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 94 - "admin-user-detail-content.tsx"
Cohesion: 0.21
Nodes (7): AdminUserActionDialog(), AdminUserDesktopActionBar(), AdminUserDetailContent(), AdminUserDetailSkeleton(), AdminUserMobileActionRail(), AdminUserPageProps, metadata

### Community 95 - "academic-labels.ts"
Cohesion: 0.10
Nodes (21): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+13 more)

### Community 96 - "TypeDocument"
Cohesion: 0.22
Nodes (10): AdminDocumentsContent(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS (+2 more)

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "moderation-content.tsx"
Cohesion: 0.12
Nodes (16): metadata, ModerationContent(), ModerationDashboard(), ModerationReportCard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, FILTER_KEYS (+8 more)

### Community 102 - "routes.ts"
Cohesion: 0.13
Nodes (16): AdminHeaderSearch(), AdminNotifications(), AuthMobileTopBar(), ProfileHeaderProps, ProfileHeaderUser, Footer(), FooterLinks(), Header() (+8 more)

### Community 103 - "profile-document-grid.tsx"
Cohesion: 0.16
Nodes (9): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, useProfileDocumentBulkAction(), listAllPages(), useAllProfileDocuments(), PROFILE_PAGE_SIZE (+1 more)

### Community 105 - "public-profile-content.tsx"
Cohesion: 0.21
Nodes (7): ProfileHeader(), PublicProfileContent(), PublicProfileDocuments(), PublicProfileRoute(), metadata, PublicProfilePageProps, usePublicUserProfile()

### Community 106 - "document-detail-skeleton.tsx"
Cohesion: 0.33
Nodes (3): DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentPageProps

### Community 107 - "document-upload-schema.ts"
Cohesion: 0.33
Nodes (4): documentMetadataSchema, DocumentMetadataValues, validValues, TYPES_DOCUMENT

## Knowledge Gaps
- **533 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+528 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 725 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `copyright-report-flow.tsx`, `admin-users.ts`, `useAcademicTree`, `web/package.json`, `document-card.tsx`, `lucide-react`, `pdf-viewer.tsx`, `enums.ts`, `admin-documents-content.tsx`, `admin-tree-content.tsx`, `skeleton.tsx`, `forgot-password-screen.tsx`, `register-screen.tsx`, `contribute-link.tsx`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `admin-page-guard.tsx`, `admin-academic-tree.ts`, `container.tsx`, `admin-users-content.tsx`, `admin-evolution-chart.tsx`, `use-new-document-flow.ts`, `api/auth.ts`, `(main)/documents/page.tsx`, `ue-documents-content.tsx`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `useSession`, `utils.ts`, `next`, `report-detail-content.tsx`, `cn`, `login-screen.tsx`, `src/index.ts`, `admin-audit-content.tsx`, `admin/documents/[id]/modifier/page.tsx`, `admin-user-detail-content.tsx`, `TypeDocument`, `app/layout.tsx`, `moderation-content.tsx`, `routes.ts`, `profile-document-grid.tsx`, `public-profile-content.tsx`, `document-detail-skeleton.tsx`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `copyright-report-flow.tsx`, `lib/reports.ts`, `admin-users.ts`, `document-card.tsx`, `lucide-react`, `react`, `pdf-viewer.tsx`, `admin-documents-content.tsx`, `admin-tree-content.tsx`, `skeleton.tsx`, `register-screen.tsx`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `admin-academic-tree.ts`, `container.tsx`, `admin-evolution-chart.tsx`, `profile-content.tsx`, `ue-documents-content.tsx`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `AdminSettingsContent`, `useSession`, `utils.ts`, `login-screen.tsx`, `src/index.ts`, `OnboardingFlow`, `admin-user-detail-content.tsx`, `routes.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `useAcademicTree`, `web/package.json`, `pdf-viewer.tsx`, `skeleton.tsx`, `forgot-password-screen.tsx`, `register-screen.tsx`, `contribute-link.tsx`, `admin-settings-content.tsx`, `filiere-detail-content.tsx`, `admin-page-guard.tsx`, `admin-academic-tree.ts`, `container.tsx`, `favorites-content.tsx`, `profile-content.tsx`, `(main)/documents/page.tsx`, `ue-documents-content.tsx`, `confirm-dialog.tsx`, `edit-profile-content.tsx`, `AdminSettingsContent`, `useSession`, `report-detail-content.tsx`, `lib/profile.ts`, `admin-audit-content.tsx`, `admin/documents/[id]/modifier/page.tsx`, `admin-user-detail-content.tsx`, `app/layout.tsx`, `moderation-content.tsx`, `routes.ts`, `profile-document-grid.tsx`, `public-profile-content.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _533 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `copyright-report-flow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11666666666666667 - nodes in this community are weakly interconnected._
- **Should `lib/reports.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08708708708708708 - nodes in this community are weakly interconnected._