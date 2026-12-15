-- Relie une décision de modération au signalement qu'elle traite.
-- Ajout seul : colonne facultative (NULL pour les lignes existantes), index
-- unique (une décision par signalement) et clé étrangère RESTRICT.
ALTER TABLE "MODERATION_ACTION" ADD COLUMN "signalement_id" INTEGER;

CREATE UNIQUE INDEX "MODERATION_ACTION_signalement_id_key" ON "MODERATION_ACTION"("signalement_id");

ALTER TABLE "MODERATION_ACTION" ADD CONSTRAINT "MODERATION_ACTION_signalement_id_fkey" FOREIGN KEY ("signalement_id") REFERENCES "SIGNALEMENT"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
