import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mockRequest } = vi.hoisted(() => ({
  mockRequest: vi.fn(),
}));

vi.mock("@/lib/mocks/handlers", () => ({ mockRequest }));

const fetchMock = vi.fn();

function jsonResponse(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function loadClient(useMocks: string) {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_USE_MOCKS", useMocks);
  vi.stubEnv("NEXT_PUBLIC_API_URL", "http://api.test");
  return import("@/lib/api/client");
}

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockReset();
  mockRequest.mockReset();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("apiFetch : bascule mocks / API réelle", () => {
  it("envoie un endpoint déjà implémenté à l'API réelle, avec les cookies", async () => {
    fetchMock.mockResolvedValue(
      jsonResponse(200, { ok: true, data: { id: 1 } }),
    );
    const { apiFetch } = await loadClient("true");

    const data = await apiFetch("/auth/login", {
      method: "POST",
      body: "{}",
    });

    expect(data).toEqual({ id: 1 });
    expect(mockRequest).not.toHaveBeenCalled();
    expect(fetchMock).toHaveBeenCalledWith(
      "http://api.test/auth/login",
      expect.objectContaining({ credentials: "include", method: "POST" }),
    );
  });

  it("garde les mocks pour un endpoint pas encore implémenté", async () => {
    mockRequest.mockResolvedValue({ ok: "mock" });
    const { apiFetch } = await loadClient("true");

    await apiFetch("/route-inconnue?page=1");
    await apiFetch("/documents/1/reaction", { method: "POST" });

    expect(mockRequest).toHaveBeenCalledTimes(2);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("envoie le profil, l'avatar et les préférences à l'API réelle (lot 2)", async () => {
    fetchMock.mockImplementation(async () =>
      jsonResponse(200, { ok: true, data: {} }),
    );
    const { apiFetch } = await loadClient("true");

    await apiFetch("/users/me", { method: "DELETE" });
    await apiFetch("/users/me/avatar", {
      method: "POST",
      body: new FormData(),
    });
    await apiFetch("/users/me/preferences");
    await apiFetch("/users/me/preferences", { method: "PATCH", body: "{}" });
    await apiFetch("/route-inconnue?page=1");

    expect(fetchMock).toHaveBeenCalledTimes(4);
    expect(mockRequest).toHaveBeenCalledTimes(1);
  });

  it("envoie le support et les demandes de retrait à l'API réelle (lot 6)", async () => {
    fetchMock.mockImplementation(async () =>
      jsonResponse(200, { ok: true, data: {} }),
    );
    const { apiFetch } = await loadClient("true");

    await apiFetch("/support/problem-reports", { method: "POST", body: "{}" });
    await apiFetch("/support/copyright-reports", {
      method: "POST",
      body: new FormData(),
    });
    await apiFetch("/admin/copyright-reports/3", {
      method: "PATCH",
      body: "{}",
    });

    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(mockRequest).not.toHaveBeenCalled();
  });

  it("distingue la méthode : PUT /documents/1/reaction est réel, POST reste mocké", async () => {
    fetchMock.mockResolvedValue(jsonResponse(200, { ok: true, data: {} }));
    const { apiFetch } = await loadClient("true");

    await apiFetch("/documents/1/reaction", { method: "PUT", body: "{}" });
    await apiFetch("/documents/1/reaction", { method: "POST", body: "{}" });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(mockRequest).toHaveBeenCalledTimes(1);
  });

  it("mocke tout avec NEXT_PUBLIC_USE_MOCKS=all", async () => {
    mockRequest.mockResolvedValue({ id: 1 });
    const { apiFetch } = await loadClient("all");

    await apiFetch("/auth/login", { method: "POST", body: "{}" });

    expect(mockRequest).toHaveBeenCalledOnce();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("appelle l'API réelle pour tout avec NEXT_PUBLIC_USE_MOCKS=false", async () => {
    fetchMock.mockResolvedValue(jsonResponse(200, { ok: true, data: [] }));
    const { apiFetch } = await loadClient("false");

    await apiFetch("/documents/favorites");

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(mockRequest).not.toHaveBeenCalled();
  });
});

describe("apiFetchPaginated", () => {
  const page = { data: [{ id: 17 }], total: 41, page: 2, pageSize: 20 };

  it("garde la pagination de l'API réelle", async () => {
    fetchMock.mockResolvedValue(jsonResponse(200, { ok: true, ...page }));
    const { apiFetchPaginated } = await loadClient("false");

    await expect(
      apiFetchPaginated("/documents/favorites?page=2&pageSize=20"),
    ).resolves.toEqual(page);
  });

  it("garde la pagination des mocks", async () => {
    mockRequest.mockResolvedValue(page);
    const { apiFetchPaginated } = await loadClient("all");

    await expect(apiFetchPaginated("/documents/favorites")).resolves.toEqual(
      page,
    );
  });
});

describe("apiFetch : erreurs", () => {
  it("transmet le statut, le message et le code de l'API", async () => {
    fetchMock.mockResolvedValue(
      jsonResponse(429, {
        ok: false,
        error: "Trop de tentatives.",
        code: "RATE_LIMITED",
      }),
    );
    const { apiFetch, ApiError } = await loadClient("false");

    const error = await apiFetch("/auth/login", { method: "POST" }).catch(
      (caught: unknown) => caught,
    );

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      status: 429,
      code: "RATE_LIMITED",
      message: "Trop de tentatives.",
    });
  });

  it("renvoie undefined pour une réponse 204", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));
    const { apiFetch } = await loadClient("false");

    await expect(
      apiFetch("/auth/logout", { method: "POST" }),
    ).resolves.toBeUndefined();
  });
});
