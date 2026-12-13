import { vi } from "vitest";

/**
 * Mock contrôlable de `next/navigation`.
 *
 * Usage dans un test :
 * `vi.mock("next/navigation", () => import("@/__tests__/helpers/next-navigation"));`
 */
export const routerPush = vi.fn();
export const routerReplace = vi.fn();
export const routerBack = vi.fn();
export const routerRefresh = vi.fn();
export const routerPrefetch = vi.fn();

let pathname = "/documents";
let searchParams = new URLSearchParams();
let params: Record<string, string> = {};

export function setPathname(value: string) {
  pathname = value;
}

export function setSearchParams(value: string | URLSearchParams) {
  searchParams = typeof value === "string" ? new URLSearchParams(value) : value;
}

export function setParams(value: Record<string, string>) {
  params = value;
}

/** À appeler dans `afterEach` pour repartir d'un état vierge. */
export function resetNavigation() {
  pathname = "/documents";
  searchParams = new URLSearchParams();
  params = {};
  routerPush.mockReset();
  routerReplace.mockReset();
  routerBack.mockReset();
  routerRefresh.mockReset();
  routerPrefetch.mockReset();
}

export function useRouter() {
  return {
    push: routerPush,
    replace: routerReplace,
    back: routerBack,
    forward: vi.fn(),
    refresh: routerRefresh,
    prefetch: routerPrefetch,
  };
}

export function usePathname() {
  return pathname;
}

export function useSearchParams() {
  return searchParams;
}

export function useParams<T extends Record<string, string>>() {
  return params as T;
}
