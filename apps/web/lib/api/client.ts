import type {
  ApiResponse,
  ErrorResponse,
  Paginated,
  PaginatedResponse,
} from "shared";
import { ApiError } from "./errors";
import { isLiveEndpoint } from "./live-endpoints";

export { ApiError };

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

/**
 * Bascule mock/réel, via `NEXT_PUBLIC_USE_MOCKS` :
 * - `true` : les endpoints de `live-endpoints.ts` appellent l'API, les autres
 *   restent mockés (migration progressive) ;
 * - `all` : tout est mocké (frontend seul, sans API) ;
 * - `false` ou absent : tout appelle l'API.
 */
const MOCK_MODE = process.env.NEXT_PUBLIC_USE_MOCKS;

function shouldMock(method: string, path: string): boolean {
  if (MOCK_MODE === "all") {
    return true;
  }

  return MOCK_MODE === "true" && !isLiveEndpoint(method, path);
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (shouldMock(init?.method ?? "GET", path)) {
    // Import dynamique : les mocks ne sont pas embarqués en production.
    const { mockRequest } = await import("../mocks/handlers");
    return (await mockRequest(path, init)) as T;
  }

  const isFormData = init?.body instanceof FormData;

  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...init?.headers,
    },
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const payload = (await response.json().catch(() => null)) as
    ApiResponse<T> | ErrorResponse | null;

  if (!response.ok || !payload?.ok) {
    const failure = payload && !payload.ok ? (payload as ErrorResponse) : null;

    throw new ApiError(
      failure?.error ?? `Erreur ${response.status}`,
      response.status,
      failure?.code,
    );
  }

  return payload.data;
}

/** Appel API typé : renvoie directement `data` et lève une `ApiError` en cas d'échec. */
export function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  return request<T>(path, init);
}

/** Appel API paginé : renvoie `data`, `total`, `page` et `pageSize`. */
export async function apiFetchPaginated<T>(
  path: string,
  init?: RequestInit,
): Promise<Paginated<T>> {
  const payload = await request<PaginatedResponse<T>>(path, init);

  return {
    data: payload.data,
    total: payload.total,
    page: payload.page,
    pageSize: payload.pageSize,
  };
}
