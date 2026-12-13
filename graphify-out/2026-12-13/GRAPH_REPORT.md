# Graph Report - uldocs  (2026-12-12)

## Corpus Check
- 461 files · ~147,033 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2282 nodes · 7080 edges · 111 communities (101 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `14f0b4f3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- use-admin-copyright-reports.ts
- mocks/admin-academic.ts
- handlers.ts
- mocks/documents.ts
- admin-two-factor-setup.tsx
- biome.json
- ApiError
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- document-card.tsx
- admin-evolution-chart.tsx
- tasks
- mocks/users.ts
- compilerOptions
- **Methode de remplissage de la matrice**
- api/package.json
- app.ts
- compilerOptions
- profile-preferences.tsx
- api/auth.ts
- devDependencies
- routes/documents.ts
- useSession
- cn
- uldocs
- mocks/academic.ts
- Product Brief : UL Docs
- lib/copyright.ts
- scripts
- apiFetch
- copy-pdf-worker.mjs
- Données Académiques de l'Université de Lomé (UL)
- __tests__/documents.test.ts
- Dépendances autorisées du projet
- dependencies
- problem-report-form.tsx
- web/AGENTS.md
- format.ts
- filiere-detail-content.tsx
- Backlog MVP — ce qu'il reste à faire
- isSentryEnabled
- react
- admin-users.ts
- formatDate
- user.ts
- mocks/admin.ts
- lib/document-upload.ts
- admin-users-content.tsx
- admin-academic-tree.ts
- documents-content.tsx
- @tanstack/react-query
- src/index.ts
- entity-dialog.tsx
- api.ts
- use-new-document-flow.ts
- auth-modal.tsx
- useNewDocumentFlow
- categories-content.tsx
- enums.ts
- ue-documents-content.tsx
- confirm-dialog.tsx
- academic-selection.ts
- document-edit-schema.ts
- upload-step.tsx
- routes.ts
- dependencies
- moderation-content.tsx
- api/reports.ts
- lucide-react
- errors.ts
- lib/reports.ts
- analytics.ts
- search-filters.tsx
- admin-document-menu.tsx
- recherche/components/admin-search-results.tsx
- admin-audit-content.tsx
- new-document-form.tsx
- useAcademicTree
- admin-user-detail-content.tsx
- use-admin-settings.ts
- document-detail-page.tsx
- admin/moderation/[id]/page.tsx
- devDependencies
- admin-documents-content.tsx
- report-detail-content.tsx
- app/layout.tsx
- scripts
- OnboardingFlow
- AuthSelect
- ue-type-chips.tsx
- profile-document-grid.tsx
- use-favorite-document.ts
- queryKeys
- profil/[id]/page.tsx
- endpoints.ts
- use-download-document.ts
- moderation.ts
- server.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 173 edges
2. `react` - 132 edges
3. `lucide-react` - 102 edges
4. `mockRequest()` - 91 edges
5. `routes` - 80 edges
6. `apiFetch()` - 69 edges
7. `ApiError` - 67 edges
8. `next` - 58 edges
9. `useSession()` - 52 edges
10. `Button()` - 49 edges

## Surprising Connections (you probably didn't know these)
- `updatePreferences()` --calls--> `mockRequest()`  [EXTRACTED]
  apps/web/__tests__/lib/mocks/preferences.test.ts → apps/web/lib/mocks/handlers.ts
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `StatusFilterButton()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(admin)/admin/retraits-auteur/components/admin-copyright-reports-content.tsx → apps/web/lib/utils.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (111 total, 2 thin omitted)

### Community 0 - "use-admin-copyright-reports.ts"
Cohesion: 0.30
Nodes (9): AdminCopyrightReportDetail(), useAdminCopyrightReport(), useAdminCopyrightReports(), useDecideAdminCopyrightReport(), decideAdminCopyrightReport(), getAdminCopyrightReport(), listAdminCopyrightReports(), CopyrightReportSearchParams (+1 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (49): refreshMockAcademic(), assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe() (+41 more)

### Community 2 - "handlers.ts"
Cohesion: 0.14
Nodes (33): getUeContext(), listMockAudit(), updateMockAdminUser(), createMockDocument(), deleteMockDocument(), listMockFavoriteDocuments(), listMockPublicDocumentsByUploader(), recordMockDownload() (+25 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.09
Nodes (33): getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), CreateMockDocumentInput, defaultTitle(), DocumentSpec, FAVORITE_IDS (+25 more)

### Community 4 - "admin-two-factor-setup.tsx"
Cohesion: 0.09
Nodes (23): AdminTwoFactorSetup(), OtpCodeInput(), SetupStep, TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus(), cancelAdminTwoFactorSetup(), createAdminTwoFactorSetup() (+15 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "ApiError"
Cohesion: 0.10
Nodes (42): request(), ApiError, validateCopyrightProof(), copyrightReports, decideMockCopyrightReport(), getInternalDocumentId(), getMockCopyrightReport(), getMockCopyrightReports() (+34 more)

### Community 7 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "4. DTO publiques"
Cohesion: 0.07
Nodes (29): 1. Conventions, 2. Mapping SQL → API, 3. Enums (valeurs figées), 4.1 `DocumentListItem`, 4.2 `DocumentDetail`, 4.3 `DocumentSearchParams`, 4.4 Arbre académique, 4.5 Modération (+21 more)

### Community 9 - "use-documents-search.ts"
Cohesion: 0.22
Nodes (19): DocumentsSearchState, FILTER_KEYS, niveauxOf(), parseDocumentsSearchState(), sortNiveaux(), sortSemestres(), useDocumentsSearch(), useUeDocuments() (+11 more)

### Community 10 - "web/package.json"
Cohesion: 0.12
Nodes (15): shared, @types/node, typescript, vitest, name, packageManager, private, version (+7 more)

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
Cohesion: 0.15
Nodes (14): AdminUserRecentDocuments(), CardVariant, DocumentCardProps, GridContent(), RatingMeta(), DocumentStatusBadge(), STATUS_STYLES, FormatBadge() (+6 more)

### Community 15 - "admin-evolution-chart.tsx"
Cohesion: 0.20
Nodes (18): AdminEvolutionChart(), ADMIN_CHART_METRIC_LABELS, ADMIN_CHART_METRICS, ADMIN_CHART_PADDING, ADMIN_CHART_PERIOD_LABELS, AdminChartGeometry, AdminChartMetric, AdminChartPoint (+10 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "mocks/users.ts"
Cohesion: 0.07
Nodes (36): AVATAR_ACCEPT, AVATAR_ACCEPTED_TYPES, AVATAR_MAX_SIZE_BYTES, AVATAR_MAX_SIZE_MB, AVATAR_TYPE_OPTIONS, validateAvatarFile(), resetMockUserPreferences(), analyses (+28 more)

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
Cohesion: 0.27
Nodes (9): ProfilePreferences(), Toggle(), ToggleProps, useUpdateUserPreferences(), useUserPreferences(), getMyPreferences(), updateMyPreferences(), UpdateUserPreferencesPayload (+1 more)

### Community 24 - "api/auth.ts"
Cohesion: 0.13
Nodes (18): AvatarUpload(), handleFileChange(), EditProfileForm(), useForgotPassword(), useLogin(), useRegister(), useUpdateProfile(), useUploadAvatar() (+10 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "useSession"
Cohesion: 0.10
Nodes (31): AdminAccountMenu(), AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, UeDocumentsEmpty(), ContributeButtonLink() (+23 more)

### Community 28 - "cn"
Cohesion: 0.06
Nodes (53): DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentPreview(), PreviewFallback(), PdfViewer, VIEWER_THUMBNAIL_SKELETON_KEYS (+45 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "mocks/academic.ts"
Cohesion: 0.08
Nodes (27): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), mockAcademic, MockFiliere, MockNiveau (+19 more)

### Community 31 - "Product Brief : UL Docs"
Cohesion: 0.29
Nodes (6): 🚫 Ce que nous ne sommes PAS (Non-objectifs), 🎯 La Vision, 🔄 Le Parcours Utilisateur (Le Flow Idéal), 💡 Les Principes Directeurs (UX & Produit), 👥 Les Utilisateurs Cibles, Product Brief : UL Docs

### Community 32 - "lib/copyright.ts"
Cohesion: 0.11
Nodes (18): COPYRIGHT_EMAIL_MAX_LENGTH, COPYRIGHT_MESSAGE_MAX_LENGTH, COPYRIGHT_MESSAGE_MIN_LENGTH, COPYRIGHT_NAME_MAX_LENGTH, COPYRIGHT_NAME_MIN_LENGTH, COPYRIGHT_PROOF_ACCEPT, COPYRIGHT_PROOF_MAX_BYTES, COPYRIGHT_PROOF_MAX_LABEL (+10 more)

### Community 33 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:watch

### Community 34 - "apiFetch"
Cohesion: 0.09
Nodes (51): AdminTreeContent(), SKELETON_KEYS, useAcademicMutation(), useBulkDeleteAdminFacultes(), useCreateAdminFaculte(), useCreateAdminFiliere(), useCreateAdminNiveau(), useCreateAdminSemestre() (+43 more)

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

### Community 40 - "problem-report-form.tsx"
Cohesion: 0.13
Nodes (20): ProblemReportForm(), ProblemReportFormProps, useSubmitProblemReport(), submitProblemReport(), getMockProblemReports(), problemReports, resetMockProblemReports(), submitMockProblemReport() (+12 more)

### Community 42 - "format.ts"
Cohesion: 0.19
Nodes (12): AdminDashboard(), AdminDashboardSkeleton(), AdminStatCard(), DETAIL_TONES, ICON_TONES, StatTone, metadata, AdminUserDetailStatistics() (+4 more)

### Community 43 - "filiere-detail-content.tsx"
Cohesion: 0.06
Nodes (44): CategoryDetailContent(), CategoryDetailSkeleton(), SKELETON_KEYS, CategoryPageProps, metadata, FiliereDetailContent(), FiliereDetailSkeleton(), SKELETON_KEYS (+36 more)

### Community 44 - "Backlog MVP — ce qu'il reste à faire"
Cohesion: 0.06
Nodes (35): Administration, Authentification, Authentification et compte, Backlog MVP — ce qu'il reste à faire, Communauté, Communauté, Contenu et UX, Contenu éditorial (+27 more)

### Community 45 - "isSentryEnabled"
Cohesion: 0.37
Nodes (7): ErrorPage(), onRequestError(), register(), isSentryEnabled(), sanitizeSentryEvent(), sentryOptions, @sentry/nextjs

### Community 48 - "react"
Cohesion: 0.06
Nodes (45): ConfigurationSection(), Section, SECTIONS, SecuritySection(), AuthDialog(), getFocusableElements(), handleKeyDown(), AuthDialogProps (+37 more)

### Community 49 - "admin-users.ts"
Cohesion: 0.22
Nodes (12): ACTION_CONFIRM_LABELS, AdminUserActions(), ADMIN_USER_ACTION_LABELS, ADMIN_USER_REASON_MAX_LENGTH, ADMIN_USER_REASON_MIN_LENGTH, ADMIN_USERS_PAGE_SIZE, adminUserReasonSchema, AdminUserReasonValues (+4 more)

### Community 50 - "formatDate"
Cohesion: 0.18
Nodes (10): ReportDetailView(), ProfileStats(), ProfileStatsProps, DownloadsMeta(), SearchListContent(), UploadedDocumentCard(), formatCount(), formatDate() (+2 more)

### Community 51 - "user.ts"
Cohesion: 0.18
Nodes (15): AdminUserDetailIdentity(), AdminUserPrivateInformation(), CATEGORIE_CONTRIBUTION_OPTIONS, getFullRoleLabel(), getInitial(), isLangue(), LANGUE_LABELS, LANGUE_OPTIONS (+7 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.09
Nodes (31): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+23 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.15
Nodes (20): handleFilesAdd(), academicYearOptions(), ACCEPT_BY_FORMAT, addFilesToSelection(), currentAcademicYear(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult (+12 more)

### Community 60 - "admin-users-content.tsx"
Cohesion: 0.15
Nodes (12): AdminUsersContent(), PendingAction, UserAccountBadges(), AdminUsersFilters(), AdminUsersSkeleton(), confirmAction(), metadata, useAdminUsersSearch() (+4 more)

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.15
Nodes (31): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+23 more)

### Community 62 - "documents-content.tsx"
Cohesion: 0.10
Nodes (19): FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), DocumentsContent(), EmptyResults(), SUGGESTIONS, metadata (+11 more)

### Community 63 - "@tanstack/react-query"
Cohesion: 0.13
Nodes (20): ReactionVariables, useDocumentReaction(), useReportDocument(), SEARCH_SUGGESTION_LIMIT, SEARCH_SUGGESTION_MIN_LENGTH, useSearchSuggestions(), useSimilarDocuments(), UpdateDocumentVariables (+12 more)

### Community 64 - "src/index.ts"
Cohesion: 0.15
Nodes (21): AdminUserDetailContent(), useAdminAudit(), UpdateAdminUserVariables, useAdminUserUpdate(), useAdminUser(), usePublicUserDocuments(), getAdminStats(), getAdminUser() (+13 more)

### Community 65 - "entity-dialog.tsx"
Cohesion: 0.10
Nodes (25): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_ADD_LABELS, NODE_KIND_EDIT_LABELS (+17 more)

### Community 66 - "api.ts"
Cohesion: 0.12
Nodes (15): AdminAcademicCounts, AdminFaculteTree, AdminFiliereNode, AdminNiveauNode, AdminSemestreNode, AdminUeNode, ApiResponse, CopyrightReportDetail (+7 more)

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.27
Nodes (11): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+3 more)

### Community 68 - "auth-modal.tsx"
Cohesion: 0.18
Nodes (3): AuthModal(), RegisterScreen(), useAppShellInert()

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.12
Nodes (12): EditProfilePanel(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed() (+4 more)

### Community 70 - "categories-content.tsx"
Cohesion: 0.19
Nodes (9): CategoriesContent(), CATEGORY_TYPE_LABELS, CATEGORY_TYPE_OPTIONS, SKELETON_KEYS, metadata, CategoryCard(), CategoryCardSkeleton(), ICONS (+1 more)

### Community 71 - "enums.ts"
Cohesion: 0.20
Nodes (9): ActionDemandeRetrait, ACTIONS_DEMANDE_RETRAIT, Langue, MotifSignalement, StatutDemandeRetrait, STATUTS_DEMANDE_RETRAIT, STATUTS_DOCUMENT, SujetProblemeSupport (+1 more)

### Community 72 - "ue-documents-content.tsx"
Cohesion: 0.18
Nodes (9): UeDocumentsContent(), UeDocumentsSkeleton(), UeFilters(), MatierePageProps, metadata, getPageItems(), PageItem, SearchPagination() (+1 more)

### Community 73 - "confirm-dialog.tsx"
Cohesion: 0.08
Nodes (21): ConfirmDialog(), ConfirmDialogProps, TONE_STYLES, DocumentOwnerMenu(), DocumentOwnerMenuProps, ActionMenu(), ActionMenuItem, ActionMenuProps (+13 more)

### Community 74 - "academic-selection.ts"
Cohesion: 0.25
Nodes (8): EditDocumentForm(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions(), ProfileAcademicInfo, resolveAcademicSelectionByUe(), FaculteTree

### Community 75 - "document-edit-schema.ts"
Cohesion: 0.16
Nodes (10): DOCUMENT_DESCRIPTION_MAX_LENGTH, DOCUMENT_TITLE_MAX_LENGTH, documentEditSchema, DocumentEditValues, toDocumentUpdatePayload(), documentMetadataSchema, DocumentMetadataValues, validValues (+2 more)

### Community 76 - "upload-step.tsx"
Cohesion: 0.22
Nodes (11): ContributeSection(), UploadStep(), CopyrightReportFlow(), handleProofChange(), buildCopyrightReportFormData(), fileSizeInKiloOctets(), MAX_UPLOAD_FILES, uploadAccept() (+3 more)

### Community 77 - "routes.ts"
Cohesion: 0.05
Nodes (42): metadata, StatusFilterButton(), AdminHeaderSearch(), FavoritesContent(), FavoritesList(), SKELETON_KEYS, metadata, ProfileBadges() (+34 more)

### Community 78 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, clsx, @hookform/resolvers, lucide-react, next, posthog-js, react, react-dom (+7 more)

### Community 79 - "moderation-content.tsx"
Cohesion: 0.06
Nodes (19): metadata, SKELETON_KEYS, AdminDocumentEditPageProps, metadata, metadata, AdminSearchSkeleton(), metadata, AdminCopyrightReportsContent() (+11 more)

### Community 80 - "api/reports.ts"
Cohesion: 0.19
Nodes (13): AdminNotifications(), ModerationDashboard(), usePendingAdminCopyrightReports(), ModerationDecisionInput, useModerationDecision(), useOpenReportsCount(), useReports(), applyModerationAction() (+5 more)

### Community 81 - "lucide-react"
Cohesion: 0.07
Nodes (33): AdminFloatingControls(), RegisterSuccess(), CharterContent(), COMMITMENTS, SANCTIONS, metadata, COPYRIGHT_MOTIF, DocumentReportDialog() (+25 more)

### Community 82 - "errors.ts"
Cohesion: 0.17
Nodes (16): DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), DEFAULT_USER_PREFERENCES, getMockUserPreferences(), isLangue(), memoryStore, normalizePreferences() (+8 more)

### Community 83 - "lib/reports.ts"
Cohesion: 0.15
Nodes (18): ModerationFilters(), ModerationFiltersProps, MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema, MOTIF_SIGNALEMENT_LABELS (+10 more)

### Community 84 - "analytics.ts"
Cohesion: 0.23
Nodes (10): trackSearch(), saveFile(), useDownloadDocument(), AnalyticsEvent, getPosthog(), isAnalyticsEnabled(), sanitizeAnalyticsEvent(), trackAnalyticsEvent() (+2 more)

### Community 85 - "search-filters.tsx"
Cohesion: 0.13
Nodes (22): AdminTreeToolbar(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), SearchFilters(), SearchFiltersProps, SheetOptions (+14 more)

### Community 86 - "admin-document-menu.tsx"
Cohesion: 0.33
Nodes (4): AdminDocumentMenu(), useAdminDocumentBulkDelete(), useDeleteDocument(), deleteDocument()

### Community 87 - "recherche/components/admin-search-results.tsx"
Cohesion: 0.43
Nodes (5): AdminSearchContent(), AdminSearchResults(), useAdminDocuments(), useAdminUsers(), STATUT_UTILISATEUR_TEXT_TONES

### Community 88 - "admin-audit-content.tsx"
Cohesion: 0.11
Nodes (23): AdminRecentActivity(), AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, metadata, AdminUserModerationHistory() (+15 more)

### Community 89 - "new-document-form.tsx"
Cohesion: 0.19
Nodes (7): ClassificationStep(), ConfirmCancelDialog(), DetailsStep(), NewDocumentFlow(), NewDocumentForm(), SuccessStep(), metadata

### Community 90 - "useAcademicTree"
Cohesion: 0.16
Nodes (16): EditDocumentPanel(), BADGE_ICONS, ProfileDetails(), PublicProfileView(), useAcademicTree(), useProfileSummary(), usePublicProfileSummary(), usePublicUserProfile() (+8 more)

### Community 91 - "admin-user-detail-content.tsx"
Cohesion: 0.18
Nodes (11): AdminUserActionDialog(), actionColor(), AdminUserActionIconButton(), AdminUserActionTextButton(), AdminUserPublicProfileIconLink(), AdminUserDesktopActionBar(), AdminUserDetailSkeleton(), AdminUserMobileActionRail() (+3 more)

### Community 92 - "use-admin-settings.ts"
Cohesion: 0.17
Nodes (9): AdminSettingsContent(), metadata, PlatformAvailability(), ADMIN_SETTINGS_QUERY_KEY, useAdminSettings(), useUpdateAdminSettings(), getAdminSettings(), updateAdminSettings() (+1 more)

### Community 93 - "document-detail-page.tsx"
Cohesion: 0.13
Nodes (15): DocumentDetailPage(), DocumentDetailSkeleton(), SIMILAR_SKELETON_KEYS, DocumentMobileBar(), DocumentOptionsSheet(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments() (+7 more)

### Community 94 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.14
Nodes (8): AdminModerationReportPageProps, metadata, AdminCopyrightReportRoute(), metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 95 - "devDependencies"
Cohesion: 0.25
Nodes (8): devDependencies, tailwindcss, @tailwindcss/turbopack, @types/node, @types/react, @types/react-dom, typescript, vitest

### Community 96 - "admin-documents-content.tsx"
Cohesion: 0.15
Nodes (13): AdminDocumentsContent(), AdminDocumentsSkeleton(), SKELETON_KEYS, AdminDocumentsToolbar(), metadata, SelectionCheckbox(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE (+5 more)

### Community 97 - "report-detail-content.tsx"
Cohesion: 0.33
Nodes (9): ModerationDecisionForm(), ReportDecisionSummary(), ReportDetail(), ReportDetailError(), useModerationForm(), useReport(), ModerationContext, moderationDashboardHref() (+1 more)

### Community 98 - "app/layout.tsx"
Cohesion: 0.40
Nodes (3): metadata, satoshi, Providers()

### Community 99 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, build, dev, prebuild, predev, start, test, test:watch

### Community 100 - "OnboardingFlow"
Cohesion: 0.40
Nodes (3): OnboardingFlow(), handleContinue(), handleFinish()

### Community 101 - "AuthSelect"
Cohesion: 0.39
Nodes (7): AuthSelect(), handleKeyDown(), openList(), selectActiveOption(), selectOption(), updatePlacement(), getShouldOpenUp()

### Community 102 - "ue-type-chips.tsx"
Cohesion: 0.36
Nodes (6): MobileFilterRow(), TypeChip(), UeTypeChips(), Carousel(), ScrollArrowButton(), useHorizontalScroll()

### Community 103 - "profile-document-grid.tsx"
Cohesion: 0.12
Nodes (13): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), SearchResultsHeader(), ViewButton(), ViewToggle() (+5 more)

### Community 104 - "use-favorite-document.ts"
Cohesion: 0.29
Nodes (8): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), BulkAction, addFavorite(), removeFavorite()

### Community 105 - "queryKeys"
Cohesion: 0.50
Nodes (6): useFavoriteDocuments(), useMyDocuments(), useProfileDocuments(), listFavoriteDocuments(), listMyDocuments(), queryKeys

### Community 106 - "profil/[id]/page.tsx"
Cohesion: 0.33
Nodes (4): PublicProfileContent(), PublicProfileRoute(), metadata, PublicProfilePageProps

### Community 107 - "endpoints.ts"
Cohesion: 0.48
Nodes (3): useSubmitCopyrightReport(), endpoints, submitCopyrightReport()

### Community 108 - "use-download-document.ts"
Cohesion: 0.43
Nodes (5): DownloadButton(), DownloadVariables, useDownloadAction(), download(), ANALYTICS_EVENTS

### Community 110 - "moderation.ts"
Cohesion: 0.19
Nodes (12): ModerationReportCard(), ReportStatus(), STATUS_TONES, FILTER_KEYS, useReportsSearch(), MODERATION_PAGE_SIZE, moderationReportHref(), ModerationSearchState (+4 more)

## Knowledge Gaps
- **549 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+544 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 748 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin-two-factor-setup.tsx`, `use-documents-search.ts`, `web/package.json`, `document-card.tsx`, `admin-evolution-chart.tsx`, `useSession`, `cn`, `apiFetch`, `problem-report-form.tsx`, `format.ts`, `filiere-detail-content.tsx`, `isSentryEnabled`, `admin-users.ts`, `admin-users-content.tsx`, `admin-academic-tree.ts`, `documents-content.tsx`, `@tanstack/react-query`, `entity-dialog.tsx`, `use-new-document-flow.ts`, `auth-modal.tsx`, `categories-content.tsx`, `ue-documents-content.tsx`, `confirm-dialog.tsx`, `upload-step.tsx`, `routes.ts`, `moderation-content.tsx`, `lucide-react`, `search-filters.tsx`, `admin-document-menu.tsx`, `admin-audit-content.tsx`, `new-document-form.tsx`, `admin-user-detail-content.tsx`, `use-admin-settings.ts`, `document-detail-page.tsx`, `admin/moderation/[id]/page.tsx`, `admin-documents-content.tsx`, `app/layout.tsx`, `ue-type-chips.tsx`, `profile-document-grid.tsx`, `queryKeys`, `profil/[id]/page.tsx`, `moderation.ts`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `document-card.tsx`, `admin-evolution-chart.tsx`, `profile-preferences.tsx`, `useSession`, `apiFetch`, `problem-report-form.tsx`, `format.ts`, `filiere-detail-content.tsx`, `react`, `admin-users.ts`, `formatDate`, `admin-academic-tree.ts`, `documents-content.tsx`, `auth-modal.tsx`, `categories-content.tsx`, `ue-documents-content.tsx`, `confirm-dialog.tsx`, `academic-selection.ts`, `upload-step.tsx`, `routes.ts`, `lucide-react`, `search-filters.tsx`, `new-document-form.tsx`, `admin-user-detail-content.tsx`, `use-admin-settings.ts`, `admin-documents-content.tsx`, `OnboardingFlow`, `AuthSelect`, `ue-type-chips.tsx`, `profile-document-grid.tsx`, `use-download-document.ts`, `moderation.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Why does `ApiError` connect `ApiError` to `src/index.ts`, `report-detail-content.tsx`, `mocks/admin-academic.ts`, `use-new-document-flow.ts`, `handlers.ts`, `admin-two-factor-setup.tsx`, `problem-report-form.tsx`, `routes.ts`, `react`, `lucide-react`, `errors.ts`, `mocks/users.ts`, `api/auth.ts`, `mocks/admin.ts`, `admin-user-detail-content.tsx`, `admin-users-content.tsx`, `document-detail-page.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _549 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/admin-academic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `handlers.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09041835357624832 - nodes in this community are weakly interconnected._