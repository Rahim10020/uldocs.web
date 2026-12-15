import type {
  AdminSearchParams,
  AdminStatsPeriod,
  AdminUserSearchParams,
  AuditSearchParams,
  CopyrightReportSearchParams,
  DocumentSearchParams,
  ReportSearchParams,
} from "shared";

/** Clés TanStack Query : source unique pour lire et invalider le cache. */
export const queryKeys = {
  auth: {
    me: ["auth", "me"] as const,
  },
  academic: {
    tree: ["academic", "tree"] as const,
  },
  documents: {
    /** Racine de toutes les données documents (invalidation des favoris). */
    all: ["documents"] as const,
    list: (params: DocumentSearchParams) =>
      ["documents", "list", params] as const,
    detail: (id: number) => ["documents", "detail", id] as const,
    publicByUser: (userId: number, page: number, pageSize: number) =>
      ["documents", "public-by-user", userId, page, pageSize] as const,
    favoritesRoot: ["documents", "favorites"] as const,
    favorites: (page: number, pageSize: number) =>
      ["documents", "favorites", page, pageSize] as const,
    mineRoot: ["documents", "mine"] as const,
    mine: (page: number, pageSize: number) =>
      ["documents", "mine", page, pageSize] as const,
    /** File de validation (modération) : rafraîchie avec les documents. */
    pendingRoot: ["documents", "pending"] as const,
    pending: (page: number, pageSize: number) =>
      ["documents", "pending", page, pageSize] as const,
  },
  users: {
    preferences: (userId: number) => ["users", "preferences", userId] as const,
    publicProfile: (id: number) => ["users", "public-profile", id] as const,
  },
  notifications: {
    all: ["notifications"] as const,
    list: (page: number, pageSize: number) =>
      ["notifications", "list", page, pageSize] as const,
    unreadCount: ["notifications", "unread-count"] as const,
  },
  reports: {
    all: ["reports"] as const,
    list: (params: ReportSearchParams) => ["reports", "list", params] as const,
    detail: (id: number) => ["reports", "detail", id] as const,
    openCount: ["reports", "open-count"] as const,
  },
  admin: {
    all: ["admin"] as const,
    statsRoot: ["admin", "stats"] as const,
    stats: (period: AdminStatsPeriod) => ["admin", "stats", period] as const,
    auditRoot: ["admin", "audit"] as const,
    audit: (params: AuditSearchParams) =>
      ["admin", "audit", "list", params] as const,
    usersRoot: ["admin", "users"] as const,
    users: (params: AdminUserSearchParams) =>
      ["admin", "users", params] as const,
    user: (id: number) => ["admin", "users", "detail", id] as const,
    documentsRoot: ["admin", "documents"] as const,
    documents: (params: AdminSearchParams) =>
      ["admin", "documents", params] as const,
    copyrightReportsRoot: ["admin", "copyright-reports"] as const,
    copyrightReports: (params: CopyrightReportSearchParams) =>
      ["admin", "copyright-reports", "list", params] as const,
    copyrightReport: (id: number) =>
      ["admin", "copyright-reports", "detail", id] as const,
    academicTree: ["admin", "academic", "tree"] as const,
  },
};
