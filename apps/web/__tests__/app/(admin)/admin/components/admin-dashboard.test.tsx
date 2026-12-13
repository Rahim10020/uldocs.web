// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AdminDashboard } from "@/app/(admin)/admin/components/admin-dashboard";
import { useAdminStats } from "@/hooks/use-admin-stats";

vi.mock("@/hooks/use-admin-stats", () => ({
  useAdminStats: vi.fn(),
}));

vi.mock("@/app/(admin)/admin/components/admin-recent-activity", () => ({
  AdminRecentActivity: () => <div>Activité récente</div>,
}));

const mockedUseAdminStats = vi.mocked(useAdminStats);
const refetch = vi.fn();

function statsFixture() {
  return {
    utilisateurs: { total: 150, actifs: 132 },
    documents: { total: 45, nouveauxCetteSemaine: 3 },
    telechargements: { total: 780, cetteSemaine: 60 },
    signalements: { enAttente: 2 },
    evolution: [
      {
        date: "2026-01-01",
        utilisateurs: 100,
        documents: 40,
        telechargements: 700,
      },
    ],
  };
}

describe("AdminDashboard", () => {
  beforeEach(() => {
    refetch.mockReset();
    mockedUseAdminStats.mockReset();
  });

  it("affiche le chargement puis les statistiques", () => {
    mockedUseAdminStats
      .mockReturnValueOnce({
        data: undefined,
        isPending: true,
        isError: false,
        refetch,
      } as unknown as ReturnType<typeof useAdminStats>)
      .mockReturnValue({
        data: statsFixture(),
        isPending: false,
        isError: false,
        refetch,
      } as unknown as ReturnType<typeof useAdminStats>);

    const { rerender } = render(<AdminDashboard />);
    expect(screen.getByText("Tableau de bord")).toBeInTheDocument();

    rerender(<AdminDashboard />);
    expect(screen.getByText("150")).toBeInTheDocument();
    expect(screen.getByText("132 comptes actifs")).toBeInTheDocument();
    expect(screen.getByText("+3 cette semaine")).toBeInTheDocument();
    expect(screen.getByText("Activité récente")).toBeInTheDocument();
  });

  it("affiche l'erreur et permet de réessayer", async () => {
    mockedUseAdminStats.mockReturnValue({
      data: undefined,
      isPending: false,
      isError: true,
      refetch,
    } as unknown as ReturnType<typeof useAdminStats>);

    const user = userEvent.setup();
    render(<AdminDashboard />);

    expect(
      screen.getByText(
        "Impossible de charger les statistiques pour le moment.",
      ),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Réessayer" }));
    expect(refetch).toHaveBeenCalledTimes(1);
  });
});
