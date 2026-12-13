// @vitest-environment jsdom
import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { userFixture } from "@/__tests__/helpers/fixtures";
import {
  resetNavigation,
  routerReplace,
} from "@/__tests__/helpers/next-navigation";
import { NewDocumentFlow } from "@/app/(main)/documents/nouveau/components/new-document-flow";
import { useSession } from "@/hooks/use-session";
import { routes } from "@/lib/routes";

vi.mock("next/navigation", () => import("@/__tests__/helpers/next-navigation"));

vi.mock("@/hooks/use-session", () => ({
  useSession: vi.fn(),
}));

vi.mock("@/app/(main)/documents/nouveau/components/new-document-form", () => ({
  NewDocumentForm: () => <p>Formulaire d&apos;import</p>,
}));

const mockedUseSession = vi.mocked(useSession);

describe("NewDocumentFlow", () => {
  beforeEach(() => {
    resetNavigation();
    mockedUseSession.mockReset();
  });

  it("affiche le squelette pendant le chargement de la session", () => {
    mockedUseSession.mockReturnValue({
      isLoading: true,
      isAuthenticated: false,
      user: null,
    } as ReturnType<typeof useSession>);

    const { container } = render(<NewDocumentFlow />);

    expect(container.querySelectorAll(".animate-pulse").length).toBeGreaterThan(
      0,
    );
  });

  it("redirige un visiteur anonyme vers la connexion", async () => {
    mockedUseSession.mockReturnValue({
      isLoading: false,
      isAuthenticated: false,
      user: null,
    } as ReturnType<typeof useSession>);

    render(<NewDocumentFlow />);

    await waitFor(() =>
      expect(routerReplace).toHaveBeenCalledWith(
        `/connexion?next=${encodeURIComponent(routes.newDocument)}`,
      ),
    );
  });

  it("affiche le formulaire pour un utilisateur connecté", () => {
    mockedUseSession.mockReturnValue({
      isLoading: false,
      isAuthenticated: true,
      user: userFixture(),
    } as ReturnType<typeof useSession>);

    render(<NewDocumentFlow />);

    expect(screen.getByText("Formulaire d'import")).toBeInTheDocument();
    expect(routerReplace).not.toHaveBeenCalled();
  });
});
