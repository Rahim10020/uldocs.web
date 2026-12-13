// @vitest-environment jsdom
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SearchBar } from "@/components/ui/search-bar";
import { ANALYTICS_EVENTS, trackAnalyticsEvent } from "@/lib/analytics";
import { listDocuments } from "@/lib/api/documents";
import { routes } from "@/lib/routes";
import { documentListItemFixture } from "../../helpers/fixtures";
import { resetNavigation, routerPush } from "../../helpers/next-navigation";
import { renderWithProviders } from "../../helpers/render";

vi.mock("next/navigation", () => import("../../helpers/next-navigation"));

vi.mock("@/lib/api/documents", () => ({
  listDocuments: vi.fn(),
}));

vi.mock("@/lib/analytics", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/analytics")>();
  return { ...actual, trackAnalyticsEvent: vi.fn() };
});

const mockedListDocuments = vi.mocked(listDocuments);
const mockedTrackEvent = vi.mocked(trackAnalyticsEvent);

function suggestions(items = [documentListItemFixture({ id: 3 })]) {
  return { data: items, total: items.length, page: 1, pageSize: 5 };
}

describe("SearchBar", () => {
  beforeEach(() => {
    resetNavigation();
    mockedListDocuments.mockReset();
    mockedListDocuments.mockResolvedValue(suggestions());
    mockedTrackEvent.mockReset();
  });

  it("soumet la recherche sans transmettre le terme à l'analytics", async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<SearchBar />);
    const form = container.querySelector("form");

    form?.addEventListener("submit", (event) => event.preventDefault(), {
      capture: true,
    });

    await user.type(
      screen.getByRole("searchbox", { name: "Rechercher un document" }),
      "algèbre",
    );
    await user.click(screen.getByRole("button", { name: "Rechercher" }));

    expect(mockedTrackEvent).toHaveBeenCalledWith(
      ANALYTICS_EVENTS.documentSearch,
    );
    expect(mockedTrackEvent).toHaveBeenCalledTimes(1);
    expect(form).toHaveAttribute("action", routes.documents);
    expect(
      form?.querySelector<HTMLInputElement>('input[name="q"]'),
    ).toHaveValue("algèbre");
  });

  it("ne suit pas une soumission vide", async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<SearchBar />);
    const form = container.querySelector("form");

    form?.addEventListener("submit", (event) => event.preventDefault(), {
      capture: true,
    });

    await user.click(screen.getByRole("button", { name: "Rechercher" }));

    expect(mockedTrackEvent).not.toHaveBeenCalled();
  });

  it("conserve les filtres cachés dans le formulaire", () => {
    const { container } = renderWithProviders(
      <SearchBar hiddenParams={{ type: "cours", page: "2" }} />,
    );

    expect(
      container.querySelector<HTMLInputElement>('input[name="type"]'),
    ).toHaveValue("cours");
    expect(
      container.querySelector<HTMLInputElement>('input[name="page"]'),
    ).toHaveValue("2");
  });

  it("affiche les suggestions et navigue avec le clavier", async () => {
    const user = userEvent.setup();
    renderWithProviders(<SearchBar />);

    await user.type(
      screen.getByRole("searchbox", { name: "Rechercher un document" }),
      "algèbre",
    );

    const list = await screen.findByRole("list", {
      name: "Suggestions de recherche",
    });
    expect(list).toBeInTheDocument();

    await user.keyboard("{ArrowDown}{Enter}");

    expect(routerPush).toHaveBeenCalledWith(routes.document(3));
  });

  it("affiche un état vide quand aucune suggestion ne correspond", async () => {
    mockedListDocuments.mockResolvedValue(suggestions([]));
    const user = userEvent.setup();
    renderWithProviders(<SearchBar />);

    await user.type(
      screen.getByRole("searchbox", { name: "Rechercher un document" }),
      "introuvable",
    );

    await waitFor(() =>
      expect(screen.getByText("Aucun document trouvé.")).toBeInTheDocument(),
    );
  });

  it("expose le lien vers tous les résultats avec la recherche encodée", async () => {
    const user = userEvent.setup();
    renderWithProviders(<SearchBar />);

    await user.type(
      screen.getByRole("searchbox", { name: "Rechercher un document" }),
      "algèbre",
    );
    await screen.findByRole("link", { name: "Voir tous les résultats" });

    expect(
      screen.getByRole("link", { name: "Voir tous les résultats" }),
    ).toHaveAttribute("href", `${routes.documents}?q=alg%C3%A8bre`);
  });
});
