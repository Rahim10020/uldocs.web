import {
  ACTIONS_AUDIT,
  ACTIONS_DEMANDE_RETRAIT,
  ACTIONS_MODERATION,
  type ActionModeration,
  type AdminFaculteBulkDeletePayload,
  type AdminFaculteCreatePayload,
  type AdminFaculteUpdatePayload,
  type AdminFiliereCreatePayload,
  type AdminFiliereUpdatePayload,
  type AdminNiveauCreatePayload,
  type AdminNiveauUpdatePayload,
  type AdminSearchParams,
  type AdminSemestreCreatePayload,
  type AdminSemestreUpdatePayload,
  type AdminSettingsUpdatePayload,
  type AdminStatsPeriod,
  type AdminTwoFactorDisablePayload,
  type AdminTwoFactorVerifyPayload,
  type AdminUeCreatePayload,
  type AdminUeUpdatePayload,
  type AdminUserSearchParams,
  type AdminUserUpdatePayload,
  type AuditAction,
  type AuditPeriod,
  type AuditSearchParams,
  CATEGORIES_CONTRIBUTION,
  type CategorieContribution,
  type CopyrightReportSearchParams,
  type DecideCopyrightReportPayload,
  type DocumentSearchParams,
  type DocumentUpdatePayload,
  FORMATS_DOCUMENT,
  type FormatDocument,
  type LoginPayload,
  MOTIFS_SIGNALEMENT,
  type MotifSignalement,
  type ProblemReportPayload,
  type RegisterPayload,
  type ReportDocumentPayload,
  type ReportSearchParams,
  ROLES,
  type Role,
  STATUTS_DEMANDE_RETRAIT,
  STATUTS_SIGNALEMENT,
  STATUTS_UTILISATEUR,
  type StatutDemandeRetrait,
  type StatutSignalement,
  type StatutUtilisateur,
  TRIS_DOCUMENTS,
  type TriDocuments,
  type TwoFactorChallengePayload,
  TYPES_DOCUMENT,
  type TypeDocument,
  type UpdateProfilePayload,
  type UpdateUserPreferencesPayload,
  VOTES_DOCUMENT,
  type VoteDocument,
} from "shared";
import { ApiError } from "../api/errors";
import { getDocumentFormat } from "../document-upload";
import { getUeContext, mockAcademic } from "./academic";
import {
  getMockAdminStats,
  getMockAdminUser,
  listMockAudit,
  resetMockAdminUserTwoFactor,
  searchMockAdminDocuments,
  searchMockUsers,
  updateMockAdminUser,
} from "./admin";
import {
  bulkDeleteMockAdminFacultes,
  createMockAdminFaculte,
  createMockAdminFiliere,
  createMockAdminNiveau,
  createMockAdminSemestre,
  createMockAdminUe,
  deleteMockAdminFaculte,
  deleteMockAdminFiliere,
  deleteMockAdminNiveau,
  deleteMockAdminSemestre,
  deleteMockAdminUe,
  getMockAdminAcademicTree,
  updateMockAdminFaculte,
  updateMockAdminFiliere,
  updateMockAdminNiveau,
  updateMockAdminSemestre,
  updateMockAdminUe,
} from "./admin-academic";
import {
  decideMockCopyrightReport,
  getMockCopyrightReport,
  listMockCopyrightReports,
} from "./copyright";
import {
  createMockDocument,
  deleteMockDocument,
  getMockDocument,
  listMockDocumentsByUploader,
  listMockFavoriteDocuments,
  listMockPendingDocuments,
  listMockPublicDocumentsByUploader,
  recordMockDownload,
  searchMockDocuments,
  setMockFavorite,
  setMockReaction,
  updateMockDocument,
} from "./documents";
import {
  countMockUnread,
  listMockNotifications,
  markAllMockNotificationsRead,
  markMockNotificationRead,
} from "./notifications";
import { decideMockPendingDocument } from "./pending-documents";
import {
  getMockUserPreferences,
  updateMockUserPreferences,
} from "./preferences";
import { getMockPublicUserProfile } from "./public-users";
import {
  applyMockModerationAction,
  createMockReport,
  getMockReport,
  listMockReports,
  rejectMockReport,
  removeMockReportsForDocument,
} from "./reports";
import {
  checkMockCredentials,
  isMockPassword,
  logoutMock,
  openMockSession,
  registerMock,
  requireMockAdmin,
  requireMockModerator,
  requireMockSession,
  updateMockAvatar,
  updateMockProfile,
} from "./users";

/**
 * Routeur mock : imite les endpoints du contrat d'API.
 * Aucun composant ne l'appelle directement — tout passe par lib/api/client.
 */

const MOCK_DELAY_MS = 60;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readNumber(value: string | null): number | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : undefined;
}

function readString(value: string | null): string | undefined {
  return value === null || value === "" ? undefined : value;
}

function readJsonBody<T>(init?: RequestInit): T {
  if (!init?.body) {
    throw new ApiError("Corps de requête manquant", 400, "VALIDATION_ERROR");
  }

  try {
    return JSON.parse(String(init.body)) as T;
  } catch {
    throw new ApiError("Corps de requête invalide", 400, "VALIDATION_ERROR");
  }
}

