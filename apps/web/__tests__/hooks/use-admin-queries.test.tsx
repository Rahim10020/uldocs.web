// @vitest-environment jsdom
import { waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  documentListItemFixture,
  userFixture,
} from "@/__tests__/helpers/fixtures";
import { renderHookWithProviders } from "@/__tests__/helpers/render";
import { useAdminAudit } from "@/hooks/use-admin-audit";
import {
  useAdminCopyrightReport,
  useAdminCopyrightReports,
} from "@/hooks/use-admin-copyright-reports";
import { useAdminDocuments, useAdminUsers } from "@/hooks/use-admin-search";
import { useAdminSettings } from "@/hooks/use-admin-settings";
import { useAdminStats } from "@/hooks/use-admin-stats";
import { useAdminUser } from "@/hooks/use-admin-user";

vi.mock("@/lib/api/admin", () => ({
  getAdminStats: vi.fn(),
  getAdminUser: vi.fn(),
  listAudit: vi.fn(),
  listAdminUsers: vi.fn(),
  listAdminDocuments: vi.fn(),
}));
vi.mock("@/lib/api/admin-copyright-reports", () => ({
  listAdminCopyrightReports: vi.fn(),
  getAdminCopyrightReport: vi.fn(),
  decideAdminCopyrightReport: vi.fn(),
}));
vi.mock("@/lib/api/admin-settings", () => ({
  getAdminSettings: vi.fn(),
  updateAdminSettings: vi.fn(),
}));

import {
  getAdminStats,
  getAdminUser,
  listAdminDocuments,
  listAdminUsers,
  listAudit,
} from "@/lib/api/admin";
import {
  getAdminCopyrightReport,
  listAdminCopyrightReports,
} from "@/lib/api/admin-copyright-reports";
import { getAdminSettings } from "@/lib/api/admin-settings";

const mockedGetStats = vi.mocked(getAdminStats);
const mockedGetUser = vi.mocked(getAdminUser);
const mockedListAudit = vi.mocked(listAudit);
const mockedListUsers = vi.mocked(listAdminUsers);
const mockedListDocuments = vi.mocked(listAdminDocuments);
const mockedListReports = vi.mocked(listAdminCopyrightReports);
const mockedGetReport = vi.mocked(getAdminCopyrightReport);
const mockedGetSettings = vi.mocked(getAdminSettings);

describe("hooks admin queries", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("charge les statistiques pour la période demandée", async () => {
    const stats = {
      utilisateurs: { total: 10, actifs: 8, nouveauxCetteSemaine: 2 },
      documents: { total: 5, nouveauxCetteSemaine: 1 },
      telechargements: { total: 20, cetteSemaine: 4 },
      signalements: { enAttente: 2 },
      evolution: [],
    };
    mockedGetStats.mockResolvedValue(stats);

    const { result } = renderHookWithProviders(() => useAdminStats("30d"));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockedGetStats).toHaveBeenCalledWith("30d");
  });

  it("charge la fiche utilisateur et désactive la recherche vide", async () => {
    mockedGetUser.mockResolvedValue({
      utilisateur: { ...userFixture(), nbDocumentsUploades: 3 },
      statistiques: {
        documents: 3,
        telechargements: 20,
        signalementsRecus: 1,
      },
      historiqueModeration: [],
      documentsRecents: [],
      deuxFacteursActive: false,
    });

    const { result } = renderHookWithProviders(() => useAdminUser(1));
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockedGetUser).toHaveBeenCalledWith(1);

    mockedListUsers.mockResolvedValue({
      data: [],
      total: 0,
      page: 1,
      pageSize: 20,
    });
    const search = renderHookWithProviders(() =>
      useAdminUsers({ q: "" }, { enabled: false }),
    );
    expect(search.result.current.fetchStatus).toBe("idle");
  });

  it("charge audit, documents admin et retraits", async () => {
    mockedListAudit.mockResolvedValue({
      data: [],
      total: 0,
      page: 1,
      pageSize: 8,
    });
    mockedListDocuments.mockResolvedValue({
      data: [documentListItemFixture()],
      total: 1,
      page: 1,
      pageSize: 5,
    });
    mockedListReports.mockResolvedValue({
      data: [],
      total: 0,
      page: 1,
      pageSize: 10,
    });
    mockedGetReport.mockResolvedValue({
      id: 9,
      titreDocument: "Mémoire",
      nomComplet: "Fatou",
      email: "fatou@example.test",
      documentUrl: "https://example.test/9",
      preuveUrl: "https://example.test/preuve.pdf",
      preuveNom: "preuve.pdf",
      dateSoumission: "2026-01-10T10:00:00.000Z",
      statut: "en_attente",
      message: "Atteinte aux droits",
      certification: true,
      traitePar: null,
      dateTraitement: null,
      decision: null,
      raisonDecision: null,
    });

    const audit = renderHookWithProviders(() =>
      useAdminAudit({ period: "30d", page: 1, pageSize: 8 }),
    );
    const documents = renderHookWithProviders(() =>
      useAdminDocuments({ q: "algèbre", page: 1, pageSize: 5 }),
    );
    const reports = renderHookWithProviders(() =>
      useAdminCopyrightReports({ page: 1, pageSize: 10 }),
    );
    const report = renderHookWithProviders(() => useAdminCopyrightReport(9));

    await waitFor(() => {
      expect(audit.result.current.isSuccess).toBe(true);
      expect(documents.result.current.isSuccess).toBe(true);
      expect(reports.result.current.isSuccess).toBe(true);
      expect(report.result.current.isSuccess).toBe(true);
    });
  });

  it("charge les paramètres admin", async () => {
    mockedGetSettings.mockResolvedValue({
      contactName: "Support UL",
      contactEmail: "support@ul.edu",
      maxUploadSizeMb: 20,
      allowedFormats: ["pdf", "docx", "pptx", "image"],
      registrationsEnabled: true,
      maintenanceMode: false,
      manualDocumentValidation: true,
      adminNotifications: {
        newReports: true,
        newDocuments: true,
        userRegistrations: false,
      },
    });

    const { result } = renderHookWithProviders(() => useAdminSettings());
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mockedGetSettings).toHaveBeenCalledTimes(1);
  });
});
