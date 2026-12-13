// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  adminSettingsFixture,
  userFixture,
} from "@/__tests__/helpers/fixtures";
import { renderWithProviders } from "@/__tests__/helpers/render";
import { AdminSettingsContent } from "@/app/(admin)/admin/parametres/components/admin-settings-content";
import {
  useAdminSettings,
  useUpdateAdminSettings,
} from "@/hooks/use-admin-settings";
import { useSession } from "@/hooks/use-session";

vi.mock("@/hooks/use-admin-settings", () => ({
  useAdminSettings: vi.fn(),
  useUpdateAdminSettings: vi.fn(),
}));
vi.mock("@/hooks/use-session", () => ({ useSession: vi.fn() }));
vi.mock(
  "@/app/(admin)/admin/parametres/components/admin-two-factor-setup",
  () => ({
    AdminTwoFactorSetup: () => <div>Configuration 2FA</div>,
  }),
);
vi.mock("@/app/(admin)/components/admin-page-guard", () => ({
  AdminPageGuard: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));

const mockedSettings = vi.mocked(useAdminSettings);
const mockedUpdate = vi.mocked(useUpdateAdminSettings);
const mockedSession = vi.mocked(useSession);

describe("AdminSettingsContent", () => {
  beforeEach(() => {
    mockedSettings.mockReset();
    mockedUpdate.mockReset();
    mockedSession.mockReset();
    mockedSession.mockReturnValue({
      user: userFixture({ role: "admin" }),
    } as ReturnType<typeof useSession>);
  });

  it("affiche le chargement", () => {
    mockedSettings.mockReturnValue({
      data: undefined,
      isPending: true,
    } as unknown as ReturnType<typeof useAdminSettings>);
    mockedUpdate.mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
      isError: false,
      isSuccess: false,
    } as unknown as ReturnType<typeof useUpdateAdminSettings>);

    renderWithProviders(<AdminSettingsContent />);
    expect(
      screen.getByRole("heading", { name: "Paramètres" }),
    ).toBeInTheDocument();
  });

  it("affiche les sections et permet d'ouvrir les notifications", async () => {
    mockedSettings.mockReturnValue({
      data: adminSettingsFixture(),
      isPending: false,
    } as unknown as ReturnType<typeof useAdminSettings>);
    mockedUpdate.mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
      isError: false,
      isSuccess: false,
    } as unknown as ReturnType<typeof useUpdateAdminSettings>);

    const user = userEvent.setup();
    renderWithProviders(<AdminSettingsContent />);

    expect(
      screen.getByRole("button", { name: "Sécurité" }),
    ).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: "Notifications (Admin)" }),
    );
    expect(screen.getByText("Enregistrer")).toBeInTheDocument();
  });

  it("affiche une erreur d'enregistrement", async () => {
    mockedSettings.mockReturnValue({
      data: adminSettingsFixture(),
      isPending: false,
    } as unknown as ReturnType<typeof useAdminSettings>);
    mockedUpdate.mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
      isError: true,
      isSuccess: false,
    } as unknown as ReturnType<typeof useUpdateAdminSettings>);

    const user = userEvent.setup();
    renderWithProviders(<AdminSettingsContent />);

    await user.click(
      screen.getByRole("button", { name: "Notifications (Admin)" }),
    );
    expect(
      screen.getByText("Impossible d'enregistrer les paramètres. Réessaie."),
    ).toBeInTheDocument();
  });
});
