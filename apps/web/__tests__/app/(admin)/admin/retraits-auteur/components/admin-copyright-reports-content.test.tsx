// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AdminCopyrightReportsContent } from "@/app/(admin)/admin/retraits-auteur/components/admin-copyright-reports-content";
import { useAdminCopyrightReports } from "@/hooks/use-admin-copyright-reports";

vi.mock("@/hooks/use-admin-copyright-reports", () => ({
  useAdminCopyrightReports: vi.fn(),
}));

const mockedUseReports = vi.mocked(useAdminCopyrightReports);
const refetch = vi.fn();

function reportFixture() {
  return {
    id: 9,
    titreDocument: "Mémoire de droit",
    nomComplet: "Fatou Sall",
    email: "fatou@example.test",
    documentUrl: "https://example.test/document/9",
    preuveNom: "preuve.pdf",
    dateSoumission: "2026-01-10T10:00:00.000Z",
    statut: "en_attente" as const,
  };
}

describe("AdminCopyrightReportsContent", () => {
  beforeEach(() => {
    refetch.mockReset();
    mockedUseReports.mockReset();
  });

  it("affiche une erreur et permet de réessayer", async () => {
    mockedUseReports.mockReturnValue({
      data: undefined,
      isPending: false,
      isError: true,
      isFetching: false,
      refetch,
    } as unknown as ReturnType<typeof useAdminCopyrightReports>);

    const user = userEvent.setup();
    render(<AdminCopyrightReportsContent />);

    expect(
      screen.getByText("Impossible de charger les demandes de retrait."),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Réessayer" }));
    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it("affiche l'état vide", () => {
    mockedUseReports.mockReturnValue({
      data: { data: [], total: 0, page: 1, pageSize: 10 },
      isPending: false,
      isError: false,
      isFetching: false,
      refetch,
    } as unknown as ReturnType<typeof useAdminCopyrightReports>);

    render(<AdminCopyrightReportsContent />);
    expect(screen.getByText("Aucune demande de retrait")).toBeInTheDocument();
  });

  it("affiche une demande et permet de changer le filtre", async () => {
    mockedUseReports.mockImplementation(
      (params) =>
        ({
          data: {
            data: params.statut === "refusee" ? [] : [reportFixture()],
            total: params.statut === "refusee" ? 0 : 1,
            page: 1,
            pageSize: 10,
          },
          isPending: false,
          isError: false,
          isFetching: false,
          refetch,
        }) as unknown as ReturnType<typeof useAdminCopyrightReports>,
    );

    const user = userEvent.setup();
    render(<AdminCopyrightReportsContent />);

    expect(screen.getByText("Mémoire de droit")).toBeInTheDocument();
    expect(screen.getByText(/Demande de Fatou Sall/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Refusée" }));
    expect(screen.getByText("Aucune demande de retrait")).toBeInTheDocument();
  });
});
