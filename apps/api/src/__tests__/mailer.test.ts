import { afterEach, describe, expect, it, vi } from "vitest";

const LINK = "http://localhost:3000/reinitialiser-mot-de-passe?token=abc";

async function loadMailer(env: Record<string, string | undefined>) {
  vi.resetModules();

  for (const [key, value] of Object.entries(env)) {
    vi.stubEnv(key, value);
  }

  return import("../services/mailer.js");
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("sendPasswordResetEmail", () => {
  it("envoie l'email par l'API Brevo quand une clé est configurée", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response("{}", { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);
    const { sendPasswordResetEmail } = await loadMailer({
      BREVO_API_KEY: "cle-brevo",
      MAIL_FROM_EMAIL: "no-reply@uldocs.example",
      MAIL_FROM_NAME: "UL Docs",
    });

    await sendPasswordResetEmail("ama@example.com", LINK);

    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.brevo.com/v3/smtp/email");
    expect(init.method).toBe("POST");
    expect((init.headers as Record<string, string>)["api-key"]).toBe(
      "cle-brevo",
    );

    const body = JSON.parse(String(init.body));
    expect(body.sender).toEqual({
      email: "no-reply@uldocs.example",
      name: "UL Docs",
    });
    expect(body.to).toEqual([{ email: "ama@example.com" }]);
    expect(body.subject).toContain("mot de passe");
    expect(body.htmlContent).toContain(LINK.replace(/&/g, "&amp;"));
    expect(body.textContent).toContain(LINK);
  });

  it("lève une erreur si Brevo refuse l'envoi", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("{}", { status: 401 })),
    );
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { sendPasswordResetEmail } = await loadMailer({
      BREVO_API_KEY: "cle-invalide",
      MAIL_FROM_EMAIL: "no-reply@uldocs.example",
    });

    await expect(
      sendPasswordResetEmail("ama@example.com", LINK),
    ).rejects.toThrow();
  });

  it("écrit le lien dans la console en développement sans clé", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const info = vi.spyOn(console, "info").mockImplementation(() => {});
    const { sendPasswordResetEmail } = await loadMailer({
      NODE_ENV: "development",
      BREVO_API_KEY: "",
    });

    await sendPasswordResetEmail("ama@example.com", LINK);

    expect(fetchMock).not.toHaveBeenCalled();
    expect(info.mock.calls[0]?.[0]).toContain(LINK);
  });
});
