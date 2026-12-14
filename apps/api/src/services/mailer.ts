import { isProduction, mail } from "../config/env.js";

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

type Email = {
  to: string;
  subject: string;
  html: string;
  text: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Envoi via l'API HTTP de Brevo (aucun SDK nécessaire). */
async function sendWithBrevo(email: Email): Promise<void> {
  const response = await fetch(BREVO_ENDPOINT, {
    method: "POST",
    headers: {
      "api-key": mail.brevoApiKey,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { email: mail.fromEmail, name: mail.fromName },
      to: [{ email: email.to }],
      subject: email.subject,
      htmlContent: email.html,
      textContent: email.text,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`Brevo a refusé l'envoi (HTTP ${response.status}).`);
  }
}

async function send(email: Email, devPreview: string): Promise<void> {
  if (mail.brevoApiKey) {
    await sendWithBrevo(email);
    return;
  }

  if (isProduction) {
    throw new Error(
      "BREVO_API_KEY manquant : aucun email ne peut être envoyé.",
    );
  }

  // Développement sans clé : le contenu utile est affiché dans la console.
  console.info(`[mailer] ${email.subject} → ${email.to} : ${devPreview}`);
}

export async function sendPasswordResetEmail(
  to: string,
  link: string,
): Promise<void> {
  const safeLink = escapeHtml(link);

  await send(
    {
      to,
      subject: "Réinitialisation de ton mot de passe UL Docs",
      text: [
        "Bonjour,",
        "",
        "Tu as demandé à réinitialiser ton mot de passe UL Docs.",
        `Ouvre ce lien pour en choisir un nouveau (valable 1 heure) : ${link}`,
        "",
        "Si tu n’es pas à l’origine de cette demande, ignore cet email : ton mot de passe reste inchangé.",
      ].join("\n"),
      html: `<p>Bonjour,</p>
<p>Tu as demandé à réinitialiser ton mot de passe UL Docs.</p>
<p><a href="${safeLink}">Choisir un nouveau mot de passe</a> (lien valable 1 heure).</p>
<p>Si le bouton ne fonctionne pas, copie ce lien dans ton navigateur :<br>${safeLink}</p>
<p>Si tu n’es pas à l’origine de cette demande, ignore cet email : ton mot de passe reste inchangé.</p>`,
    },
    link,
  );
}
