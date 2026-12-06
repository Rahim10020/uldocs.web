import type { ApiResponse, Paginated, PaginatedResponse } from "shared";
import { ApiError } from "./errors";

export { ApiError };

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

/**
 * Bascule mock/réel : une seule variable d'environnement.
 * Quand le backend est prêt, passer NEXT_PUBLIC_USE_MOCKS à false.
 */
const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (USE_MOCKS) {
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

  const payload = (await response
    .json()
    .catch(() => null)) as ApiResponse<T> | null;

  if (!response.ok || !payload?.ok) {
    throw new ApiError(
      payload && !payload.ok ? payload.error : `Erreur ${response.status}`,
      response.status,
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