function readFormDataBody(init?: RequestInit): FormData {
  if (!(init?.body instanceof FormData)) {
    throw new ApiError(
      "Corps multipart/form-data attendu",
      400,
      "VALIDATION_ERROR",
    );
  }

  return init.body;
}

function readRequiredFormFile(formData: FormData, key: string): File {
  const value = formData.get(key);

  if (!(value instanceof File)) {
    throw new ApiError(
      `Fichier « ${key} » manquant ou invalide`,
      400,
      "VALIDATION_ERROR",
    );
  }

  return value;
}

function readRequiredFormString(formData: FormData, key: string): string {
  const value = formData.get(key);

  if (typeof value !== "string" || value.trim() === "") {
    throw new ApiError(
      `Champ « ${key} » manquant ou invalide`,
      400,
      "VALIDATION_ERROR",
    );
  }

  return value.trim();
}

function readRequiredFormNumber(formData: FormData, key: string): number {
  const value = Number(readRequiredFormString(formData, key));

  if (!Number.isInteger(value) || value <= 0) {
    throw new ApiError(`Champ « ${key} » invalide`, 400, "VALIDATION_ERROR");
  }

  return value;
}

function readOptionalFormNumber(
  formData: FormData,
  key: string,
): number | undefined {
  const raw = formData.get(key);

  if (raw === null || raw === "") {
    return undefined;
  }

  const value = Number(raw);

  if (!Number.isInteger(value) || value <= 0) {
    throw new ApiError(`Champ « ${key} » invalide`, 400, "VALIDATION_ERROR");
  }

  return value;
}

function parseSearchParams(
  searchParams: URLSearchParams,
): DocumentSearchParams {
  const params: DocumentSearchParams = {};

  const q = readString(searchParams.get("q"));
  if (q !== undefined) params.q = q;

  const faculteId = readNumber(searchParams.get("faculteId"));
  if (faculteId !== undefined) params.faculteId = faculteId;

  const filiereId = readNumber(searchParams.get("filiereId"));
  if (filiereId !== undefined) params.filiereId = filiereId;

  const niveau = readString(searchParams.get("niveau"));
  if (niveau !== undefined) params.niveau = niveau;

  const semestre = readString(searchParams.get("semestre"));
  if (semestre !== undefined) params.semestre = semestre;

  const ueId = readNumber(searchParams.get("ueId"));
  if (ueId !== undefined) params.ueId = ueId;

  const type = searchParams.get("type");
  if (type && TYPES_DOCUMENT.includes(type as TypeDocument)) {
    params.type = type as TypeDocument;
  }

  const format = searchParams.get("format");
  if (format && FORMATS_DOCUMENT.includes(format as FormatDocument)) {
    params.format = format as FormatDocument;
  }

  const anneeAcademique = readString(searchParams.get("anneeAcademique"));
  if (anneeAcademique !== undefined) {
    params.anneeAcademique = anneeAcademique;
  }

  const tri = searchParams.get("tri");
  if (tri && TRIS_DOCUMENTS.includes(tri as TriDocuments)) {
    params.tri = tri as TriDocuments;
  }

  const page = readNumber(searchParams.get("page"));
  if (page !== undefined) params.page = page;

  const pageSize = readNumber(searchParams.get("pageSize"));
  if (pageSize !== undefined) params.pageSize = pageSize;

  return params;
}

function parseReportSearchParams(
  searchParams: URLSearchParams,
): ReportSearchParams {
  const params: ReportSearchParams = {};
  const statut = searchParams.get("statut");

  if (statut && STATUTS_SIGNALEMENT.includes(statut as StatutSignalement)) {
    params.statut = statut as StatutSignalement;
  }

  const motif = searchParams.get("motif");

  if (motif && MOTIFS_SIGNALEMENT.includes(motif as MotifSignalement)) {
    params.motif = motif as MotifSignalement;
  }

  const page = readNumber(searchParams.get("page"));
  if (page !== undefined) params.page = page;

  const pageSize = readNumber(searchParams.get("pageSize"));
  if (pageSize !== undefined) params.pageSize = pageSize;

  return params;
}

function parseCopyrightReportSearchParams(
  searchParams: URLSearchParams,
): CopyrightReportSearchParams {
  const params: CopyrightReportSearchParams = {};
  const statut = searchParams.get("statut");

  if (
    statut &&
    STATUTS_DEMANDE_RETRAIT.includes(statut as StatutDemandeRetrait)
  ) {
    params.statut = statut as StatutDemandeRetrait;
  }

  const page = readNumber(searchParams.get("page"));
  if (page !== undefined) params.page = page;

  const pageSize = readNumber(searchParams.get("pageSize"));
  if (pageSize !== undefined) params.pageSize = pageSize;

  return params;
}

function parseAdminStatsPeriod(value: string | null): AdminStatsPeriod {
  if (value === "7d" || value === "12m") {
    return value;
  }

  return "30d";
}

