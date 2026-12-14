// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithProviders } from "@/__tests__/helpers/render";
import { LoginForm } from "@/app/(auth)/components/login-form";
import { login } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/errors";

vi.mock("@/lib/api/auth", () => ({ login: vi.fn() }));
vi.mock("next/navigation", () => import("@/__tests__/helpers/next-navigation"));

const mockedLogin = vi.mocked(login);

async function submit() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText(/^Adresse e-mail/), "ama@example.com");
  await user.type(screen.getByLabelText(/^Mot de passe/), "motdepasse-solide");
  await user.click(screen.getByRole("button", { name: "Se connecter" }));
}

describe("LoginForm : erreurs de l'API", () => {
  beforeEach(() => {
    mockedLogin.mockReset();
  });

  it.each([
    [
      new ApiError("x", 401, "UNAUTHORIZED"),
      "Email ou mot de passe incorrect.",
    ],
    [new ApiError("x", 403, "FORBIDDEN"), /compte est suspendu/i],
    [new ApiError("x", 429, "RATE_LIMITED"), /trop de tentatives/i],
    [new Error("réseau"), /impossible de te connecter/i],
  ])("affiche un message adapté (%s)", async (error, message) => {
    mockedLogin.mockRejectedValue(error);
    const onSuccess = vi.fn();
    renderWithProviders(
      <LoginForm onSuccess={onSuccess} mode="page" nextPath={null} />,
    );

    await submit();

    expect(await screen.findByRole("alert")).toHaveTextContent(message);
    expect(onSuccess).not.toHaveBeenCalled();
  });
});
