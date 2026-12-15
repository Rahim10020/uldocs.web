import { isProduction, mail } from "../config/env.js";

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

type Email = {
  to: string;
  subject: string;
  html: string;
  text: string;
  /** Adresse de réponse (ex. l'auteur d'un signalement). */
  replyTo?: string;
};

export function escapeHtml(value: string): string {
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
      ...(email.replyTo ? { replyTo: { email: email.replyTo } } : {}),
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

/** Texte multiligne saisi par un visiteur, sûr dans le HTML. */
function htmlParagraph(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br>");
}

const SUPPORT_SUBJECT_LABELS: Record<string, string> = {
  bug: "Bug technique",
  document: "Problème avec un document",
  compte: "Problème de compte",
  autre: "Autre",
};

export type SupportReportEmail = {
  sujet: string;
  details: string;
  email: string | null;
  documentUrl: string | null;
  compte: { id: number; nom: string; email: string } | null;
  date: Date;
};

/** Nouveau signalement de support, envoyé à l'adresse de contact de l'équipe. */
export async function sendSupportReportEmail(
  to: string,
  report: SupportReportEmail,
): Promise<void> {
  const label = SUPPORT_SUBJECT_LABELS[report.sujet] ?? report.sujet;
  const replyTo = report.email ?? report.compte?.email ?? undefined;
  const lines: Array<[string, string]> = [
    ["Sujet", label],
    [
      "Compte",
      report.compte
        ? `${report.compte.nom} (${report.compte.email}, n° ${report.compte.id})`
        : "Visiteur non connecté",
    ],
    ["Email de réponse", replyTo ?? "Non fourni"],
    ...(report.documentUrl
      ? ([["Document", report.documentUrl]] as Array<[string, string]>)
      : []),
    ["Date", report.date.toISOString()],
  ];

  await send(
    {
      to,
      replyTo,
      subject: `[UL Docs] Signalement : ${label}`,
      text: [
        "Nouveau signalement reçu depuis le formulaire « Signaler un problème ».",
        "",
        ...lines.map(([key, value]) => `${key} : ${value}`),
        "",
        "Détails :",
        report.details,
      ].join("\n"),
      html: `<p>Nouveau signalement reçu depuis le formulaire « Signaler un problème ».</p>
<ul>${lines
        .map(
          ([key, value]) =>
            `<li><strong>${escapeHtml(key)} :</strong> ${escapeHtml(value)}</li>`,
        )
        .join("")}</ul>
<p><strong>Détails :</strong></p>
<p>${htmlParagraph(report.details)}</p>`,
    },
    `${label} — ${report.details.slice(0, 80)}`,
  );
}

export type CopyrightDecisionEmail = {
  nomComplet: string;
  titreDocument: string;
  documentUrl: string;
  decision: "retirer" | "refuser";
  raison: string;
  contactEmail: string;
};

/**
 * Décision sur une demande de retrait, envoyée au demandeur. Il s'agit d'un
 * titulaire de droits extérieur à la plateforme : vouvoiement.
 */
export async function sendCopyrightDecisionEmail(
  to: string,
  decision: CopyrightDecisionEmail,
): Promise<void> {
  const accepted = decision.decision === "retirer";
  const outcome = accepted
    ? "Après examen, votre demande a été acceptée : le contenu signalé n’est plus accessible sur UL Docs."
    : "Après examen, votre demande n’a pas été retenue : le contenu signalé reste en ligne.";

  await send(
    {
      to,
      replyTo: decision.contactEmail,
      subject: accepted
        ? "Votre demande de retrait a été acceptée — UL Docs"
        : "Votre demande de retrait n’a pas été retenue — UL Docs",
      text: [
        `Bonjour ${decision.nomComplet},`,
        "",
        `Nous avons traité votre demande de retrait concernant « ${decision.titreDocument} » (${decision.documentUrl}).`,
        "",
        outcome,
        "",
        "Motif de la décision :",
        decision.raison,
        "",
        `Pour toute question, répondez à cet email ou écrivez à ${decision.contactEmail}.`,
        "",
        "L’équipe UL Docs",
      ].join("\n"),
      html: `<p>Bonjour ${escapeHtml(decision.nomComplet)},</p>
<p>Nous avons traité votre demande de retrait concernant « ${escapeHtml(decision.titreDocument)} » (${escapeHtml(decision.documentUrl)}).</p>
<p>${outcome}</p>
<p><strong>Motif de la décision :</strong><br>${htmlParagraph(decision.raison)}</p>
<p>Pour toute question, répondez à cet email ou écrivez à ${escapeHtml(decision.contactEmail)}.</p>
<p>L’équipe UL Docs</p>`,
    },
    `${decision.decision} — ${decision.titreDocument}`,
  );
}
