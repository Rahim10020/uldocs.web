// @vitest-environment jsdom
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithProviders } from "@/__tests__/helpers/render";
import {
  AdminTwoFactorSetup,
  recoveryCodesLabel,
} from "@/app/(admin)/admin/parametres/components/admin-two-factor-setup";
import { ApiError } from "@/lib/api/errors";
import {
  disableAdminTwoFactor,
  getAdminTwoFactorStatus,
} from "@/lib/api/two-factor";

vi.mock("@/lib/api/two-factor", () => ({
  getAdminTwoFactorStatus: vi.fn(),
  createAdminTwoFactorSetup: vi.fn(),
  verifyAdminTwoFactorSetup: vi.fn(),
  cancelAdminTwoFactorSetup: vi.fn(),
  disableAdminTwoFactor: vi.fn(),
}));

const mockedStatus = vi.mocked(getAdminTwoFactorStatus);
const mockedDisable = vi.mocked(disableAdminTwoFactor);

async function openDisableDialog() {
  const user = userEvent.setup();
  renderWithProviders(<AdminTwoFactorSetup />);
  await user.click(
    await screen.findByRole("button", {
      name: "Désactiver la double authentification",
    }),
  );
  const dialog = await screen.findByRole("dialog");
  return { user, dialog };
}

describe("recoveryCodesLabel", () => {
  it("indique les codes restants et quand les renouveler", () => {
    expect(recoveryCodesLabel(5)).toBe("5 codes de secours restants.");
    expect(recoveryCodesLabel(2)).toMatch(/^2 codes .* régénérer/);
    expect(recoveryCodesLabel(1)).toMatch(/^1 code de secours restant\./);
    expect(recoveryCodesLabel(0)).toMatch(/Plus aucun code de secours/);
  });
});

describe("AdminTwoFactorSetup : 2FA active", () => {
  beforeEach(() => {
    mockedStatus.mockReset();
    mockedDisable.mockReset();
    mockedStatus.mockResolvedValue({
      enabled: true,
      recoveryCodesRemaining: 3,
    });
  });

  it("affiche l'état et le nombre de codes de secours", async () => {
    renderWithProviders(<AdminTwoFactorSetup />);

    expect(
      await screen.findByText("Double authentification activée"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("3 codes de secours restants."),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", {
        name: "Activer la double authentification",
      }),
    ).not.toBeInTheDocument();
  });

  it("désactive avec le mot de passe et un code", async () => {
    mockedDisable.mockResolvedValue(undefined);
    const { user, dialog } = await openDisableDialog();
    const submit = within(dialog).getByRole("button", { name: "Désactiver" });

    expect(submit).toBeDisabled();
    await user.type(within(dialog).getByLabelText(/^Mot de passe/), "secret");
    await user.type(within(dialog).getByLabelText("Chiffre 1 sur 6"), "123456");
    await user.click(submit);

    expect(mockedDisable).toHaveBeenCalledWith({
      motDePasse: "secret",
      code: "123456",
    });
    expect(
      await screen.findByRole("button", {
        name: "Activer la double authentification",
      }),
    ).toBeInTheDocument();
  });

  it("accepte un code de secours", async () => {
    mockedDisable.mockResolvedValue(undefined);
    const { user, dialog } = await openDisableDialog();

    await user.type(within(dialog).getByLabelText(/^Mot de passe/), "secret");
    await user.click(
      within(dialog).getByRole("button", {
        name: "Utiliser un code de secours",
      }),
    );
    await user.type(
      within(dialog).getByLabelText(/^Code de secours/),
      "abcd-efgh-2345",
    );
    await user.click(
      within(dialog).getByRole("button", { name: "Désactiver" }),
    );

    expect(mockedDisable).toHaveBeenCalledWith({
      motDePasse: "secret",
      code: "ABCD-EFGH-2345",
    });
  });

  it("affiche une erreur sans fermer la fenêtre", async () => {
    mockedDisable.mockRejectedValue(new ApiError("x", 400, "VALIDATION_ERROR"));
    const { user, dialog } = await openDisableDialog();

    await user.type(within(dialog).getByLabelText(/^Mot de passe/), "faux");
    await user.type(within(dialog).getByLabelText("Chiffre 1 sur 6"), "000000");
    await user.click(
      within(dialog).getByRole("button", { name: "Désactiver" }),
    );

    expect(await within(dialog).findByRole("alert")).toHaveTextContent(
      /mot de passe ou le code est incorrect/i,
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