function parseAuditSearchParams(
  searchParams: URLSearchParams,
): AuditSearchParams {
  const period = searchParams.get("period") as AuditPeriod | null;
  const params: AuditSearchParams = {
    period: period === "7d" || period === "30d" ? period : "30d",
  };
  const action = searchParams.get("action");

  if (action && ACTIONS_AUDIT.includes(action as AuditAction)) {
    params.action = action as AuditAction;
  }

  const page = readNumber(searchParams.get("page"));
  if (page !== undefined) params.page = page;

  const pageSize = readNumber(searchParams.get("pageSize"));
  if (pageSize !== undefined) params.pageSize = pageSize;

  return params;
}

function parseAdminSearchParams(
  searchParams: URLSearchParams,
): AdminSearchParams {
  const params: AdminSearchParams = {};
  const q = readString(searchParams.get("q"));
  const faculteId = readNumber(searchParams.get("faculteId"));
  const type = readString(searchParams.get("type"));
  const anneeAcademique = readString(searchParams.get("anneeAcademique"));
  const tri = readString(searchParams.get("tri"));
  const page = readNumber(searchParams.get("page"));
  const pageSize = readNumber(searchParams.get("pageSize"));

  if (q !== undefined) params.q = q;
  if (faculteId !== undefined) params.faculteId = faculteId;
  if (type && TYPES_DOCUMENT.includes(type as TypeDocument)) {
    params.type = type as TypeDocument;
  }
  if (anneeAcademique !== undefined) params.anneeAcademique = anneeAcademique;
  if (tri && TRIS_DOCUMENTS.includes(tri as TriDocuments)) {
    params.tri = tri as TriDocuments;
  }
  if (page !== undefined) params.page = page;
  if (pageSize !== undefined) params.pageSize = pageSize;

  return params;
}

function parseAdminUserSearchParams(
  searchParams: URLSearchParams,
): AdminUserSearchParams {
  const params: AdminUserSearchParams = {};
  const q = readString(searchParams.get("q"));
  const role = readString(searchParams.get("role"));
  const contribution = readString(searchParams.get("contribution"));
  const statut = readString(searchParams.get("statut"));

  if (q !== undefined) params.q = q;
  if (role && ROLES.includes(role as Role)) params.role = role as Role;
  if (
    contribution &&
    CATEGORIES_CONTRIBUTION.includes(contribution as CategorieContribution)
  ) {
    params.contribution = contribution as CategorieContribution;
  }
  if (statut && STATUTS_UTILISATEUR.includes(statut as StatutUtilisateur)) {
    params.statut = statut as StatutUtilisateur;
  }

  const page = readNumber(searchParams.get("page"));
  if (page !== undefined) params.page = page;

  const pageSize = readNumber(searchParams.get("pageSize"));
  if (pageSize !== undefined) params.pageSize = pageSize;

  return params;
}

