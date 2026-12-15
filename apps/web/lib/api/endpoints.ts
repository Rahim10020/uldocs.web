/** Chemins des endpoints de l'API (sans l'URL de base). */
export const endpoints = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    changePassword: "/auth/change-password",
    twoFactorStatus: "/auth/2fa/status",
    twoFactorSetup: "/auth/2fa/setup",
    twoFactorVerify: "/auth/2fa/verify",
    twoFactorChallenge: "/auth/2fa/challenge",
    twoFactorDisable: "/auth/2fa/disable",
  },
  settings: "/settings",
  support: {
    problemReports: "/support/problem-reports",
    copyrightReports: "/support/copyright-reports",
  },
  academic: {
    tree: "/academic/tree",
  },
  documents: {
    list: "/documents",
    mine: "/documents/mine",
    favorites: "/documents/favorites",
    create: "/documents",
    byId: (id: number) => `/documents/${id}`,
    favorite: (id: number) => `/documents/${id}/favorite`,
    download: (id: number) => `/documents/${id}/download`,
    reaction: (id: number) => `/documents/${id}/reaction`,
    report: (id: number) => `/documents/${id}/report`,
  },
  users: {
    me: "/users/me",
    avatar: "/users/me/avatar",
    preferences: "/users/me/preferences",
    publicProfile: (id: number) => `/users/${id}`,
    publicDocuments: (id: number) => `/users/${id}/documents`,
  },
  reports: {
    list: "/reports",
    byId: (id: number) => `/reports/${id}`,
  },
  notifications: {
    list: "/notifications",
    unreadCount: "/notifications/unread-count",
    readAll: "/notifications/read-all",
    read: (id: number) => `/notifications/${id}/read`,
  },
  moderation: {
    actions: "/moderation/actions",
    pendingDocuments: "/moderation/documents",
    documentDecision: (id: number) => `/moderation/documents/${id}/decision`,
  },
  admin: {
    settings: "/admin/settings",
    stats: "/admin/stats",
    audit: "/admin/audit",
    copyrightReports: "/admin/copyright-reports",
    copyrightReportById: (id: number) => `/admin/copyright-reports/${id}`,
    users: "/admin/users",
    userById: (id: number) => `/admin/users/${id}`,
    userTwoFactorReset: (id: number) => `/admin/users/${id}/2fa/reset`,
    documents: "/admin/documents",
    academic: {
      tree: "/admin/academic/tree",
      facultes: "/admin/academic/facultes",
      bulkDeleteFacultes: "/admin/academic/facultes/bulk-delete",
      filieres: "/admin/academic/filieres",
      niveaux: "/admin/academic/niveaux",
      semestres: "/admin/academic/semestres",
      ues: "/admin/academic/ues",
      faculteFilieres: (faculteId: number) =>
        `/admin/academic/facultes/${faculteId}/filieres`,
      filiereNiveaux: (filiereId: number) =>
        `/admin/academic/filieres/${filiereId}/niveaux`,
      niveauSemestres: (niveauId: number) =>
        `/admin/academic/niveaux/${niveauId}/semestres`,
      semestreUes: (semestreId: number) =>
        `/admin/academic/semestres/${semestreId}/ues`,
    },
  },
} as const;
