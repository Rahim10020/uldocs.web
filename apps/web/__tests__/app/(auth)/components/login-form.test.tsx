// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithProviders } from "@/__tests__/helpers/render";
import { LoginForm } from "@/app/(auth)/components/login-form";
import { completeTwoFactorLogin, login } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/errors";

vi.mock("@/lib/api/auth", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api/auth")>()),
  login: vi.fn(),
  completeTwoFactorLogin: vi.fn(),
}));
vi.mock("next/navigation", () => import("@/__tests__/helpers/next-navigation"));

const mockedLogin = vi.mocked(login);
const mockedChallenge = vi.mocked(completeTwoFactorLogin);

const ADMIN = {
  id: 1,
  nom: "Admin",
  email: "ama@example.com",
  role: "admin",
} as Awaited<ReturnType<typeof completeTwoFactorLogin>>;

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

describe("LoginForm : double authentification (administrateurs)", () => {
  beforeEach(() => {
    mockedLogin.mockReset();
    mockedChallenge.mockReset();
    mockedLogin.mockResolvedValue({ twoFactorRequired: true });
  });

  function renderForm() {
    const onSuccess = vi.fn();
    renderWithProviders(
      <LoginForm onSuccess={onSuccess} mode="page" nextPath={null} />,
    );
    return onSuccess;
  }

  it("demande le code puis termine la connexion", async () => {
    mockedChallenge.mockResolvedValue(ADMIN);
    const onSuccess = renderForm();
    const user = userEvent.setup();

    await submit();
    expect(onSuccess).not.toHaveBeenCalled();
    const input = await screen.findByLabelText(/^Code à six chiffres/);
    const verify = screen.getByRole("button", { name: "Vérifier" });
    expect(verify).toBeDisabled();

    await user.type(input, "12a3456");
    expect(input).toHaveValue("123456");
    await user.click(verify);

    expect(mockedChallenge).toHaveBeenCalledWith({ code: "123456" });
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it("accepte un code de secours", async () => {
    mockedChallenge.mockResolvedValue(ADMIN);
    const onSuccess = renderForm();
    const user = userEvent.setup();

    await submit();
    await user.click(
      await screen.findByRole("button", {
        name: "Utiliser un code de secours",
      }),
    );
    await user.type(
      screen.getByLabelText(/^Code de secours/),
      "abcd-efgh-2345",
    );
    await user.click(screen.getByRole("button", { name: "Vérifier" }));

    expect(mockedChallenge).toHaveBeenCalledWith({ code: "ABCD-EFGH-2345" });
    expect(onSuccess).toHaveBeenCalled();
  });

  it("affiche une erreur pour un code faux et reste sur l'étape", async () => {
    mockedChallenge.mockRejectedValue(
      new ApiError("x", 400, "VALIDATION_ERROR"),
    );
    const onSuccess = renderForm();
    const user = userEvent.setup();

    await submit();
    await user.type(
      await screen.findByLabelText(/^Code à six chiffres/),
      "000000",
    );
    await user.click(screen.getByRole("button", { name: "Vérifier" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /code est invalide ou expiré/i,
    );
    expect(screen.getByLabelText(/^Code à six chiffres/)).toBeInTheDocument();
    expect(onSuccess).not.toHaveBeenCalled();
  });

  it("revient au mot de passe quand la vérification a expiré", async () => {
    mockedChallenge.mockRejectedValue(new ApiError("x", 401, "UNAUTHORIZED"));
    renderForm();
    const user = userEvent.setup();

    await submit();
    await user.type(
      await screen.findByLabelText(/^Code à six chiffres/),
      "123456",
    );
    await user.click(screen.getByRole("button", { name: "Vérifier" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /reconnecte-toi avec ton mot de passe/i,
    );
    expect(
      screen.getByRole("button", { name: "Se connecter" }),
    ).toBeInTheDocument();
  });
});
