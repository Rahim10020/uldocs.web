// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { PlatformAvailability } from "@/components/shared/platform-availability";
import { useAdminSettings } from "@/hooks/use-admin-settings";
import { useSession } from "@/hooks/use-session";

const pathname = vi.hoisted(() => ({ current: "/" }));

vi.mock("next/navigation", () => ({ usePathname: () => pathname.current }));
vi.mock("@/hooks/use-admin-settings", () => ({ useAdminSettings: vi.fn() }));
vi.mock("@/hooks/use-session", () => ({ useSession: vi.fn() }));

function setup({ maintenance = true, isAdmin = false, path = "/" } = {}) {
  pathname.current = path;
  vi.mocked(useAdminSettings).mockReturnValue({
    data: {
      maintenanceMode: maintenance,
      contactName: "Équipe UL Docs",
      contactEmail: "contact@uldocs.tg",
    },
  } as unknown as ReturnType<typeof useAdminSettings>);
  vi.mocked(useSession).mockReturnValue({
    isAdmin,
  } as ReturnType<typeof useSession>);
  render(
    <PlatformAvailability>
      <p>Contenu du site</p>
    </PlatformAvailability>,
  );
}

describe("PlatformAvailability", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("affiche l'écran de maintenance aux visiteurs", () => {
    setup();
    expect(screen.getByText("Nous revenons bientôt")).toBeInTheDocument();
    expect(screen.queryByText("Contenu du site")).not.toBeInTheDocument();
  });

  it("laisse passer un administrateur connecté", () => {
    setup({ isAdmin: true });
    expect(screen.getByText("Contenu du site")).toBeInTheDocument();
  });

  it("garde la page de connexion accessible pour lever la maintenance", () => {
    setup({ path: "/connexion" });
    expect(screen.getByText("Contenu du site")).toBeInTheDocument();
  });

  it("n'affiche rien de spécial hors maintenance", () => {
    setup({ maintenance: false });
    expect(screen.getByText("Contenu du site")).toBeInTheDocument();
  });
});
