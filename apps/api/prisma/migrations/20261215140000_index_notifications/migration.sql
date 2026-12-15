-- Liste et compteur des notifications d'un compte (du plus récent au plus ancien).
CREATE INDEX "NOTIFICATION_utilisateur_id_date_creation_idx" ON "NOTIFICATION"("utilisateur_id", "date_creation");
