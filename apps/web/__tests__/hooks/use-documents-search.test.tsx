// @vitest-environment jsdom
import { act } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAcademicTree } from "@/hooks/use-academic-tree";
import { useDocumentsSearch } from "@/hooks/use-documents-search";
import { facultyTreeFixture } from "../helpers/fixtures";
import {
  resetNavigation,
  routerPush,
  setSearchParams,
} from "../helpers/next-navigation";
import { renderHookWithProviders } from "../helpers/render";

vi.mock("next/navigation", () => import("../helpers/next-navigation"));

vi.mock("@/hooks/use-academic-tree", () => ({
  useAcademicTree: vi.fn(),
}));

const mockedAcademicTree = vi.mocked(useAcademicTree);

function mockTree() {
  mockedAcademicTree.mockReturnValue({
    data: [facultyTreeFixture()],
  } as ReturnType<typeof useAcademicTree>);
}

function pushedSearch() {
  const href = routerPush.mock.calls.at(-1)?.[0] as string;
  const [, search = ""] = href.split("?");

  return new URLSearchParams(search);
}

function renderSearch() {
  return renderHookWithProviders(() => useDocumentsSearch());
}

describe("useDocumentsSearch", () => {
  beforeEach(() => {
    resetNavigation();
    setSearchParams("");
    mockedAcademicTree.mockReset();
    mockTree();
  });

  it("lit les valeurs par défaut depuis une URL vide", () => {
    const { result } = renderSearch();

    expect(result.current.state).toEqual({
      q: "",
      faculteId: undefined,
      filiereId: undefined,
      niveau: undefined,
      semestre: undefined,
      ueId: undefined,
      type: undefined,
      anneeAcademique: undefined,
      tri: undefined,
      page: 1,
      view: "grid",
    });
    expect(result.current.effectiveTri).toBe("recent");
    expect(result.current.hasFilters).toBe(false);
  });

  it("décode l'état complet depuis l'URL", () => {
    setSearchParams(
      "q=alg%C3%A8bre&faculteId=1&filiereId=2&niveau=L1&semestre=S1&ueId=7&type=cours&anneeAcademique=2025-2026&tri=populaire&page=2&view=list",
    );

    const { result } = renderSearch();

    expect(result.current.state).toEqual({
      q: "algèbre",
      faculteId: 1,
      filiereId: 2,
      niveau: "L1",
      semestre: "S1",
      ueId: 7,
      type: "cours",
      anneeAcademique: "2025-2026",
      tri: "populaire",
      page: 2,
      view: "list",
    });
    expect(result.current.activeFilterCount).toBe(7);
    expect(result.current.hasFilters).toBe(true);
  });

  it("met à jour la recherche et réinitialise la pagination", () => {
    setSearchParams("page=4");
    const { result } = renderSearch();

    act(() => result.current.setQuery("algèbre"));

    const search = pushedSearch();
    expect(search.get("q")).toBe("algèbre");
    expect(search.has("page")).toBe(false);
  });

  it("change de faculté en effaçant les filtres dépendants", () => {
    setSearchParams(
      "faculteId=2&filiereId=5&niveau=L1&semestre=S1&ueId=9&page=3",
    );
    const { result } = renderSearch();

    act(() => result.current.setFaculte("1"));

    const search = pushedSearch();
    expect(search.get("faculteId")).toBe("1");
    expect(search.has("filiereId")).toBe(false);
    expect(search.has("niveau")).toBe(false);
    expect(search.has("semestre")).toBe(false);
    expect(search.has("ueId")).toBe(false);
    expect(search.has("page")).toBe(false);
  });

  it("change de niveau en effaçant le semestre", () => {
    setSearchParams("niveau=L2&semestre=S2");
    const { result } = renderSearch();

    act(() => result.current.setNiveau("L1"));

    const search = pushedSearch();
    expect(search.get("niveau")).toBe("L1");
    expect(search.has("semestre")).toBe(false);
  });

  it("supprime la pagination à la page 1 et la conserve au-delà", () => {
    setSearchParams("page=4");
    const { result } = renderSearch();

    act(() => result.current.setPage(1));
    expect(pushedSearch().has("page")).toBe(false);

    act(() => result.current.setPage(3));
    expect(pushedSearch().get("page")).toBe("3");
  });

  it("change de vue sans réinitialiser la pagination", () => {
    setSearchParams("page=2&view=grid");
    const { result } = renderSearch();

    act(() => result.current.setView("list"));

    const search = pushedSearch();
    expect(search.get("view")).toBe("list");
    expect(search.get("page")).toBe("2");
  });

  it("réinitialise les filtres sans toucher à la recherche ni à la vue", () => {
    setSearchParams(
      "q=algo&faculteId=1&filiereId=2&niveau=L1&semestre=S1&ueId=7&type=cours&anneeAcademique=2025-2026&tri=populaire&view=list&page=2",
    );
    const { result } = renderSearch();

    act(() => result.current.resetFilters());

    const search = pushedSearch();
    expect(search.get("q")).toBe("algo");
    expect(search.get("view")).toBe("list");
    expect(search.has("faculteId")).toBe(false);
    expect(search.has("filiereId")).toBe(false);
    expect(search.has("niveau")).toBe(false);
    expect(search.has("semestre")).toBe(false);
    expect(search.has("ueId")).toBe(false);
    expect(search.has("type")).toBe(false);
    expect(search.has("anneeAcademique")).toBe(false);
    expect(search.has("tri")).toBe(false);
    expect(search.has("page")).toBe(false);
  });

  it("dérive les niveaux et semestres triés de l'arbre académique", () => {
    const { result } = renderSearch();

    expect(result.current.faculties).toHaveLength(1);
    expect(result.current.niveaux).toEqual(["L1", "L2"]);
    expect(result.current.semestres).toEqual(["S1", "S2", "S3"]);
  });

  it("restreint les semestres au niveau sélectionné", () => {
    setSearchParams("niveau=L1");

    const { result } = renderSearch();

    expect(result.current.semestres).toEqual(["S1", "S2"]);
  });

  it("déduit le tri par pertinence d'une recherche textuelle", () => {
    setSearchParams("q=algèbre");

    const { result } = renderSearch();

    expect(result.current.effectiveTri).toBe("pertinence");
  });

  it("applique un tri valide et retombe sur le tri effectif sinon", () => {
    const { result } = renderSearch();

    act(() => result.current.setSortValue("populaire"));
    expect(pushedSearch().get("tri")).toBe("populaire");

    routerPush.mockClear();
    act(() => result.current.setSortValue("inconnu"));
    expect(pushedSearch().get("tri")).toBe("recent");
  });
});
