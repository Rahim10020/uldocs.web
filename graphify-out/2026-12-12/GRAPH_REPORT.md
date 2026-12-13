# Graph Report - uldocs  (2026-12-12)

## Corpus Check
- 461 files · ~146,977 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2282 nodes · 7079 edges · 109 communities (96 shown, 5 thin omitted)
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
- mocks/reports.ts
- compilerOptions
- 4. DTO publiques
- use-documents-search.ts
- web/package.json
- package.json
- Règles du projet UL Docs
- shared/package.json
- document-card.tsx
- mocks/copyright.ts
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
- react
- cn
- uldocs
- api.ts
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
- admin-settings-content.tsx
- admin-users.ts
- formatDate
- user.ts
- mocks/admin.ts
- lib/document-upload.ts
- admin-users-content.tsx
- admin-academic-tree.ts
- home-content.tsx
- @tanstack/react-query
- query-keys.ts
- entity-dialog.tsx
- use-document-reaction.ts
- use-new-document-flow.ts
- auth-modal.tsx
- useNewDocumentFlow
- documents-content.tsx
- enums.ts
- ue-documents-content.tsx
- confirm-dialog.tsx
- academic-selection.ts
- document-edit-schema.ts
- upload-step.tsx
- routes.ts
- dependencies
- admin-page-guard.tsx
- src/index.ts
- lucide-react
- mocks/preferences.ts
- lib/reports.ts
- analytics.ts
- search-filters.tsx
- admin-document-menu.tsx
- recherche/components/admin-search-results.tsx
- admin-audit-content.tsx
- contribute-link.tsx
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
- favoris/page.tsx
- profile-document-grid.tsx
- profil/modifier/page.tsx
- utilisateurs/page.tsx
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
- `loginAs()` --calls--> `loginMock()`  [EXTRACTED]
  apps/web/__tests__/lib/mocks/admin-copyright-reports.test.ts → apps/web/lib/mocks/users.ts
- `updatePreferences()` --calls--> `mockRequest()`  [EXTRACTED]
  apps/web/__tests__/lib/mocks/preferences.test.ts → apps/web/lib/mocks/handlers.ts
- `dismiss()` --calls--> `getMotionDuration()`  [EXTRACTED]
  apps/web/app/(admin)/admin/arborescence/components/entity-dialog.tsx → apps/web/lib/utils.ts