export async function mockRequest(
  path: string,
  init?: RequestInit,
): Promise<unknown> {
  await delay(MOCK_DELAY_MS);

  const method = (init?.method ?? "GET").toUpperCase();
  const url = new URL(path, "http://mock.local");
  const { pathname, searchParams } = url;

  if (method === "GET" && pathname === "/settings") {
    const { getMockAdminSettings } = await import("./admin-settings");
    return getMockAdminSettings();
  }

  if (pathname === "/admin/copyright-reports" && method === "GET") {
    requireMockAdmin();
    return listMockCopyrightReports(
      parseCopyrightReportSearchParams(searchParams),
    );
  }

  const copyrightReportMatch = /^\/admin\/copyright-reports\/(\d+)$/.exec(
    pathname,
  );

  if (copyrightReportMatch && method === "GET") {
    requireMockAdmin();
    return getMockCopyrightReport(Number(copyrightReportMatch[1]));
  }

  if (copyrightReportMatch && method === "PATCH") {
    const admin = requireMockAdmin();
    const body = readJsonBody<{
      decision?: unknown;
      raison?: unknown;
    }>(init);

    const decision = ACTIONS_DEMANDE_RETRAIT.find(
      (action) => action === body.decision,
    );

    if (!decision) {
      throw new ApiError("Décision invalide", 400, "VALIDATION_ERROR");
    }

    if (typeof body.raison !== "string") {
      throw new ApiError("Raison invalide", 400, "VALIDATION_ERROR");
    }

    return decideMockCopyrightReport({
      reportId: Number(copyrightReportMatch[1]),
      adminId: admin.id,
      decision,
      raison: body.raison,
    } satisfies DecideCopyrightReportPayload & {
      reportId: number;
      adminId: number;
    });
  }

  if (method === "POST" && pathname === "/support/problem-reports") {
    const { submitMockProblemReport } = await import("./support");
    submitMockProblemReport(readJsonBody<ProblemReportPayload>(init));
    return undefined;
  }

  if (method === "POST" && pathname === "/support/copyright-reports") {
    const { submitMockCopyrightReport } = await import("./copyright");
    const formData = readFormDataBody(init);

    if (formData.get("certification") !== "true") {
      throw new ApiError(
        "La certification est obligatoire",
        400,
        "VALIDATION_ERROR",
      );
    }

    const proof = formData.get("preuve");

    submitMockCopyrightReport(
      {
        nomComplet: readRequiredFormString(formData, "nomComplet"),
        email: readRequiredFormString(formData, "email"),
        documentUrl: readRequiredFormString(formData, "documentUrl"),
        titreDocument: readRequiredFormString(formData, "titreDocument"),
        message: readRequiredFormString(formData, "message"),
        certification: true,
      },
      proof instanceof File ? proof : null,
    );

    return undefined;
  }

  if (method === "GET" && pathname === "/academic/tree") {
    return mockAcademic.facultes;
  }

  if (method === "GET" && pathname === "/users/me") {
    return requireMockSession();
  }

  if (method === "POST" && pathname === "/auth/2fa/challenge") {
    const { completeMockTwoFactorLogin } = await import("./two-factor");
    const { code } = readJsonBody<TwoFactorChallengePayload>(init);
    return openMockSession(completeMockTwoFactorLogin(code ?? ""));
  }

  if (pathname.startsWith("/auth/2fa/")) {
    const admin = requireMockAdmin();
    const {
      cancelMockTwoFactorSetup,
      createMockTwoFactorSetup,
      disableMockTwoFactor,
      getMockTwoFactorStatus,
      verifyMockTwoFactorSetup,
    } = await import("./two-factor");

    if (method === "POST" && pathname === "/auth/2fa/disable") {
      const payload = readJsonBody<AdminTwoFactorDisablePayload>(init);
      disableMockTwoFactor(
        admin.id,
        payload,
        isMockPassword(admin.id, payload.motDePasse),
      );
      return undefined;
    }

    if (method === "GET" && pathname === "/auth/2fa/status") {
      return getMockTwoFactorStatus(admin.id);
    }
    if (method === "POST" && pathname === "/auth/2fa/setup") {
      return createMockTwoFactorSetup(admin.id);
    }
    if (method === "DELETE" && pathname === "/auth/2fa/setup") {
      cancelMockTwoFactorSetup(admin.id);
      return undefined;
    }
    if (method === "POST" && pathname === "/auth/2fa/verify") {
      return verifyMockTwoFactorSetup(
        admin.id,
        readJsonBody<AdminTwoFactorVerifyPayload>(init),
      );
    }
  }

  if (method === "POST" && pathname === "/auth/login") {
    const user = checkMockCredentials(readJsonBody<LoginPayload>(init));
    const { startMockTwoFactorLogin } = await import("./two-factor");
    if (user.role === "admin" && startMockTwoFactorLogin(user.id)) {
      return { twoFactorRequired: true };
    }
    return openMockSession(user.id);
  }

  if (method === "POST" && pathname === "/auth/register") {
    const { getMockAdminSettings } = await import("./admin-settings");
    if (!getMockAdminSettings().registrationsEnabled) {
      throw new ApiError(
        "Les inscriptions sont temporairement fermées",
        403,
        "FORBIDDEN",
      );
    }
    return registerMock(readJsonBody<RegisterPayload>(init));
  }

  if (method === "PATCH" && pathname === "/users/me") {
    return updateMockProfile(readJsonBody<UpdateProfilePayload>(init));
  }

  if (method === "GET" && pathname === "/users/me/preferences") {
    return getMockUserPreferences();
  }

  if (method === "PATCH" && pathname === "/users/me/preferences") {
    return updateMockUserPreferences(
      readJsonBody<UpdateUserPreferencesPayload>(init),
    );
  }

  if (method === "POST" && pathname === "/users/me/avatar") {
    const formData = readFormDataBody(init);
    return updateMockAvatar(readRequiredFormFile(formData, "avatar"));
  }

  if (method === "POST" && pathname === "/auth/logout") {
    logoutMock();
    return undefined;
  }

  if (method === "POST" && pathname === "/auth/forgot-password") {
    return undefined;
  }

  if (method === "POST" && pathname === "/auth/reset-password") {
    const body = readJsonBody<{ token?: unknown }>(init);

    if (typeof body.token !== "string" || body.token === "expire") {
      throw new ApiError(
        "Ce lien de réinitialisation est invalide ou a expiré.",
        400,
        "VALIDATION_ERROR",
      );
    }

    return undefined;
  }

  if (method === "POST" && pathname === "/auth/change-password") {
    const body = readJsonBody<{ currentPassword: string; newPassword: string }>(
      init,
    );
    const { changeMockPassword } = await import("./users");
    changeMockPassword(body.currentPassword, body.newPassword);
    return undefined;
  }

  if (method === "DELETE" && pathname === "/users/me") {
    const { deleteMockAccount } = await import("./users");
    deleteMockAccount();
    return undefined;
  }

  if (method === "GET" && pathname === "/admin/stats") {
    requireMockAdmin();
    return getMockAdminStats(parseAdminStatsPeriod(searchParams.get("period")));
  }

  if (pathname === "/admin/settings") {
    requireMockAdmin();
    const { updateMockAdminSettings } = await import("./admin-settings");
    if (method === "PATCH") {
      return updateMockAdminSettings(
        readJsonBody<AdminSettingsUpdatePayload>(init),
      );
    }
  }

  if (method === "GET" && pathname === "/admin/audit") {
    requireMockAdmin();
    return listMockAudit(parseAuditSearchParams(searchParams));
  }

  if (method === "GET" && pathname === "/admin/users") {
    requireMockAdmin();
    return searchMockUsers(parseAdminUserSearchParams(searchParams));
  }

  const adminTwoFactorResetMatch = /^\/admin\/users\/(\d+)\/2fa\/reset$/.exec(
    pathname,
  );

  if (method === "POST" && adminTwoFactorResetMatch) {
    resetMockAdminUserTwoFactor(
      Number(adminTwoFactorResetMatch[1]),
      readJsonBody<{ raison?: unknown }>(init).raison,
    );
    return undefined;
  }

  const adminUserMatch = /^\/admin\/users\/(\d+)$/.exec(pathname);

  if (method === "GET" && adminUserMatch) {
    requireMockAdmin();
    return getMockAdminUser(Number(adminUserMatch[1]));
  }

  if (method === "PATCH" && adminUserMatch) {
    requireMockAdmin();
    return updateMockAdminUser(
      Number(adminUserMatch[1]),
      readJsonBody<AdminUserUpdatePayload>(init),
    );
  }

  if (method === "GET" && pathname === "/admin/documents") {
    requireMockAdmin();
    return searchMockAdminDocuments(parseAdminSearchParams(searchParams));
  }

  if (method === "GET" && pathname === "/admin/academic/tree") {
    requireMockAdmin();
    return getMockAdminAcademicTree();
  }

  if (method === "POST" && pathname === "/admin/academic/facultes") {
    requireMockAdmin();
    return createMockAdminFaculte(
      readJsonBody<AdminFaculteCreatePayload>(init),
    );
  }

  if (
    method === "POST" &&
    pathname === "/admin/academic/facultes/bulk-delete"
  ) {
    requireMockAdmin();
    return bulkDeleteMockAdminFacultes(
      readJsonBody<AdminFaculteBulkDeletePayload>(init),
    );
  }

  const adminFaculteFilieresMatch =
    /^\/admin\/academic\/facultes\/(\d+)\/filieres$/.exec(pathname);

  if (method === "POST" && adminFaculteFilieresMatch) {
    requireMockAdmin();
    return createMockAdminFiliere(
      Number(adminFaculteFilieresMatch[1]),
      readJsonBody<AdminFiliereCreatePayload>(init),
    );
  }

  const adminFaculteMatch = /^\/admin\/academic\/facultes\/(\d+)$/.exec(
    pathname,
  );

  if (method === "PATCH" && adminFaculteMatch) {
    requireMockAdmin();
    return updateMockAdminFaculte(
      Number(adminFaculteMatch[1]),
      readJsonBody<AdminFaculteUpdatePayload>(init),
    );
  }

  if (method === "DELETE" && adminFaculteMatch) {
    requireMockAdmin();
    deleteMockAdminFaculte(Number(adminFaculteMatch[1]));
    return undefined;
  }

  const adminFiliereNiveauxMatch =
    /^\/admin\/academic\/filieres\/(\d+)\/niveaux$/.exec(pathname);

  if (method === "POST" && adminFiliereNiveauxMatch) {
    requireMockAdmin();
    return createMockAdminNiveau(
      Number(adminFiliereNiveauxMatch[1]),
      readJsonBody<AdminNiveauCreatePayload>(init),
    );
  }

  const adminFiliereMatch = /^\/admin\/academic\/filieres\/(\d+)$/.exec(
    pathname,
  );

  if (method === "PATCH" && adminFiliereMatch) {
    requireMockAdmin();
    return updateMockAdminFiliere(
      Number(adminFiliereMatch[1]),
      readJsonBody<AdminFiliereUpdatePayload>(init),
    );
  }

  if (method === "DELETE" && adminFiliereMatch) {
    requireMockAdmin();
    deleteMockAdminFiliere(Number(adminFiliereMatch[1]));
    return undefined;
  }

  const adminNiveauSemestresMatch =
    /^\/admin\/academic\/niveaux\/(\d+)\/semestres$/.exec(pathname);

  if (method === "POST" && adminNiveauSemestresMatch) {
    requireMockAdmin();
    return createMockAdminSemestre(
      Number(adminNiveauSemestresMatch[1]),
      readJsonBody<AdminSemestreCreatePayload>(init),
    );
  }

  const adminNiveauMatch = /^\/admin\/academic\/niveaux\/(\d+)$/.exec(pathname);

  if (method === "PATCH" && adminNiveauMatch) {
    requireMockAdmin();
    return updateMockAdminNiveau(
      Number(adminNiveauMatch[1]),
      readJsonBody<AdminNiveauUpdatePayload>(init),
    );
  }

  if (method === "DELETE" && adminNiveauMatch) {
    requireMockAdmin();
    deleteMockAdminNiveau(Number(adminNiveauMatch[1]));
    return undefined;
  }

  const adminSemestreUesMatch =
    /^\/admin\/academic\/semestres\/(\d+)\/ues$/.exec(pathname);

  if (method === "POST" && adminSemestreUesMatch) {
    requireMockAdmin();
    return createMockAdminUe(
      Number(adminSemestreUesMatch[1]),
      readJsonBody<AdminUeCreatePayload>(init),
    );
  }

  const adminSemestreMatch = /^\/admin\/academic\/semestres\/(\d+)$/.exec(
    pathname,
  );

  if (method === "PATCH" && adminSemestreMatch) {
    requireMockAdmin();
    return updateMockAdminSemestre(
      Number(adminSemestreMatch[1]),
      readJsonBody<AdminSemestreUpdatePayload>(init),
    );
  }

  if (method === "DELETE" && adminSemestreMatch) {
    requireMockAdmin();
    deleteMockAdminSemestre(Number(adminSemestreMatch[1]));
    return undefined;
  }

  const adminUeMatch = /^\/admin\/academic\/ues\/(\d+)$/.exec(pathname);

  if (method === "PATCH" && adminUeMatch) {
    requireMockAdmin();
    return updateMockAdminUe(
      Number(adminUeMatch[1]),
      readJsonBody<AdminUeUpdatePayload>(init),
    );
  }

  if (method === "DELETE" && adminUeMatch) {
    requireMockAdmin();
    deleteMockAdminUe(Number(adminUeMatch[1]));
    return undefined;
  }

  const publicUserDocumentsMatch = /^\/users\/(\d+)\/documents$/.exec(pathname);

  if (method === "GET" && publicUserDocumentsMatch) {
    const userId = Number(publicUserDocumentsMatch[1]);

    if (!getMockPublicUserProfile(userId)) {
      throw new ApiError("Utilisateur introuvable", 404, "NOT_FOUND");
    }

    return listMockPublicDocumentsByUploader(
      userId,
      readNumber(searchParams.get("page")) ?? 1,
      readNumber(searchParams.get("pageSize")) ?? 20,
    );
  }

  const publicUserMatch = /^\/users\/(\d+)$/.exec(pathname);

  if (method === "GET" && publicUserMatch) {
    const profile = getMockPublicUserProfile(Number(publicUserMatch[1]));

    if (!profile) {
      throw new ApiError("Utilisateur introuvable", 404, "NOT_FOUND");
    }

    return profile;
  }

  if (method === "GET" && pathname === "/documents") {
    return searchMockDocuments(parseSearchParams(searchParams));
  }

  if (method === "POST" && pathname === "/documents") {
    const uploader = requireMockSession();
    const formData = readFormDataBody(init);
    const titre = readRequiredFormString(formData, "titre");
    const rawType = readRequiredFormString(formData, "type");

    if (!TYPES_DOCUMENT.includes(rawType as TypeDocument)) {
      throw new ApiError("Type de document invalide", 400, "VALIDATION_ERROR");
    }

    const ueId = readRequiredFormNumber(formData, "ueId");

    if (!getUeContext(ueId)) {
      throw new ApiError("UE introuvable", 400, "VALIDATION_ERROR");
    }

    const anneeAcademique = readRequiredFormString(formData, "anneeAcademique");

    if (formData.get("certification") !== "true") {
      throw new ApiError(
        "La certification est obligatoire",
        400,
        "VALIDATION_ERROR",
      );
    }

    const fichier = formData.get("fichier");

    if (!(fichier instanceof File)) {
      throw new ApiError("Fichier manquant", 400, "VALIDATION_ERROR");
    }

    const { getMockAdminSettings } = await import("./admin-settings");
    const settings = getMockAdminSettings();
    if (fichier.size > settings.maxUploadSizeMb * 1024 * 1024) {
      throw new ApiError(
        `Le fichier dépasse la taille maximale de ${settings.maxUploadSizeMb} Mo`,
        413,
        "PAYLOAD_TOO_LARGE",
      );
    }

    const format = getDocumentFormat(fichier);
    if (!format || !settings.allowedFormats.includes(format)) {
      throw new ApiError(
        "Format de fichier non accepté",
        400,
        "VALIDATION_ERROR",
      );
    }

    const nbPages = readOptionalFormNumber(formData, "nbPages");

    const created = createMockDocument({
      titre,
      type: rawType as TypeDocument,
      ueId,
      anneeAcademique,
      nbPages,
      fichier,
      uploader,
    });
    if (!settings.manualDocumentValidation) created.statut = "valide";
    return created;
  }

  if (method === "GET" && pathname === "/documents/mine") {
    return listMockDocumentsByUploader(
      requireMockSession().id,
      readNumber(searchParams.get("page")) ?? 1,
      readNumber(searchParams.get("pageSize")) ?? 20,
    );
  }

  if (method === "GET" && pathname === "/documents/favorites") {
    requireMockSession();
    return listMockFavoriteDocuments(
      readNumber(searchParams.get("page")) ?? 1,
      readNumber(searchParams.get("pageSize")) ?? 20,
    );
  }

  const favoriteMatch = /^\/documents\/(\d+)\/favorite$/.exec(pathname);

  if ((method === "POST" || method === "DELETE") && favoriteMatch) {
    requireMockSession();
    const updated = setMockFavorite(
      Number(favoriteMatch[1]),
      method === "POST",
    );

    if (!updated) {
      throw new ApiError("Document introuvable", 404, "NOT_FOUND");
    }

    return undefined;
  }

  const reactionMatch = /^\/documents\/(\d+)\/reaction$/.exec(pathname);

  if (method === "PUT" && reactionMatch) {
    requireMockSession();
    let body: { valeur?: unknown } = {};

    try {
      body = init?.body ? JSON.parse(String(init.body)) : {};
    } catch {
      throw new ApiError("Corps de requête invalide", 400, "VALIDATION_ERROR");
    }

    const valeur = body.valeur;

    if (
      valeur !== null &&
      (typeof valeur !== "string" ||
        !VOTES_DOCUMENT.includes(valeur as VoteDocument))
    ) {
      throw new ApiError("Réaction invalide", 400, "VALIDATION_ERROR");
    }

    const reaction = setMockReaction(
      Number(reactionMatch[1]),
      valeur as VoteDocument | null,
    );

    if (!reaction) {
      throw new ApiError("Document introuvable", 404, "NOT_FOUND");
    }

    return reaction;
  }

  const reportMatch = /^\/documents\/(\d+)\/report$/.exec(pathname);

  if (method === "POST" && reportMatch) {
    const user = requireMockSession();
    const documentId = Number(reportMatch[1]);
    const targetDocument = getMockDocument(documentId);

    if (!targetDocument) {
      throw new ApiError("Document introuvable", 404, "NOT_FOUND");
    }

    if (targetDocument.uploader.id === user.id) {
      throw new ApiError(
        "Tu ne peux pas signaler ton propre document",
        403,
        "FORBIDDEN",
      );
    }

    const body = readJsonBody<{
      motif?: unknown;
      commentaire?: unknown;
    }>(init);

    if (
      typeof body.motif !== "string" ||
      !MOTIFS_SIGNALEMENT.includes(body.motif as MotifSignalement)
    ) {
      throw new ApiError(
        "Motif de signalement invalide",
        400,
        "VALIDATION_ERROR",
      );
    }

    if (
      body.commentaire !== undefined &&
      typeof body.commentaire !== "string"
    ) {
      throw new ApiError("Commentaire invalide", 400, "VALIDATION_ERROR");
    }

    const payload: ReportDocumentPayload = {
      motif: body.motif as MotifSignalement,
      commentaire: body.commentaire,
    };

    return createMockReport({
      documentId,
      signaleurId: user.id,
      payload,
    });
  }

  if (method === "GET" && pathname === "/reports") {
    requireMockModerator();
    return listMockReports(parseReportSearchParams(searchParams));
  }

  const reportDetailMatch = /^\/reports\/(\d+)$/.exec(pathname);

  if (method === "GET" && reportDetailMatch) {
    requireMockModerator();
    return getMockReport(Number(reportDetailMatch[1]));
  }

  if (method === "PATCH" && reportDetailMatch) {
    const moderator = requireMockModerator();
    const body = readJsonBody<{ statut?: unknown; raison?: unknown }>(init);

    if (body.statut !== "rejete") {
      throw new ApiError(
        "Seul le statut « rejete » est accepté",
        400,
        "VALIDATION_ERROR",
      );
    }

    if (typeof body.raison !== "string") {
      throw new ApiError("Raison invalide", 400, "VALIDATION_ERROR");
    }

    return rejectMockReport({
      moderatorId: moderator.id,
      reportId: Number(reportDetailMatch[1]),
      raison: body.raison,
    });
  }

  if (method === "GET" && pathname === "/notifications") {
    return listMockNotifications(
      requireMockSession().id,
      readNumber(searchParams.get("page")) ?? 1,
      readNumber(searchParams.get("pageSize")) ?? 20,
    );
  }

  if (method === "GET" && pathname === "/notifications/unread-count") {
    return { count: countMockUnread(requireMockSession().id) };
  }

  if (method === "POST" && pathname === "/notifications/read-all") {
    markAllMockNotificationsRead(requireMockSession().id);
    return undefined;
  }

  const notificationReadMatch = /^\/notifications\/(\d+)\/read$/.exec(pathname);

  if (method === "POST" && notificationReadMatch) {
    const user = requireMockSession();

    if (!markMockNotificationRead(Number(notificationReadMatch[1]), user.id)) {
      throw new ApiError("Notification introuvable", 404, "NOT_FOUND");
    }

    return undefined;
  }

  if (method === "GET" && pathname === "/moderation/documents") {
    requireMockModerator();
    return listMockPendingDocuments(
      readNumber(searchParams.get("page")) ?? 1,
      readNumber(searchParams.get("pageSize")) ?? 10,
    );
  }

  const pendingDecisionMatch =
    /^\/moderation\/documents\/(\d+)\/decision$/.exec(pathname);

  if (method === "POST" && pendingDecisionMatch) {
    const moderator = requireMockModerator();
    const body = readJsonBody<{ decision?: unknown; raison?: unknown }>(init);

    return decideMockPendingDocument({
      documentId: Number(pendingDecisionMatch[1]),
      moderator,
      decision: body.decision,
      raison: body.raison,
    });
  }

  if (method === "POST" && pathname === "/moderation/actions") {
    const moderator = requireMockModerator();
    const body = readJsonBody<{
      reportId?: unknown;
      action?: unknown;
      raison?: unknown;
    }>(init);

    if (
      typeof body.reportId !== "number" ||
      !Number.isInteger(body.reportId) ||
      body.reportId <= 0
    ) {
      throw new ApiError(
        "Identifiant de signalement invalide",
        400,
        "VALIDATION_ERROR",
      );
    }

    if (
      typeof body.action !== "string" ||
      !ACTIONS_MODERATION.includes(body.action as ActionModeration) ||
      body.action === "valider"
    ) {
      throw new ApiError(
        "Action de modération invalide",
        400,
        "VALIDATION_ERROR",
      );
    }

    if (typeof body.raison !== "string") {
      throw new ApiError("Raison invalide", 400, "VALIDATION_ERROR");
    }

    return applyMockModerationAction({
      moderatorId: moderator.id,
      reportId: body.reportId,
      action: body.action as Exclude<ActionModeration, "valider">,
      raison: body.raison,
    });
  }

  const downloadMatch = /^\/documents\/(\d+)\/download$/.exec(pathname);

  if (method === "POST" && downloadMatch) {
    requireMockSession();
    const url = recordMockDownload(Number(downloadMatch[1]));

    if (!url) {
      throw new ApiError("Document introuvable", 404, "NOT_FOUND");
    }

    return { url };
  }

  const detailMatch = /^\/documents\/(\d+)$/.exec(pathname);

  if (method === "GET" && detailMatch) {
    const document = getMockDocument(Number(detailMatch[1]));

    if (!document) {
      throw new ApiError("Document introuvable", 404, "NOT_FOUND");
    }

    return document;
  }

  if (method === "PATCH" && detailMatch) {
    const user = requireMockSession();
    const documentId = Number(detailMatch[1]);
    const existing = getMockDocument(documentId);

    if (!existing) {
      throw new ApiError("Document introuvable", 404, "NOT_FOUND");
    }

    if (existing.uploader.id !== user.id && user.role !== "admin") {
      throw new ApiError(
        "Tu ne peux modifier que tes propres documents",
        403,
        "FORBIDDEN",
      );
    }

    const body = readJsonBody<Record<string, unknown>>(init);
    const payload: DocumentUpdatePayload = {};

    if (body.titre !== undefined) {
      if (
        typeof body.titre !== "string" ||
        body.titre.trim() === "" ||
        body.titre.trim().length > 160
      ) {
        throw new ApiError("Titre invalide", 400, "VALIDATION_ERROR");
      }
      payload.titre = body.titre.trim();
    }

    if (body.description !== undefined) {
      if (
        body.description !== null &&
        (typeof body.description !== "string" ||
          body.description.trim().length > 1000)
      ) {
        throw new ApiError("Description invalide", 400, "VALIDATION_ERROR");
      }
      payload.description =
        body.description === null ? null : body.description.trim() || null;
    }

    if (body.type !== undefined) {
      if (
        typeof body.type !== "string" ||
        !TYPES_DOCUMENT.includes(body.type as TypeDocument)
      ) {
        throw new ApiError(
          "Type de document invalide",
          400,
          "VALIDATION_ERROR",
        );
      }
      payload.type = body.type as TypeDocument;
    }

    if (body.ueId !== undefined) {
      if (
        typeof body.ueId !== "number" ||
        !Number.isInteger(body.ueId) ||
        body.ueId <= 0 ||
        !getUeContext(body.ueId)
      ) {
        throw new ApiError("UE invalide", 400, "VALIDATION_ERROR");
      }
      payload.ueId = body.ueId;
    }

    if (body.anneeAcademique !== undefined) {
      if (
        typeof body.anneeAcademique !== "string" ||
        body.anneeAcademique.trim() === ""
      ) {
        throw new ApiError(
          "Année académique invalide",
          400,
          "VALIDATION_ERROR",
        );
      }
      payload.anneeAcademique = body.anneeAcademique.trim();
    }

    const updated = updateMockDocument(documentId, payload);

    if (!updated) {
      throw new ApiError("Document introuvable", 404, "NOT_FOUND");
    }

    return updated;
  }

  if (method === "DELETE" && detailMatch) {
    const user = requireMockSession();
    const documentId = Number(detailMatch[1]);
    const existing = getMockDocument(documentId);

    if (!existing) {
      throw new ApiError("Document introuvable", 404, "NOT_FOUND");
    }

    if (existing.uploader.id !== user.id && user.role !== "admin") {
      throw new ApiError(
        "Tu ne peux supprimer que tes propres documents",
        403,
        "FORBIDDEN",
      );
    }

    deleteMockDocument(documentId);
    removeMockReportsForDocument(documentId);
    return undefined;
  }

  throw new ApiError(
    `Endpoint mock non implémenté : ${method} ${pathname}`,
    501,
    "NOT_IMPLEMENTED",
  );
}
