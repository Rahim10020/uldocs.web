import { isProduction } from "../config/env.js";

/**
 * Envoi de l'email de réinitialisation.
 *
 * Aucun fournisseur d'email n'est encore configuré (dépendance à valider dans
 * `docs/dependencies.md`). En développement, le lien est écrit dans la
 * console ; en production, rien n'est envoyé et le jeton n'est jamais journalisé.
 */
export async function sendPasswordResetEmail(
  email: string,
  link: string,
): Promise<void> {
  if (isProduction) {
    console.warn(
      "[mailer] Aucun fournisseur d'email configuré : email de réinitialisation non envoyé.",
    );
    return;
  }

  console.info(
    `[mailer] Réinitialisation du mot de passe pour ${email} : ${link}`,
  );
}
