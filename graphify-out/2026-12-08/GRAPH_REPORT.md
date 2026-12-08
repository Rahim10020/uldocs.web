# Graph Report - uldocs  (2026-12-08)

## Corpus Check
- 425 files · ~138,216 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2129 nodes · 6493 edges · 104 communities (91 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fe62eb03`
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
- document-options-sheet.tsx
- tasks
- handlers.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- admin-two-factor-setup.tsx
- next
- devDependencies
- routes/documents.ts
- admin-user-detail-content.tsx
- pdf-viewer.tsx
- uldocs
- problem-report-form.tsx
- Product Brief : UL Docs
- public-profile-content.tsx
- scripts
- admin-tree-content.tsx
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- copyright-report-flow.tsx
- web/AGENTS.md
- document-detail.ts
- lucide-react
- Backlog MVP — ce qu'il reste à faire
- register-screen.tsx
- useAdminSettings
- lib/reports.ts
- academic-navigation.ts
- mocks/admin.ts
- lib/document-upload.ts
- skeleton.tsx
- admin-academic-tree.ts
- container.tsx
- mocks/academic.ts
- login-screen.tsx
- useAcademicTree
- admin-audit-content.tsx
- use-new-document-flow.ts
- admin-settings-content.tsx
- useNewDocumentFlow
- enums.ts
- mocks/copyright.ts
- use-admin-documents-search.ts
- confirm-dialog.tsx
- edit-profile-content.tsx
- edit-document-content.tsx
- ue-documents-content.tsx
- api.ts
- mocks/users.ts
- profil/[id]/page.tsx
- api/reports.ts
- cn
- admin/profil/page.tsx
- admin/moderation/[id]/page.tsx
- user.ts
- search-filters.tsx
- use-session.ts
- api/documents.ts
- src/index.ts
- admin-page-guard.tsx
- profile-content.tsx
- ProfileDocumentGrid
- use-admin-settings.ts
- CopyrightReportFlow
- AuthSelect
- entity-dialog.tsx
- document-detail-page.tsx
- api/support.ts
- app/layout.tsx
- lib/profile.ts
- AdminSettingsContent
- AdminDocumentMenu
- @tanstack/react-query
- moderation-content.tsx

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
- `StatCard()` --calls--> `formatNumber()`  [EXTRACTED]
  apps/web/app/(admin)/admin/utilisateurs/[id]/components/admin-user-detail-content.tsx → apps/web/lib/format.ts
- `PageThumbnail()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/page-thumbnail-rail.tsx → apps/web/lib/utils.ts
- `PreviewFallback()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts
- `PdfPageSkeleton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/documents/[id]/components/pdf-viewer.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (104 total, 4 thin omitted)

### Community 0 - "useSession"
Cohesion: 0.09
Nodes (31): AdminAccountMenu(), AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, DocumentReportDialog(), FavoritesContent() (+23 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (48): assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe(), countUsersByFaculte() (+40 more)

### Community 2 - "report-detail-content.tsx"
Cohesion: 0.16
Nodes (19): ModerationReportCard(), ReportStatus(), STATUS_TONES, ModerationDecisionForm(), ReportDetailError(), ReportDetailView(), useModerationForm(), formatRelativeTime() (+11 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.11
Nodes (27): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+19 more)

### Community 4 - "admin-users-content.tsx"
Cohesion: 0.16
Nodes (17): ACTION_CONFIRM_LABELS, AdminUserActions(), AdminUsersContent(), getUpdatePayload(), PendingAction, UserAccountBadges(), AdminUsersFilters(), useAdminUsersSearch() (+9 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "mocks/reports.ts"
Cohesion: 0.13
Nodes (30): getMockDocument(), MOCK_DOCUMENTS, resetMockDocuments(), resetMockReactions(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at() (+22 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (27): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+19 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.16
Nodes (23): AdminDocumentsToolbar(), ViewButton(), ViewToggle(), DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux() (+15 more)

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
Nodes (18): SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), CardVariant, DocumentCardProps, GridContent(), RatingMeta(), SearchListContent() (+10 more)

### Community 15 - "document-options-sheet.tsx"
Cohesion: 0.19
Nodes (11): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentShareButton(), ShareVariant, DownloadButton(), FavoriteButton() (+3 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "handlers.ts"
Cohesion: 0.12
Nodes (40): request(), ApiError, getUeContext(), getMockAdminUser(), listMockAudit(), updateMockAdminUser(), createMockDocument(), deleteMockDocument() (+32 more)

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
Cohesion: 0.09
Nodes (23): AdminTwoFactorSetup(), OtpCodeInput(), SetupStep, TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus(), cancelAdminTwoFactorSetup(), createAdminTwoFactorSetup() (+15 more)

### Community 24 - "next"
Cohesion: 0.13
Nodes (8): CharterContent(), metadata, metadata, metadata, AUTH_PATHS, getSafeNextPath(), nextConfig, next

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, resetReactions(), setReaction(), VOTES_DOCUMENT

### Community 27 - "admin-user-detail-content.tsx"
Cohesion: 0.16
Nodes (11): AdminUserActionDialog(), AdminUserDetailContent(), HISTORY_LABELS, StatCard(), UpdateAdminUserVariables, useAdminUserUpdate(), useAdminUser(), getAdminUser() (+3 more)

### Community 28 - "pdf-viewer.tsx"
Cohesion: 0.09
Nodes (19): PageThumbnail(), PageThumbnailRail(), PageThumbnailRailSkeleton(), THUMBNAIL_SKELETON_KEYS, PageStepper(), commit(), PdfToolbar(), PAGE_WIDTH_CLASS (+11 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "problem-report-form.tsx"
Cohesion: 0.14
Nodes (19): ProblemReportForm(), ProblemReportFormProps, formControlClass, getMockProblemReports(), problemReports, resetMockProblemReports(), PROBLEM_DETAILS_MAX_LENGTH, PROBLEM_DETAILS_MIN_LENGTH (+11 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "public-profile-content.tsx"
Cohesion: 0.21
Nodes (9): DocumentsQuery, ProfileStats(), ProfileStatsProps, PublicProfileView(), PublicProfileDocuments(), DownloadsMeta(), usePublicProfileSummary(), formatCount() (+1 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "admin-tree-content.tsx"
Cohesion: 0.13
Nodes (22): AdminTreeContent(), SKELETON_KEYS, useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre() (+14 more)

### Community 35 - "copy-pdf-worker.mjs"
Cohesion: 0.33
Nodes (5): appRoot, reactPdfPackage, require, workerSource, workerTarget

### Community 36 - "Données Académiques de l'Université de Lomé (UL)"
Cohesion: 0.33
Nodes (5): 1. Structure de la Base, 2. Données détaillées (Filières & UE), Données Académiques de l'Université de Lomé (UL), Liste des entités (15), 🎯 Objectif

### Community 37 - "__tests__/documents.test.ts"
Cohesion: 0.32
Nodes (4): app, nodeEnv, port, supertest

### Community 38 - "Dépendances autorisées du projet"
Cohesion: 0.33
Nodes (5): Backend (`apps/api`), Dépendances autorisées du projet, Frontend (`apps/web`), Outils de qualité de code, Règle stricte

### Community 39 - "dependencies"
Cohesion: 0.50
Nodes (4): dependencies, cors, express, shared

### Community 40 - "copyright-report-flow.tsx"
Cohesion: 0.13
Nodes (19): CopyrightReportFlowProps, buildCopyrightReportFormData(), COPYRIGHT_EMAIL_MAX_LENGTH, COPYRIGHT_MESSAGE_MAX_LENGTH, COPYRIGHT_MESSAGE_MIN_LENGTH, COPYRIGHT_NAME_MAX_LENGTH, COPYRIGHT_NAME_MIN_LENGTH, COPYRIGHT_PROOF_ACCEPT (+11 more)

### Community 42 - "document-detail.ts"
Cohesion: 0.12
Nodes (24): DocumentPreview(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS, DocumentReaction(), vote(), ReactionVariant, VOTES, DocumentTop() (+16 more)

### Community 43 - "lucide-react"
Cohesion: 0.08
Nodes (36): AdminHeaderSearch(), AdminNotifications(), RegisterForm(), COMMITMENTS, SANCTIONS, SUGGESTIONS, NewDocumentFlow(), SKELETON_KEYS (+28 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 48 - "register-screen.tsx"
Cohesion: 0.11
Nodes (29): AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps, AuthLink(), AuthMobileTopBar(), Step, STEP_CONTENT (+21 more)

### Community 49 - "useAdminSettings"
Cohesion: 0.33
Nodes (4): Footer(), Header(), PlatformAvailability(), useAdminSettings()

### Community 50 - "lib/reports.ts"
Cohesion: 0.14
Nodes (20): ModerationFilters(), ModerationFiltersProps, ReportDecisionSummary(), getModerationReasonFieldCopy(), MODERATION_DECISION_LABELS, MODERATION_REASON_MIN_LENGTH, ModerationDecisionFormOutput, ModerationDecisionFormValues (+12 more)

### Community 51 - "academic-navigation.ts"
Cohesion: 0.14
Nodes (21): SearchFilters(), FiliereDetailContent(), FiliereFilters(), useFiliereFilters(), formatNiveau(), formatSemestre(), AcademicFiliere, AcademicNiveau (+13 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.10
Nodes (29): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+21 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.13
Nodes (25): ContributeSection(), UploadStep(), handleFilesAdd(), academicYearOptions(), ACCEPT_BY_FORMAT, addFilesToSelection(), currentAcademicYear(), DocumentFormDataInput (+17 more)

### Community 60 - "skeleton.tsx"
Cohesion: 0.15
Nodes (8): metadata, SKELETON_KEYS, AdminDashboardSkeleton(), AdminSearchContent(), AdminSearchSkeleton(), metadata, AdminUsersSkeleton(), Skeleton()

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (31): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+23 more)

### Community 62 - "container.tsx"
Cohesion: 0.08
Nodes (26): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, FAQ_ITEMS, FaqSection(), Hero() (+18 more)

### Community 63 - "mocks/academic.ts"
Cohesion: 0.10
Nodes (21): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+13 more)

### Community 64 - "login-screen.tsx"
Cohesion: 0.11
Nodes (7): AuthModal(), ForgotPasswordScreen(), LoginForm(), LoginScreen(), RegisterScreen(), useAppShellInert(), useNextPath()

### Community 65 - "useAcademicTree"
Cohesion: 0.09
Nodes (20): OnboardingFlow(), handleContinue(), handleFinish(), CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata (+12 more)

### Community 66 - "admin-audit-content.tsx"
Cohesion: 0.06
Nodes (50): AdminDashboard(), AdminEvolutionChart(), AdminRecentActivity(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, AdminAuditContent() (+42 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.17
Nodes (15): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), documentMetadataSchema, DocumentMetadataValues (+7 more)

### Community 68 - "admin-settings-content.tsx"
Cohesion: 0.10
Nodes (15): ConfigurationSection(), Section, SECTIONS, SecuritySection(), INITIAL_NOTIFICATIONS, ProfileSettings(), ProfileTabs(), TabLink() (+7 more)

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.13
Nodes (10): createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed(), handleStartOver() (+2 more)

### Community 70 - "enums.ts"
Cohesion: 0.16
Nodes (14): ADMIN_USERS_PAGE_SIZE, Document, Enseignant, ModerationAction, Tag, ActionModeration, ACTIONS_AUDIT, AuditTargetType (+6 more)

### Community 71 - "mocks/copyright.ts"
Cohesion: 0.29
Nodes (8): validateCopyrightProof(), copyrightReports, getMockCopyrightReports(), MockCopyrightReport, resetMockCopyrightReports(), submitMockCopyrightReport(), validReport, CopyrightReportPayload

### Community 72 - "use-admin-documents-search.ts"
Cohesion: 0.25
Nodes (8): AdminDocumentsContent(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams(), countActiveAdminDocumentFilters(), hasActiveAdminDocumentFilters(), BASE_FILTERS

### Community 73 - "confirm-dialog.tsx"
Cohesion: 0.10
Nodes (18): ConfirmCancelDialog(), ConfirmDialog(), ConfirmDialogProps, TONE_STYLES, ActionMenu(), ActionMenuProps, DesktopItem(), ItemIcon() (+10 more)

### Community 74 - "edit-profile-content.tsx"
Cohesion: 0.13
Nodes (15): EditProfileContent(), EditProfileForm(), EditProfilePanel(), metadata, useUpdateProfile(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection (+7 more)

### Community 75 - "edit-document-content.tsx"
Cohesion: 0.13
Nodes (16): DocumentEditContext, EditDocumentContent(), EditDocumentForm(), EditDocumentSkeleton(), EditDocumentPageProps, UpdateDocumentVariables, useUpdateDocument(), getAcademicCascadeOptions() (+8 more)

### Community 76 - "ue-documents-content.tsx"
Cohesion: 0.13
Nodes (17): UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, DocumentResults(), DocumentResultsSkeleton(), FACULTE_DESCRIPTIONS (+9 more)

### Community 77 - "api.ts"
Cohesion: 0.11
Nodes (40): bulkDeleteAdminFacultes(), createAdminFaculte(), createAdminFiliere(), createAdminNiveau(), createAdminSemestre(), createAdminUe(), deleteAdminFaculte(), deleteAdminFiliere() (+32 more)

### Community 78 - "mocks/users.ts"
Cohesion: 0.11
Nodes (18): analyses, anglais, clearStoredSessionUserId(), droitPrive, economie, genieLogiciel, getMockSessionUser(), getSessionStorage() (+10 more)

### Community 79 - "profil/[id]/page.tsx"
Cohesion: 0.33
Nodes (4): PublicProfileContent(), PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 80 - "api/reports.ts"
Cohesion: 0.23
Nodes (10): ReportDetail(), ModerationDecisionInput, useModerationDecision(), useReport(), applyModerationAction(), getReport(), rejectReport(), ModerationActionPayload (+2 more)

### Community 81 - "cn"
Cohesion: 0.09
Nodes (30): AdminFloatingControls(), AdminDocumentsSkeleton(), SKELETON_KEYS, COPYRIGHT_MOTIF, ClassificationStep(), DetailsStep(), NewDocumentForm(), SuccessStep() (+22 more)

### Community 82 - "admin/profil/page.tsx"
Cohesion: 0.21
Nodes (8): metadata, ProfileContent(), PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton(), ProfileTabContent(), metadata, ProfilePageProps, parseProfileTab()

### Community 83 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.19
Nodes (6): AdminModerationReportPageProps, metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 84 - "user.ts"
Cohesion: 0.31
Nodes (10): AdminSearchResults(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS, STATUT_UTILISATEUR_OPTIONS, STATUT_UTILISATEUR_TEXT_TONES, CATEGORIES_CONTRIBUTION (+2 more)

### Community 85 - "search-filters.tsx"
Cohesion: 0.11
Nodes (25): AdminTreeToolbar(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), MobileFilterRow(), SearchFiltersProps, SheetOptions (+17 more)

### Community 86 - "use-session.ts"
Cohesion: 0.19
Nodes (11): useForgotPassword(), useLogin(), useRegister(), forgotPassword(), getMe(), getSession(), login(), register() (+3 more)

### Community 87 - "api/documents.ts"
Cohesion: 0.13
Nodes (22): useAdminDocumentBulkDelete(), DownloadVariables, saveFile(), useDownloadDocument(), DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites() (+14 more)

### Community 88 - "src/index.ts"
Cohesion: 0.17
Nodes (17): useAdminDocuments(), useAdminUsers(), usePublicUserProfile(), usePublicUserDocuments(), getAcademicTree(), getAdminStats(), listAdminDocuments(), listAdminUsers() (+9 more)

### Community 89 - "admin-page-guard.tsx"
Cohesion: 0.10
Nodes (10): AdminDocumentEditPageProps, metadata, metadata, metadata, AdminUserPageProps, metadata, metadata, AdminAccess() (+2 more)

### Community 90 - "profile-content.tsx"
Cohesion: 0.23
Nodes (10): BADGE_ICONS, ProfileBadges(), ProfileDetails(), ProfileHeader(), useProfileSummary(), PROFILE_BADGES, PROFILE_MOCK, ProfileBadge (+2 more)

### Community 92 - "use-admin-settings.ts"
Cohesion: 0.23
Nodes (10): ADMIN_SETTINGS_QUERY_KEY, useUpdateAdminSettings(), getAdminSettings(), updateAdminSettings(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), AdminSettings (+2 more)

### Community 93 - "CopyrightReportFlow"
Cohesion: 0.22
Nodes (5): CopyrightReportPageContent(), CopyrightReportFlow(), handleProofChange(), CopyrightReportStep, fileSizeInKiloOctets()

### Community 94 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 95 - "entity-dialog.tsx"
Cohesion: 0.10
Nodes (25): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS (+17 more)

### Community 96 - "document-detail-page.tsx"
Cohesion: 0.11
Nodes (17): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentMobileBar(), DocumentOptionsSheet(), DocumentPageProps, DocumentCardAction(), DocumentOwnerMenu() (+9 more)

### Community 97 - "api/support.ts"
Cohesion: 0.48
Nodes (4): useSubmitCopyrightReport(), useSubmitProblemReport(), submitCopyrightReport(), submitProblemReport()

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "lib/profile.ts"
Cohesion: 0.48
Nodes (5): buildPublicProfileBadges(), filterProfileDocuments(), formatProfileAcademic(), normalizeProfileSearch(), PROFILE_TABS

### Community 103 - "@tanstack/react-query"
Cohesion: 0.38
Nodes (8): useFavoriteDocuments(), useMyDocuments(), listAllPages(), useAllProfileDocuments(), useProfileDocuments(), listFavoriteDocuments(), listMyDocuments(), @tanstack/react-query

### Community 105 - "moderation-content.tsx"
Cohesion: 0.16
Nodes (11): metadata, ModerationContent(), ModerationDashboard(), ModerationCardsSkeleton(), ModerationPageSkeleton(), metadata, useOpenReportsCount(), FILTER_KEYS (+3 more)

## Knowledge Gaps
- **534 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+529 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 728 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `cn` to `useSession`, `admin-users-content.tsx`, `use-documents-search.ts`, `web/package.json`, `document-card.tsx`, `document-options-sheet.tsx`, `admin-two-factor-setup.tsx`, `next`, `admin-user-detail-content.tsx`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `public-profile-content.tsx`, `admin-tree-content.tsx`, `copyright-report-flow.tsx`, `lucide-react`, `register-screen.tsx`, `useAdminSettings`, `academic-navigation.ts`, `skeleton.tsx`, `admin-academic-tree.ts`, `container.tsx`, `login-screen.tsx`, `useAcademicTree`, `admin-audit-content.tsx`, `use-new-document-flow.ts`, `admin-settings-content.tsx`, `enums.ts`, `use-admin-documents-search.ts`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `ue-documents-content.tsx`, `profil/[id]/page.tsx`, `admin/profil/page.tsx`, `admin/moderation/[id]/page.tsx`, `search-filters.tsx`, `api/documents.ts`, `admin-page-guard.tsx`, `CopyrightReportFlow`, `entity-dialog.tsx`, `document-detail-page.tsx`, `app/layout.tsx`, `@tanstack/react-query`, `moderation-content.tsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `useSession`, `report-detail-content.tsx`, `admin-users-content.tsx`, `use-documents-search.ts`, `document-card.tsx`, `document-options-sheet.tsx`, `admin-user-detail-content.tsx`, `pdf-viewer.tsx`, `problem-report-form.tsx`, `admin-tree-content.tsx`, `copyright-report-flow.tsx`, `document-detail.ts`, `lucide-react`, `register-screen.tsx`, `lib/document-upload.ts`, `skeleton.tsx`, `admin-academic-tree.ts`, `container.tsx`, `login-screen.tsx`, `useAcademicTree`, `admin-audit-content.tsx`, `admin-settings-content.tsx`, `confirm-dialog.tsx`, `edit-document-content.tsx`, `search-filters.tsx`, `CopyrightReportFlow`, `AuthSelect`, `AdminSettingsContent`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Why does `ApiError` connect `handlers.ts` to `document-detail-page.tsx`, `public-profile-content.tsx`, `report-detail-content.tsx`, `use-new-document-flow.ts`, `admin-users-content.tsx`, `admin-settings-content.tsx`, `mocks/admin-academic.ts`, `mocks/copyright.ts`, `mocks/reports.ts`, `edit-document-content.tsx`, `mocks/users.ts`, `register-screen.tsx`, `use-session.ts`, `admin-two-factor-setup.tsx`, `mocks/admin.ts`, `admin-user-detail-content.tsx`, `use-admin-settings.ts`, `problem-report-form.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _534 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useSession` be split into smaller, more focused modules?**
  _Cohesion score 0.08701298701298701 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10967741935483871 - nodes in this community are weakly interconnected._
- **Should `biome.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._