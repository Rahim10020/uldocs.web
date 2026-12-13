// @vitest-environment jsdom
import { act, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useSearchSuggestions } from "@/hooks/use-search-suggestions";
import { listDocuments } from "@/lib/api/documents";
import { documentListItemFixture } from "../helpers/fixtures";
import { renderHookWithProviders } from "../helpers/render";

vi.mock("@/lib/api/documents", () => ({
  listDocuments: vi.fn(),
}));

const mockedListDocuments = vi.mocked(listDocuments);

function paginated(items = [documentListItemFixture()]) {
  return { data: items, total: items.length, page: 1, pageSize: 5 };
}

describe("useSearchSuggestions", () => {
  beforeEach(() => {
    mockedListDocuments.mockReset();
    mockedListDocuments.mockResolvedValue(paginated());
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("attend le debounce avant de lancer la requête", async () => {
    vi.useFakeTimers();

    renderHookWithProviders(() => useSearchSuggestions("algèbre"));

    expect(mockedListDocuments).not.toHaveBeenCalled();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(249);
    });
    expect(mockedListDocuments).not.toHaveBeenCalled();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1);
    });

    expect(mockedListDocuments).toHaveBeenCalledWith({
      q: "algèbre",
      pageSize: 5,
      tri: "pertinence",
    });
  });

  it("ignore les requêtes de moins de deux caractères", async () => {
    vi.useFakeTimers();

    renderHookWithProviders(() => useSearchSuggestions("a"));

    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });

    expect(mockedListDocuments).not.toHaveBeenCalled();
  });

  it("ne requête pas quand la fonctionnalité est désactivée", async () => {
    vi.useFakeTimers();

    renderHookWithProviders(() => useSearchSuggestions("algèbre", false));

    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });

    expect(mockedListDocuments).not.toHaveBeenCalled();
  });

  it("nettoie la requête avant l'envoi", async () => {
    renderHookWithProviders(() => useSearchSuggestions("  algèbre  "));

    await waitFor(() =>
      expect(mockedListDocuments).toHaveBeenCalledWith(
        expect.objectContaining({ q: "algèbre" }),
      ),
    );
  });

  it("expose les suggestions une fois la requête résolue", async () => {
    mockedListDocuments.mockResolvedValue(
      paginated([
        documentListItemFixture({ id: 3, titre: "Algèbre linéaire" }),
      ]),
    );

    const { result } = renderHookWithProviders(() =>
      useSearchSuggestions("algèbre"),
    );

    await waitFor(() => expect(result.current.suggestions).toHaveLength(1));

    expect(result.current.suggestions[0]?.titre).toBe("Algèbre linéaire");
    expect(result.current.isPending).toBe(false);
  });

  it("renvoie un tableau vide sous le seuil de caractères", () => {
    const { result } = renderHookWithProviders(() => useSearchSuggestions("a"));

    expect(result.current.suggestions).toEqual([]);
    expect(result.current.isPending).toBe(false);
  });
});
