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

function brevoBody(fetchMock: ReturnType<typeof vi.fn>) {
  const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
  return JSON.parse(init.body as string) as {
    to: Array<{ email: string }>;
    replyTo?: { email: string };
    subject: string;
    htmlContent: string;
    textContent: string;
  };
}

async function loadBrevoMailer() {
  const fetchMock = vi
    .fn()
    .mockResolvedValue(new Response("{}", { status: 201 }));
  vi.stubGlobal("fetch", fetchMock);
  const mailer = await loadMailer({
    BREVO_API_KEY: "cle-brevo",
    MAIL_FROM_EMAIL: "no-reply@uldocs.example",
    MAIL_FROM_NAME: "UL Docs",
  });
  return { fetchMock, mailer };
}

describe("sendSupportReportEmail", () => {
  it("transmet le signalement à l'équipe, réponse à son auteur", async () => {
    const { fetchMock, mailer } = await loadBrevoMailer();

    await mailer.sendSupportReportEmail("contact@uldocs.tg", {
      sujet: "document",
      details: "Le PDF <script>alert(1)</script>\nne s'ouvre pas.",
      email: null,
      documentUrl: "http://localhost:3000/documents/3",
      compte: { id: 7, nom: "Ama Koffi", email: "ama@example.com" },
      date: new Date("2026-12-15T10:00:00Z"),
    });

    const body = brevoBody(fetchMock);
    expect(body.to).toEqual([{ email: "contact@uldocs.tg" }]);
    expect(body.replyTo).toEqual({ email: "ama@example.com" });
    expect(body.subject).toMatch(/^\[UL Docs\] Signalement : /);
    expect(body.htmlContent).toContain("&lt;script&gt;");
    expect(body.htmlContent).not.toContain("<script>");
    expect(body.htmlContent).toContain("<br>");
    expect(body.textContent).toContain("http://localhost:3000/documents/3");
    expect(body.textContent).toContain("Ama Koffi");
  });

  it("n'indique pas d'adresse de réponse pour un signalement anonyme sans email", async () => {
    const { fetchMock, mailer } = await loadBrevoMailer();

    await mailer.sendSupportReportEmail("contact@uldocs.tg", {
      sujet: "bug",
      details: "La page de recherche reste blanche.",
      email: null,
      documentUrl: null,
      compte: null,
      date: new Date("2026-12-15T10:00:00Z"),
    });

    expect(brevoBody(fetchMock).replyTo).toBeUndefined();
  });
});

describe("sendCopyrightDecisionEmail", () => {
  const decision = {
    nomComplet: "Kofi <b>Mensah</b>",
    titreDocument: "Cours d'analyse",
    documentUrl: "http://localhost:3000/documents/12",
    raison: "Le titulaire des droits a fourni une preuve.",
    contactEmail: "contact@uldocs.tg",
  };

  it("annonce le retrait au demandeur avec le motif", async () => {
    const { fetchMock, mailer } = await loadBrevoMailer();

    await mailer.sendCopyrightDecisionEmail("kofi@example.com", {
      ...decision,
      decision: "retirer",
    });

    const body = brevoBody(fetchMock);
    expect(body.to).toEqual([{ email: "kofi@example.com" }]);
    expect(body.replyTo).toEqual({ email: "contact@uldocs.tg" });
    expect(body.subject).toContain("acceptée");
    expect(body.textContent).toContain(decision.raison);
    expect(body.htmlContent).toContain("Kofi &lt;b&gt;Mensah&lt;/b&gt;");
  });

  it("annonce le refus au demandeur avec le motif", async () => {
    const { fetchMock, mailer } = await loadBrevoMailer();

    await mailer.sendCopyrightDecisionEmail("kofi@example.com", {
      ...decision,
      decision: "refuser",
    });

    const body = brevoBody(fetchMock);
    expect(body.subject).toContain("n’a pas été retenue");
    expect(body.textContent).toContain(decision.raison);
    expect(body.textContent).toContain("contact@uldocs.tg");
  });
});