- `TypeFilterRow()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-filters.tsx → apps/web/lib/utils.ts
- `TypeChip()` --calls--> `cn()`  [EXTRACTED]
  apps/web/app/(main)/matieres/[id]/components/ue-type-chips.tsx → apps/web/lib/utils.ts

## Import Cycles
- None detected.

## Communities (109 total, 5 thin omitted)

### Community 0 - "use-admin-copyright-reports.ts"
Cohesion: 0.16
Nodes (16): AdminCopyrightReportDetail(), AdminNotifications(), ModerationDashboard(), useAdminCopyrightReport(), useAdminCopyrightReports(), useDecideAdminCopyrightReport(), usePendingAdminCopyrightReports(), useOpenReportsCount() (+8 more)

### Community 1 - "mocks/admin-academic.ts"
Cohesion: 0.15
Nodes (49): refreshMockAcademic(), assertCodeAvailable(), assertFaculteDeletable(), assertFaculteNameAvailable(), bulkDeleteMockAdminFacultes(), collectIds(), conflictError(), countDocumentsForUe() (+41 more)

### Community 2 - "handlers.ts"
Cohesion: 0.12
Nodes (41): request(), ApiError, listMockAudit(), DEFAULT_ADMIN_SETTINGS, getMockAdminSettings(), updateMockAdminSettings(), updateMockAdminUser(), deleteMockDocument() (+33 more)

### Community 3 - "mocks/documents.ts"
Cohesion: 0.10
Nodes (33): getUeContext(), getUeContextByName(), BASE_UPLOAD, buildDocuments(), compare(), createMockDocument(), CreateMockDocumentInput, defaultTitle() (+25 more)

### Community 4 - "admin-two-factor-setup.tsx"
Cohesion: 0.09
Nodes (23): AdminTwoFactorSetup(), OtpCodeInput(), SetupStep, TWO_FACTOR_STATUS_KEY, useAdminTwoFactorMutations(), useAdminTwoFactorStatus(), cancelAdminTwoFactorSetup(), createAdminTwoFactorSetup() (+15 more)

### Community 5 - "biome.json"
Cohesion: 0.09
Nodes (21): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+13 more)

### Community 6 - "mocks/reports.ts"
Cohesion: 0.14
Nodes (28): getMockDocument(), setMockDocumentStatus(), ACTIONS, applyMockModerationAction(), at(), buildSeed(), ensureActionable(), getMockReport() (+20 more)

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

### Community 15 - "mocks/copyright.ts"
Cohesion: 0.14
Nodes (19): validateCopyrightProof(), copyrightReports, decideMockCopyrightReport(), getInternalDocumentId(), getMockCopyrightReport(), getMockCopyrightReports(), getProofUrl(), listMockCopyrightReports() (+11 more)

### Community 16 - "tasks"
Cohesion: 0.13
Nodes (14): dependsOn, outputs, dependsOn, cache, persistent, $schema, tasks, build (+6 more)

### Community 17 - "mocks/users.ts"
Cohesion: 0.07
Nodes (31): AVATAR_ACCEPT, AVATAR_ACCEPTED_TYPES, AVATAR_MAX_SIZE_BYTES, AVATAR_MAX_SIZE_MB, AVATAR_TYPE_OPTIONS, validateAvatarFile(), mockAcademic, resetMockUserPreferences() (+23 more)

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
Cohesion: 0.35
Nodes (8): ProfilePreferences(), useUpdateUserPreferences(), useUserPreferences(), getMyPreferences(), updateMyPreferences(), isLangue(), UpdateUserPreferencesPayload, UserPreferences

### Community 24 - "api/auth.ts"
Cohesion: 0.13
Nodes (18): AvatarUpload(), handleFileChange(), EditProfileForm(), useForgotPassword(), useLogin(), useRegister(), useUpdateProfile(), useUploadAvatar() (+10 more)

### Community 25 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, supertest, tsx, @types/cors, @types/express, @types/node, @types/supertest, typescript (+1 more)

### Community 26 - "routes/documents.ts"
Cohesion: 0.36
Nodes (7): getReaction(), getState(), reactions, ReactionState, setReaction(), DocumentReaction, VOTES_DOCUMENT

### Community 27 - "react"
Cohesion: 0.12
Nodes (26): AdminAccountMenu(), AdminHeader(), AdminMobileMenu(), AdminShell(), AdminSidebar(), instant, CopyrightReportDialog(), DesktopAccountMenu() (+18 more)

### Community 28 - "cn"
Cohesion: 0.05
Nodes (57): AdminFloatingControls(), StatusFilterButton(), DocumentActionBar(), DocumentDownloadButton(), DownloadVariant, DocumentFavoriteRow(), DocumentOptionsSheet(), DocumentPreview() (+49 more)

### Community 29 - "uldocs"
Cohesion: 0.25
Nodes (7): Adding a new type, AI/LLM Guidelines, Commands, Getting started, Shared types, Structure, uldocs

### Community 30 - "api.ts"
Cohesion: 0.06
Nodes (42): AcademicIndex, AcademicState, buildAcademicData(), createSemestres(), indexFacultes(), MockFiliere, MockNiveau, MockSemestre (+34 more)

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
Cohesion: 0.36
Nodes (6): ErrorPage(), onRequestError(), register(), isSentryEnabled(), sentryOptions, @sentry/nextjs

### Community 48 - "admin-settings-content.tsx"
Cohesion: 0.05
Nodes (51): ConfigurationSection(), Section, SECTIONS, SecuritySection(), AdminAccess(), AuthDialog(), getFocusableElements(), handleKeyDown() (+43 more)

### Community 49 - "admin-users.ts"
Cohesion: 0.24
Nodes (11): ACTION_CONFIRM_LABELS, actionColor(), AdminUserActionIconButton(), AdminUserActionTextButton(), AdminUserPublicProfileIconLink(), ADMIN_USER_ACTION_LABELS, ADMIN_USER_REASON_MAX_LENGTH, ADMIN_USER_REASON_MIN_LENGTH (+3 more)

### Community 50 - "formatDate"
Cohesion: 0.18
Nodes (10): ReportDetailView(), ProfileStats(), ProfileStatsProps, DownloadsMeta(), SearchListContent(), UploadedDocumentCard(), formatCount(), formatDate() (+2 more)

### Community 51 - "user.ts"
Cohesion: 0.28
Nodes (10): CATEGORIE_CONTRIBUTION_OPTIONS, getInitial(), LANGUE_LABELS, LANGUE_OPTIONS, ROLE_OPTIONS, STATUT_UTILISATEUR_LABELS, STATUT_UTILISATEUR_OPTIONS, CATEGORIES_CONTRIBUTION (+2 more)

### Community 57 - "mocks/admin.ts"
Cohesion: 0.09
Nodes (30): AUDIT_ENTRIES, AUDIT_NOW, buildAdminUserList(), buildEvolution(), buildPointDates(), buildSeries(), countNewDocuments(), countNewUsers() (+22 more)

### Community 58 - "lib/document-upload.ts"
Cohesion: 0.16
Nodes (18): handleFilesAdd(), ACCEPT_BY_FORMAT, addFilesToSelection(), DocumentFormDataInput, EXTENSION_FORMATS, FileSelectionResult, getDocumentFormat(), getFileExtension() (+10 more)

### Community 60 - "admin-users-content.tsx"
Cohesion: 0.14
Nodes (15): AdminUserActions(), PendingAction, UserAccountBadges(), AdminUsersFilters(), AdminUsersSkeleton(), useAdminUsersSearch(), ADMIN_USERS_PAGE_SIZE, getAdminUserActions() (+7 more)

### Community 61 - "admin-academic-tree.ts"
Cohesion: 0.13
Nodes (35): AcademicDocBadge(), AcademicNodeActions(), AcademicNodeCard(), AdminSearchResults(), AdminTreeDesktop(), AdminTreeMobile(), AdminTreeRow(), CHECKBOX_CENTER_LEFT (+27 more)

### Community 62 - "home-content.tsx"
Cohesion: 0.17
Nodes (12): FAQ_ITEMS, FaqSection(), Hero(), HomeContent(), CategorySection(), DocumentCard(), DocumentSection(), DocumentSectionProps (+4 more)

### Community 63 - "@tanstack/react-query"
Cohesion: 0.11
Nodes (30): DocumentsCache, FavoriteVariables, patchCache(), removeFromFavorites(), useFavoriteDocument(), useFavoriteDocuments(), useMyDocuments(), BulkAction (+22 more)

### Community 64 - "query-keys.ts"
Cohesion: 0.17
Nodes (20): AdminUsersContent(), AdminUserDetailContent(), useAdminAudit(), useAdminUsers(), UpdateAdminUserVariables, useAdminUserUpdate(), useAdminUser(), getAdminStats() (+12 more)

### Community 65 - "entity-dialog.tsx"
Cohesion: 0.13
Nodes (19): EntityDialog(), dismiss(), CATEGORIE_FACULTE_LABELS, CATEGORIE_FACULTE_OPTIONS, NIVEAU_LABELS, NIVEAU_OPTIONS, NODE_KIND_EDIT_LABELS, NODE_KIND_LABELS (+11 more)

### Community 66 - "use-document-reaction.ts"
Cohesion: 0.60
Nodes (4): ReactionVariables, useDocumentReaction(), setDocumentReaction(), applyReaction()

### Community 67 - "use-new-document-flow.ts"
Cohesion: 0.27
Nodes (11): getUploadErrorMessage(), UploadDocumentsVariables, UploadMetadata, useCreateDocuments(), createDocument(), buildDocumentFormData(), NewDocumentStep, UploadDocumentsResult (+3 more)

### Community 68 - "auth-modal.tsx"
Cohesion: 0.18
Nodes (3): AuthModal(), RegisterScreen(), useAppShellInert()

### Community 69 - "useNewDocumentFlow"
Cohesion: 0.11
Nodes (13): EditProfilePanel(), createDefaultValues(), mergeCreated(), useNewDocumentFlow(), applyProfileSelection(), handleClassificationContinue(), handleDetailsContinue(), handleRetryFailed() (+5 more)

### Community 70 - "documents-content.tsx"
Cohesion: 0.15
Nodes (9): AdminDocumentsSkeleton(), SKELETON_KEYS, DocumentsContent(), EmptyResults(), SUGGESTIONS, metadata, DocumentCardSkeleton(), DocumentResults() (+1 more)

### Community 71 - "enums.ts"
Cohesion: 0.20
Nodes (9): ActionDemandeRetrait, ACTIONS_DEMANDE_RETRAIT, Langue, MotifSignalement, StatutDemandeRetrait, STATUTS_DEMANDE_RETRAIT, STATUTS_DOCUMENT, SujetProblemeSupport (+1 more)

### Community 72 - "ue-documents-content.tsx"
Cohesion: 0.20
Nodes (8): UeDocumentsContent(), UeDocumentsSkeleton(), MatierePageProps, metadata, getPageItems(), PageItem, SearchPagination(), findUe()

### Community 73 - "confirm-dialog.tsx"
Cohesion: 0.08
Nodes (22): DocumentReportDialog(), ConfirmCancelDialog(), ConfirmDialog(), ConfirmDialogProps, TONE_STYLES, DocumentOwnerMenu(), DocumentOwnerMenuProps, ActionMenu() (+14 more)

### Community 74 - "academic-selection.ts"
Cohesion: 0.22
Nodes (9): EditDocumentForm(), AcademicSelection, AcademicSelectOption, DocumentAcademicSelection, getAcademicCascadeOptions(), ProfileAcademicInfo, resolveAcademicSelectionByUe(), academicYearOptions() (+1 more)

### Community 75 - "document-edit-schema.ts"
Cohesion: 0.16
Nodes (10): DOCUMENT_DESCRIPTION_MAX_LENGTH, DOCUMENT_TITLE_MAX_LENGTH, documentEditSchema, DocumentEditValues, toDocumentUpdatePayload(), documentMetadataSchema, DocumentMetadataValues, validValues (+2 more)

### Community 76 - "upload-step.tsx"
Cohesion: 0.22
Nodes (11): ContributeSection(), UploadStep(), CopyrightReportFlow(), handleProofChange(), buildCopyrightReportFormData(), fileSizeInKiloOctets(), MAX_UPLOAD_FILES, uploadAccept() (+3 more)

### Community 77 - "routes.ts"
Cohesion: 0.07
Nodes (32): metadata, AdminHeaderSearch(), ProfileContent(), ProfileHeader(), ProfileHeaderProps, ProfileHeaderUser, PROFILE_STAT_SKELETON_KEYS, ProfileSkeleton() (+24 more)

### Community 78 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, clsx, @hookform/resolvers, lucide-react, next, posthog-js, react, react-dom (+7 more)

### Community 79 - "admin-page-guard.tsx"
Cohesion: 0.08
Nodes (14): metadata, SKELETON_KEYS, AdminDocumentEditPageProps, metadata, metadata, AdminSearchSkeleton(), metadata, AdminCopyrightReportsContent() (+6 more)

### Community 80 - "src/index.ts"
Cohesion: 0.21
Nodes (10): useSubmitCopyrightReport(), ModerationDecisionInput, useModerationDecision(), endpoints, applyModerationAction(), getReport(), rejectReport(), submitCopyrightReport() (+2 more)

### Community 81 - "lucide-react"
Cohesion: 0.06
Nodes (42): CharterContent(), COMMITMENTS, SANCTIONS, metadata, SIMILAR_SKELETON_KEYS, COPYRIGHT_MOTIF, DocumentEditContext, ClassificationStep() (+34 more)

### Community 82 - "mocks/preferences.ts"
Cohesion: 0.33
Nodes (10): DEFAULT_USER_PREFERENCES, getMockUserPreferences(), isLangue(), memoryStore, normalizePreferences(), PreferenceStore, readStore(), updateMockUserPreferences() (+2 more)

### Community 83 - "lib/reports.ts"
Cohesion: 0.15
Nodes (18): ModerationFilters(), ModerationFiltersProps, MODERATION_DECISION_LABELS, MODERATION_DECISION_OPTIONS, ModerationDecisionFormOutput, ModerationDecisionFormValues, moderationDecisionSchema, MOTIF_SIGNALEMENT_LABELS (+10 more)

### Community 84 - "analytics.ts"
Cohesion: 0.33
Nodes (7): trackSearch(), AnalyticsEvent, getPosthog(), isAnalyticsEnabled(), sanitizeAnalyticsEvent(), trackAnalyticsEvent(), posthog-js

### Community 85 - "search-filters.tsx"
Cohesion: 0.05
Nodes (56): AdminTreeToolbar(), AdminEvolutionChart(), AdminDocumentsFilters(), AdminDocumentsFilterSelects(), AdminDocumentsSearch, useAdminDocumentFilterOptions(), CategoriesContent(), CATEGORY_TYPE_LABELS (+48 more)

### Community 86 - "admin-document-menu.tsx"
Cohesion: 0.33
Nodes (4): AdminDocumentMenu(), useAdminDocumentBulkDelete(), useDeleteDocument(), deleteDocument()

### Community 87 - "recherche/components/admin-search-results.tsx"
Cohesion: 0.33
Nodes (6): AdminSearchContent(), AdminSearchResults(), AdminUserPrivateInformation(), useAdminDocuments(), getFullRoleLabel(), STATUT_UTILISATEUR_TEXT_TONES

### Community 88 - "admin-audit-content.tsx"
Cohesion: 0.11
Nodes (23): AdminRecentActivity(), AdminAuditContent(), AUDIT_SKELETON_COLUMNS, AuditCard(), AuditTableRow(), SKELETON_ROWS, metadata, AdminUserModerationHistory() (+15 more)

### Community 89 - "contribute-link.tsx"
Cohesion: 0.36
Nodes (6): UeDocumentsEmpty(), ContributeButtonLink(), ContributeButtonLinkProps, ContributeLink(), ContributeLinkProps, useContributeHref()

### Community 90 - "useAcademicTree"
Cohesion: 0.10
Nodes (25): EditDocumentPanel(), BADGE_ICONS, ProfileBadges(), ProfileDetails(), PublicProfileContent(), PublicProfileView(), PublicProfileRoute(), metadata (+17 more)

### Community 91 - "admin-user-detail-content.tsx"
Cohesion: 0.17
Nodes (9): AdminUserActionDialog(), AdminUserDesktopActionBar(), confirmAction(), AdminUserDetailIdentity(), AdminUserDetailSkeleton(), AdminUserMobileActionRail(), AdminUserPageProps, metadata (+1 more)

### Community 92 - "use-admin-settings.ts"
Cohesion: 0.17
Nodes (9): AdminSettingsContent(), metadata, PlatformAvailability(), ADMIN_SETTINGS_QUERY_KEY, useAdminSettings(), useUpdateAdminSettings(), getAdminSettings(), updateAdminSettings() (+1 more)

### Community 93 - "document-detail-page.tsx"
Cohesion: 0.15
Nodes (13): DocumentDetailPage(), DocumentDetailSkeleton(), DocumentMobileBar(), SIMILAR_SKELETON_KEYS, SimilarDocumentCard(), SimilarDocuments(), DocumentPageProps, useDocument() (+5 more)

### Community 94 - "admin/moderation/[id]/page.tsx"
Cohesion: 0.14
Nodes (8): AdminModerationReportPageProps, metadata, AdminCopyrightReportRoute(), metadata, ReportDetailContent(), ReportDetailSkeleton(), metadata, ModerationReportPageProps

### Community 95 - "devDependencies"
Cohesion: 0.25
Nodes (8): devDependencies, tailwindcss, @tailwindcss/turbopack, @types/node, @types/react, @types/react-dom, typescript, vitest

### Community 96 - "admin-documents-content.tsx"
Cohesion: 0.18
Nodes (11): AdminDocumentsContent(), AdminDocumentsToolbar(), metadata, SelectionCheckbox(), useAdminDocumentsSearch(), ADMIN_DOCUMENTS_PAGE_SIZE, AdminDocumentsFiltersState, buildAdminDocumentsParams() (+3 more)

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

### Community 103 - "profile-document-grid.tsx"
Cohesion: 0.13
Nodes (12): DocumentsQuery, PROFILE_GRID_SKELETON_KEYS, ProfileDocumentGrid(), ProfileEmptyState, PublicProfileDocuments(), SearchResultsHeader(), ViewButton(), ViewToggle() (+4 more)

### Community 108 - "use-download-document.ts"
Cohesion: 0.33
Nodes (8): DownloadButton(), DownloadVariables, saveFile(), useDownloadAction(), download(), useDownloadDocument(), ANALYTICS_EVENTS, downloadDocument()

### Community 110 - "moderation.ts"
Cohesion: 0.19
Nodes (12): ModerationReportCard(), ReportStatus(), STATUS_TONES, FILTER_KEYS, useReportsSearch(), MODERATION_PAGE_SIZE, moderationReportHref(), ModerationSearchState (+4 more)

## Knowledge Gaps
- **549 isolated node(s):** `name`, `private`, `type`, `dev`, `build` (+544 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 749 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `admin-two-factor-setup.tsx`, `use-documents-search.ts`, `web/package.json`, `document-card.tsx`, `cn`, `apiFetch`, `problem-report-form.tsx`, `format.ts`, `filiere-detail-content.tsx`, `isSentryEnabled`, `admin-settings-content.tsx`, `admin-users.ts`, `admin-users-content.tsx`, `admin-academic-tree.ts`, `home-content.tsx`, `@tanstack/react-query`, `entity-dialog.tsx`, `use-new-document-flow.ts`, `auth-modal.tsx`, `documents-content.tsx`, `ue-documents-content.tsx`, `confirm-dialog.tsx`, `upload-step.tsx`, `routes.ts`, `admin-page-guard.tsx`, `lucide-react`, `search-filters.tsx`, `admin-document-menu.tsx`, `admin-audit-content.tsx`, `contribute-link.tsx`, `useAcademicTree`, `admin-user-detail-content.tsx`, `use-admin-settings.ts`, `document-detail-page.tsx`, `admin/moderation/[id]/page.tsx`, `admin-documents-content.tsx`, `app/layout.tsx`, `profile-document-grid.tsx`, `moderation.ts`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Why does `cn()` connect `cn` to `document-card.tsx`, `profile-preferences.tsx`, `react`, `apiFetch`, `problem-report-form.tsx`, `format.ts`, `filiere-detail-content.tsx`, `admin-settings-content.tsx`, `admin-users.ts`, `formatDate`, `admin-academic-tree.ts`, `home-content.tsx`, `auth-modal.tsx`, `documents-content.tsx`, `ue-documents-content.tsx`, `confirm-dialog.tsx`, `academic-selection.ts`, `upload-step.tsx`, `routes.ts`, `lucide-react`, `search-filters.tsx`, `admin-user-detail-content.tsx`, `use-admin-settings.ts`, `admin-documents-content.tsx`, `OnboardingFlow`, `AuthSelect`, `profile-document-grid.tsx`, `use-download-document.ts`, `moderation.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Why does `ApiError` connect `handlers.ts` to `report-detail-content.tsx`, `mocks/admin-academic.ts`, `use-new-document-flow.ts`, `admin-two-factor-setup.tsx`, `mocks/reports.ts`, `problem-report-form.tsx`, `mocks/copyright.ts`, `admin-settings-content.tsx`, `lucide-react`, `src/index.ts`, `mocks/preferences.ts`, `mocks/users.ts`, `api/auth.ts`, `mocks/admin.ts`, `useAcademicTree`, `admin-user-detail-content.tsx`, `admin-users-content.tsx`, `document-detail-page.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **What connects `name`, `private`, `type` to the rest of the system?**
  _549 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mocks/admin-academic.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `handlers.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._
- **Should `mocks/documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0953058321479374 - nodes in this community are weakly interconnected._