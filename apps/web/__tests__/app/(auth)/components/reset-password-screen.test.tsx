// @vitest-environment jsdom
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithProviders } from "@/__tests__/helpers/render";
import { ResetPasswordScreen } from "@/app/(auth)/components/reset-password-screen";
import { resetPassword } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/errors";

vi.mock("@/lib/api/auth", () => ({ resetPassword: vi.fn() }));
vi.mock("next/navigation", () => import("@/__tests__/helpers/next-navigation"));

const mockedResetPassword = vi.mocked(resetPassword);

async function fillAndSubmit(password: string, confirmation = password) {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText(/^Nouveau mot de passe/), password);
  await user.type(
    screen.getByLabelText(/^Confirmation du mot de passe/),
    confirmation,
  );
  await user.click(
    screen.getByRole("button", { name: "Enregistrer le mot de passe" }),
  );
}

describe("ResetPasswordScreen", () => {
  beforeEach(() => {
    mockedResetPassword.mockReset();
  });

  afterEach(async () => {
    const { resetNavigation } =
      await import("@/__tests__/helpers/next-navigation");
    resetNavigation();
  });

  it("explique qu'un lien sans jeton est invalide et propose d'en redemander un", () => {
    renderWithProviders(<ResetPasswordScreen token={null} />);

    expect(
      screen.getByText(/lien est invalide ou a expiré/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Demander un nouveau lien" }),
    ).toHaveAttribute("href", "/mot-de-passe-oublie");
    expect(
      screen.queryByLabelText(/^Nouveau mot de passe/),
    ).not.toBeInTheDocument();
  });

  it("enregistre le nouveau mot de passe puis invite à se connecter", async () => {
    mockedResetPassword.mockResolvedValue(undefined);
    renderWithProviders(<ResetPasswordScreen token="jeton-recu" />);

    await fillAndSubmit("nouveau-mdp-2026");

    await waitFor(() =>
      expect(mockedResetPassword).toHaveBeenCalledWith({
        token: "jeton-recu",
        motDePasse: "nouveau-mdp-2026",
      }),
    );
    expect(
      await screen.findByText(/mot de passe a été modifié/i),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Se connecter" })).toHaveAttribute(
      "href",
      "/connexion",
    );
  });

  it("vérifie la confirmation avant d'appeler l'API", async () => {
    renderWithProviders(<ResetPasswordScreen token="jeton-recu" />);

    await fillAndSubmit("nouveau-mdp-2026", "autre-mdp-2026");

    expect(
      await screen.findByText("Les mots de passe ne correspondent pas."),
    ).toBeInTheDocument();
    expect(mockedResetPassword).not.toHaveBeenCalled();
  });

  it("signale un lien expiré ou déjà utilisé (400)", async () => {
    mockedResetPassword.mockRejectedValue(
      new ApiError("Lien invalide", 400, "VALIDATION_ERROR"),
    );
    renderWithProviders(<ResetPasswordScreen token="jeton-perime" />);

    await fillAndSubmit("nouveau-mdp-2026");

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /lien est invalide ou a expiré/i,
    );
    expect(
      screen.getByRole("link", { name: "Demander un nouveau lien" }),
    ).toBeInTheDocument();
  });

  it("signale la limitation de débit (429)", async () => {
    mockedResetPassword.mockRejectedValue(
      new ApiError("Trop de tentatives", 429, "RATE_LIMITED"),
    );
    renderWithProviders(<ResetPasswordScreen token="jeton-recu" />);

    await fillAndSubmit("nouveau-mdp-2026");

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /trop de tentatives/i,
    );
  });
});
