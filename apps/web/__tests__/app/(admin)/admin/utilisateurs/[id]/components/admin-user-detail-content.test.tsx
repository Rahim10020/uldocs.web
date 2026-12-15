// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { facultyTreeFixture, userFixture } from "@/__tests__/helpers/fixtures";
import { AdminUserDetailContent } from "@/app/(admin)/admin/utilisateurs/[id]/components/admin-user-detail-content";
import { useAcademicTree } from "@/hooks/use-academic-tree";
import { useAdminUser } from "@/hooks/use-admin-user";
import {
  useAdminUserTwoFactorReset,
  useAdminUserUpdate,
} from "@/hooks/use-admin-user-update";
import { useSession } from "@/hooks/use-session";

vi.mock("@/hooks/use-admin-user", () => ({ useAdminUser: vi.fn() }));
vi.mock("@/hooks/use-admin-user-update", () => ({
  useAdminUserUpdate: vi.fn(),
  useAdminUserTwoFactorReset: vi.fn(),
}));
vi.mock("@/hooks/use-academic-tree", () => ({ useAcademicTree: vi.fn() }));
vi.mock("@/hooks/use-session", () => ({ useSession: vi.fn() }));

const mockedUser = vi.mocked(useAdminUser);
const mockedUpdate = vi.mocked(useAdminUserUpdate);
const mockedReset = vi.mocked(useAdminUserTwoFactorReset);
const mockedTree = vi.mocked(useAcademicTree);
const mockedSession = vi.mocked(useSession);
const refetch = vi.fn();

describe("AdminUserDetailContent", () => {
  beforeEach(() => {
    refetch.mockReset();
    mockedUser.mockReset();
    mockedUpdate.mockReset();
    mockedTree.mockReset();
    mockedSession.mockReset();
    mockedTree.mockReturnValue({
      data: [facultyTreeFixture()],
    } as unknown as ReturnType<typeof useAcademicTree>);
    mockedSession.mockReturnValue({
      user: userFixture({ role: "admin", id: 99 }),
    } as unknown as ReturnType<typeof useSession>);
    mockedUpdate.mockReturnValue({
      mutateAsync: vi.fn(),
      isPending: false,
      error: null,
    } as unknown as ReturnType<typeof useAdminUserUpdate>);
    mockedReset.mockReturnValue({
      mutateAsync: vi.fn(),
      reset: vi.fn(),
      isPending: false,
      error: null,
    } as unknown as ReturnType<typeof useAdminUserTwoFactorReset>);
  });

  it("affiche le skeleton pendant le chargement", () => {
    mockedUser.mockReturnValue({
      data: undefined,
      isPending: true,
      isError: false,
      refetch,
    } as unknown as ReturnType<typeof useAdminUser>);
    render(<AdminUserDetailContent userId={1} />);
    expect(
      screen.getByRole("main", { name: "Chargement de la fiche utilisateur" }),
    ).toBeInTheDocument();
  });

  it("affiche une fiche indisponible avec réessai", () => {
    mockedUser.mockReturnValue({
      data: undefined,
      isPending: false,
      isError: true,
      error: new Error("Erreur API"),
      refetch,
    } as unknown as ReturnType<typeof useAdminUser>);
    render(<AdminUserDetailContent userId={1} />);
    expect(screen.getByText("Fiche indisponible")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Réessayer" }),
    ).toBeInTheDocument();
  });

  it("affiche la fiche utilisateur", () => {
    mockedUser.mockReturnValue({
      data: {
        utilisateur: userFixture(),
        statistiques: {
          nbDocuments: 3,
          nbTelechargements: 20,
          nbVues: 40,
          points: 42,
        },
        historiqueModeration: [],
        documentsRecents: [],
      },
      isPending: false,
      isError: false,
      refetch,
    } as unknown as ReturnType<typeof useAdminUser>);

    render(<AdminUserDetailContent userId={1} />);
    expect(screen.getAllByText("Aminata Diop").length).toBeGreaterThan(0);
  });

  function showUser(
    user: ReturnType<typeof userFixture>,
    deuxFacteursActive: boolean,
  ) {
    mockedUser.mockReturnValue({
      data: {
        utilisateur: { ...user, nbDocumentsUploades: 0 },
        statistiques: {
          documents: 0,
          telechargements: 0,
          signalementsRecus: 0,
        },
        historiqueModeration: [],
        documentsRecents: [],
        deuxFacteursActive,
      },
      isPending: false,
      isError: false,
      refetch,
    } as unknown as ReturnType<typeof useAdminUser>);
    render(<AdminUserDetailContent userId={user.id} />);
  }

  it("propose de réinitialiser la 2FA d'un autre administrateur", () => {
    showUser(userFixture({ id: 7, role: "admin" }), true);

    const reset = screen.getByRole("button", { name: /Réinitialiser la 2FA/ });
    expect(reset).toBeEnabled();
    // Les autres actions restent verrouillées sur un compte administrateur.
    expect(screen.getByRole("button", { name: /^Suspendre$/ })).toBeDisabled();
  });

  it("ne propose pas la réinitialisation sans 2FA active", () => {
    showUser(userFixture({ id: 7, role: "admin" }), false);
    expect(
      screen.queryByRole("button", { name: /Réinitialiser la 2FA/ }),
    ).not.toBeInTheDocument();
  });

  it("ne propose pas la réinitialisation sur son propre compte", () => {
    showUser(userFixture({ id: 99, role: "admin" }), true);
    expect(
      screen.queryByRole("button", { name: /Réinitialiser la 2FA/ }),
    ).not.toBeInTheDocument();
  });
});
