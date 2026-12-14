-- CreateEnum
CREATE TYPE "categorie_faculte" AS ENUM ('faculte', 'ecole', 'institut');

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('etudiant', 'moderateur', 'admin');

-- CreateEnum
CREATE TYPE "StatutUtilisateur" AS ENUM ('actif', 'suspendu', 'supprime');

-- CreateEnum
CREATE TYPE "TypeDocument" AS ENUM ('cours', 'annale', 'corrige', 'resume', 'td', 'autre');

-- CreateEnum
CREATE TYPE "FormatDocument" AS ENUM ('pdf', 'docx', 'pptx', 'image');

-- CreateEnum
CREATE TYPE "StatutDocument" AS ENUM ('en_attente', 'valide', 'signale', 'retire');

-- CreateEnum
CREATE TYPE "VoteDocument" AS ENUM ('utile', 'inutile');

-- CreateEnum
CREATE TYPE "MotifSignalement" AS ENUM ('contenu_illegal', 'erreur', 'doublon', 'mal_classe', 'qualite', 'droit_auteur', 'autre');

-- CreateEnum
CREATE TYPE "StatutSignalement" AS ENUM ('ouvert', 'en_cours', 'traite', 'rejete');

-- CreateEnum
CREATE TYPE "ActionModeration" AS ENUM ('valider', 'retirer', 'avertir', 'suspendre', 'bannir');

-- CreateEnum
CREATE TYPE "StatutDemandeRetrait" AS ENUM ('en_attente', 'retiree', 'refusee');

-- CreateEnum
CREATE TYPE "ActionDemandeRetrait" AS ENUM ('retirer', 'refuser');

-- CreateEnum
CREATE TYPE "SujetSupport" AS ENUM ('bug', 'document', 'compte', 'autre');

-- CreateTable
CREATE TABLE "FACULTE" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "categorie" "categorie_faculte" NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FACULTE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FILIERE" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "code" TEXT,
    "faculte_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FILIERE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NIVEAU" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "ordre" INTEGER NOT NULL,
    "filiere_id" INTEGER NOT NULL,

    CONSTRAINT "NIVEAU_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SEMESTRE" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "ordre" INTEGER NOT NULL,
    "niveau_id" INTEGER NOT NULL,

    CONSTRAINT "SEMESTRE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UE" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "code" TEXT,
    "aliases" TEXT,
    "semestre_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ENSEIGNANT" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "faculte_id" INTEGER,
    "email" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ENSEIGNANT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UTILISATEUR" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "mot_de_passe_hash" TEXT NOT NULL,
    "avatar_url" TEXT,
    "role" "Role" NOT NULL DEFAULT 'etudiant',
    "statut" "StatutUtilisateur" NOT NULL DEFAULT 'actif',
    "faculte_id" INTEGER,
    "filiere_id" INTEGER,
    "niveau_id" INTEGER,
    "email_verifie" BOOLEAN NOT NULL DEFAULT false,
    "points" INTEGER NOT NULL DEFAULT 0,
    "date_inscription" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "derniere_connexion" TIMESTAMP(3),

    CONSTRAINT "UTILISATEUR_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DOCUMENT" (
    "id" SERIAL NOT NULL,
    "titre" TEXT NOT NULL,
    "description" TEXT,
    "type" "TypeDocument" NOT NULL,
    "ue_id" INTEGER NOT NULL,
    "enseignant_id" INTEGER,
    "annee_academique" TEXT NOT NULL,
    "fichier_url" TEXT NOT NULL,
    "format" "FormatDocument" NOT NULL,
    "taille_ko" INTEGER NOT NULL,
    "nb_pages" INTEGER,
    "langue" TEXT NOT NULL DEFAULT 'fr',
    "uploader_id" INTEGER NOT NULL,
    "statut" "StatutDocument" NOT NULL DEFAULT 'en_attente',
    "nb_vues" INTEGER NOT NULL DEFAULT 0,
    "nb_telechargements" INTEGER NOT NULL DEFAULT 0,
    "note_moyenne" DECIMAL(3,2) NOT NULL DEFAULT 0,
    "date_upload" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "date_mise_a_jour" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DOCUMENT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TAG" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TAG_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DOCUMENT_TAG" (
    "document_id" INTEGER NOT NULL,
    "tag_id" INTEGER NOT NULL,

    CONSTRAINT "DOCUMENT_TAG_pkey" PRIMARY KEY ("document_id","tag_id")
);

-- CreateTable
CREATE TABLE "VERSION_DOCUMENT" (
    "id" SERIAL NOT NULL,
    "document_id" INTEGER NOT NULL,
    "fichier_url" TEXT NOT NULL,
    "taille_ko" INTEGER,
    "commentaire" TEXT,
    "uploade_par" INTEGER,
    "date_version" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VERSION_DOCUMENT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NOTATION" (
    "document_id" INTEGER NOT NULL,
    "utilisateur_id" INTEGER NOT NULL,
    "note" INTEGER NOT NULL,
    "commentaire" TEXT,
    "date_notation" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "NOTATION_pkey" PRIMARY KEY ("document_id","utilisateur_id")
);

-- CreateTable
CREATE TABLE "REACTION" (
    "document_id" INTEGER NOT NULL,
    "utilisateur_id" INTEGER NOT NULL,
    "valeur" "VoteDocument" NOT NULL,
    "date_reaction" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "REACTION_pkey" PRIMARY KEY ("document_id","utilisateur_id")
);

-- CreateTable
CREATE TABLE "COMMENTAIRE" (
    "id" SERIAL NOT NULL,
    "document_id" INTEGER NOT NULL,
    "utilisateur_id" INTEGER NOT NULL,
    "parent_id" INTEGER,
    "contenu" TEXT NOT NULL,
    "statut" TEXT NOT NULL DEFAULT 'visible',
    "date_commentaire" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "COMMENTAIRE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FAVORI" (
    "utilisateur_id" INTEGER NOT NULL,
    "document_id" INTEGER NOT NULL,
    "date_ajout" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FAVORI_pkey" PRIMARY KEY ("utilisateur_id","document_id")
);

-- CreateTable
CREATE TABLE "TELECHARGEMENT" (
    "id" SERIAL NOT NULL,
    "document_id" INTEGER NOT NULL,
    "utilisateur_id" INTEGER,
    "date_telechargement" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ip" TEXT,

    CONSTRAINT "TELECHARGEMENT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SIGNALEMENT" (
    "id" SERIAL NOT NULL,
    "document_id" INTEGER NOT NULL,
    "signaleur_id" INTEGER NOT NULL,
    "motif" "MotifSignalement" NOT NULL,
    "commentaire" TEXT,
    "statut" "StatutSignalement" NOT NULL DEFAULT 'ouvert',
    "traite_par" INTEGER,
    "date_signalement" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "date_traitement" TIMESTAMP(3),

    CONSTRAINT "SIGNALEMENT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MODERATION_ACTION" (
    "id" SERIAL NOT NULL,
    "moderateur_id" INTEGER NOT NULL,
    "document_id" INTEGER,
    "utilisateur_cible_id" INTEGER,
    "action" "ActionModeration" NOT NULL,
    "raison" TEXT,
    "date_action" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MODERATION_ACTION_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JOURNAL_AUDIT" (
    "id" SERIAL NOT NULL,
    "utilisateur_id" INTEGER,
    "action" TEXT NOT NULL,
    "cible_type" TEXT,
    "cible_id" INTEGER,
    "details" TEXT,
    "ip" TEXT,
    "date_action" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "JOURNAL_AUDIT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BADGE" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT,
    "icone_url" TEXT,
    "condition_type" TEXT NOT NULL,
    "condition_valeur" INTEGER,
    "points_recompense" INTEGER NOT NULL DEFAULT 0,
    "actif" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BADGE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UTILISATEUR_BADGE" (
    "id" SERIAL NOT NULL,
    "utilisateur_id" INTEGER NOT NULL,
    "badge_id" INTEGER NOT NULL,
    "date_obtention" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "attribue_par" INTEGER,

    CONSTRAINT "UTILISATEUR_BADGE_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HISTORIQUE_POINTS" (
    "id" SERIAL NOT NULL,
    "utilisateur_id" INTEGER NOT NULL,
    "points" INTEGER NOT NULL,
    "raison" TEXT NOT NULL,
    "reference_type" TEXT,
    "reference_id" INTEGER,
    "date_ajout" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HISTORIQUE_POINTS_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NOTIFICATION" (
    "id" SERIAL NOT NULL,
    "utilisateur_id" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "titre" TEXT NOT NULL,
    "message" TEXT,
    "lien" TEXT,
    "lue" BOOLEAN NOT NULL DEFAULT false,
    "date_creation" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "NOTIFICATION_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SESSION" (
    "id" SERIAL NOT NULL,
    "utilisateur_id" INTEGER NOT NULL,
    "identifiant_hash" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_seen_at" TIMESTAMP(3),
    "ip_hash" TEXT,
    "user_agent" TEXT,

    CONSTRAINT "SESSION_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PREFERENCE_UTILISATEUR" (
    "utilisateur_id" INTEGER NOT NULL,
    "langue" TEXT NOT NULL DEFAULT 'fr',
    "notifications_email" BOOLEAN NOT NULL DEFAULT true,
    "notifications_nouvelles_documents" BOOLEAN NOT NULL DEFAULT true,
    "notifications_reponses" BOOLEAN NOT NULL DEFAULT true,
    "date_mise_a_jour" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PREFERENCE_UTILISATEUR_pkey" PRIMARY KEY ("utilisateur_id")
);

-- CreateTable
CREATE TABLE "ADMIN_SETTING" (
    "cle" TEXT NOT NULL,
    "valeur" JSONB NOT NULL,
    "date_mise_a_jour" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "mis_a_jour_par" INTEGER,

    CONSTRAINT "ADMIN_SETTING_pkey" PRIMARY KEY ("cle")
);

-- CreateTable
CREATE TABLE "DEMANDE_RETRAIT" (
    "id" SERIAL NOT NULL,
    "nom_complet" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "document_url" TEXT NOT NULL,
    "titre_document" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "certification" BOOLEAN NOT NULL DEFAULT false,
    "preuve_object_key" TEXT,
    "preuve_nom" TEXT,
    "preuve_taille_ko" INTEGER,
    "statut" "StatutDemandeRetrait" NOT NULL DEFAULT 'en_attente',
    "traite_par" INTEGER,
    "decision" "ActionDemandeRetrait",
    "raison_decision" TEXT,
    "date_soumission" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "date_traitement" TIMESTAMP(3),

    CONSTRAINT "DEMANDE_RETRAIT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SUPPORT_REPORT" (
    "id" SERIAL NOT NULL,
    "sujet" "SujetSupport" NOT NULL,
    "details" TEXT NOT NULL,
    "email" TEXT,
    "document_url" TEXT,
    "utilisateur_id" INTEGER,
    "date_creation" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SUPPORT_REPORT_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TWO_FACTOR_ACCOUNT" (
    "utilisateur_id" INTEGER NOT NULL,
    "secret_chiffre" TEXT NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "recovery_code_hashes" JSONB NOT NULL DEFAULT '[]',
    "date_activation" TIMESTAMP(3),
    "date_mise_a_jour" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TWO_FACTOR_ACCOUNT_pkey" PRIMARY KEY ("utilisateur_id")
);

-- CreateTable
CREATE TABLE "PASSWORD_RESET_TOKEN" (
    "id" SERIAL NOT NULL,
    "utilisateur_id" INTEGER NOT NULL,
    "token_hash" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "used_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PASSWORD_RESET_TOKEN_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FACULTE_nom_key" ON "FACULTE"("nom");

-- CreateIndex
CREATE UNIQUE INDEX "FACULTE_code_key" ON "FACULTE"("code");

-- CreateIndex
CREATE UNIQUE INDEX "FILIERE_nom_faculte_id_key" ON "FILIERE"("nom", "faculte_id");

-- CreateIndex
CREATE UNIQUE INDEX "UE_nom_semestre_id_key" ON "UE"("nom", "semestre_id");

-- CreateIndex
CREATE UNIQUE INDEX "UTILISATEUR_email_key" ON "UTILISATEUR"("email");

-- CreateIndex
CREATE INDEX "DOCUMENT_titre_idx" ON "DOCUMENT"("titre");

-- CreateIndex
CREATE INDEX "DOCUMENT_statut_date_upload_idx" ON "DOCUMENT"("statut", "date_upload");

-- CreateIndex
CREATE INDEX "DOCUMENT_ue_id_statut_idx" ON "DOCUMENT"("ue_id", "statut");

-- CreateIndex
CREATE INDEX "DOCUMENT_uploader_id_idx" ON "DOCUMENT"("uploader_id");

-- CreateIndex
CREATE UNIQUE INDEX "TAG_nom_key" ON "TAG"("nom");

-- CreateIndex
CREATE INDEX "SIGNALEMENT_statut_date_signalement_idx" ON "SIGNALEMENT"("statut", "date_signalement");

-- CreateIndex
CREATE INDEX "JOURNAL_AUDIT_date_action_idx" ON "JOURNAL_AUDIT"("date_action");

-- CreateIndex
CREATE INDEX "JOURNAL_AUDIT_utilisateur_id_date_action_idx" ON "JOURNAL_AUDIT"("utilisateur_id", "date_action");

-- CreateIndex
CREATE UNIQUE INDEX "BADGE_nom_key" ON "BADGE"("nom");

-- CreateIndex
CREATE UNIQUE INDEX "UTILISATEUR_BADGE_utilisateur_id_badge_id_key" ON "UTILISATEUR_BADGE"("utilisateur_id", "badge_id");

-- CreateIndex
CREATE UNIQUE INDEX "SESSION_identifiant_hash_key" ON "SESSION"("identifiant_hash");

-- CreateIndex
CREATE INDEX "SESSION_utilisateur_id_expires_at_idx" ON "SESSION"("utilisateur_id", "expires_at");

-- CreateIndex
CREATE INDEX "DEMANDE_RETRAIT_statut_date_soumission_idx" ON "DEMANDE_RETRAIT"("statut", "date_soumission");

-- CreateIndex
CREATE UNIQUE INDEX "PASSWORD_RESET_TOKEN_token_hash_key" ON "PASSWORD_RESET_TOKEN"("token_hash");

-- CreateIndex
CREATE INDEX "PASSWORD_RESET_TOKEN_utilisateur_id_expires_at_idx" ON "PASSWORD_RESET_TOKEN"("utilisateur_id", "expires_at");

-- AddForeignKey
ALTER TABLE "FILIERE" ADD CONSTRAINT "FILIERE_faculte_id_fkey" FOREIGN KEY ("faculte_id") REFERENCES "FACULTE"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NIVEAU" ADD CONSTRAINT "NIVEAU_filiere_id_fkey" FOREIGN KEY ("filiere_id") REFERENCES "FILIERE"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SEMESTRE" ADD CONSTRAINT "SEMESTRE_niveau_id_fkey" FOREIGN KEY ("niveau_id") REFERENCES "NIVEAU"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UE" ADD CONSTRAINT "UE_semestre_id_fkey" FOREIGN KEY ("semestre_id") REFERENCES "SEMESTRE"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ENSEIGNANT" ADD CONSTRAINT "ENSEIGNANT_faculte_id_fkey" FOREIGN KEY ("faculte_id") REFERENCES "FACULTE"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UTILISATEUR" ADD CONSTRAINT "UTILISATEUR_faculte_id_fkey" FOREIGN KEY ("faculte_id") REFERENCES "FACULTE"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UTILISATEUR" ADD CONSTRAINT "UTILISATEUR_filiere_id_fkey" FOREIGN KEY ("filiere_id") REFERENCES "FILIERE"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UTILISATEUR" ADD CONSTRAINT "UTILISATEUR_niveau_id_fkey" FOREIGN KEY ("niveau_id") REFERENCES "NIVEAU"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DOCUMENT" ADD CONSTRAINT "DOCUMENT_ue_id_fkey" FOREIGN KEY ("ue_id") REFERENCES "UE"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DOCUMENT" ADD CONSTRAINT "DOCUMENT_enseignant_id_fkey" FOREIGN KEY ("enseignant_id") REFERENCES "ENSEIGNANT"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DOCUMENT" ADD CONSTRAINT "DOCUMENT_uploader_id_fkey" FOREIGN KEY ("uploader_id") REFERENCES "UTILISATEUR"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DOCUMENT_TAG" ADD CONSTRAINT "DOCUMENT_TAG_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "DOCUMENT"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DOCUMENT_TAG" ADD CONSTRAINT "DOCUMENT_TAG_tag_id_fkey" FOREIGN KEY ("tag_id") REFERENCES "TAG"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VERSION_DOCUMENT" ADD CONSTRAINT "VERSION_DOCUMENT_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "DOCUMENT"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VERSION_DOCUMENT" ADD CONSTRAINT "VERSION_DOCUMENT_uploade_par_fkey" FOREIGN KEY ("uploade_par") REFERENCES "UTILISATEUR"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NOTATION" ADD CONSTRAINT "NOTATION_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "DOCUMENT"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NOTATION" ADD CONSTRAINT "NOTATION_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "REACTION" ADD CONSTRAINT "REACTION_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "DOCUMENT"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "REACTION" ADD CONSTRAINT "REACTION_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "COMMENTAIRE" ADD CONSTRAINT "COMMENTAIRE_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "DOCUMENT"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "COMMENTAIRE" ADD CONSTRAINT "COMMENTAIRE_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "COMMENTAIRE" ADD CONSTRAINT "COMMENTAIRE_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "COMMENTAIRE"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FAVORI" ADD CONSTRAINT "FAVORI_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FAVORI" ADD CONSTRAINT "FAVORI_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "DOCUMENT"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TELECHARGEMENT" ADD CONSTRAINT "TELECHARGEMENT_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "DOCUMENT"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TELECHARGEMENT" ADD CONSTRAINT "TELECHARGEMENT_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SIGNALEMENT" ADD CONSTRAINT "SIGNALEMENT_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "DOCUMENT"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SIGNALEMENT" ADD CONSTRAINT "SIGNALEMENT_signaleur_id_fkey" FOREIGN KEY ("signaleur_id") REFERENCES "UTILISATEUR"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SIGNALEMENT" ADD CONSTRAINT "SIGNALEMENT_traite_par_fkey" FOREIGN KEY ("traite_par") REFERENCES "UTILISATEUR"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MODERATION_ACTION" ADD CONSTRAINT "MODERATION_ACTION_moderateur_id_fkey" FOREIGN KEY ("moderateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MODERATION_ACTION" ADD CONSTRAINT "MODERATION_ACTION_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "DOCUMENT"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MODERATION_ACTION" ADD CONSTRAINT "MODERATION_ACTION_utilisateur_cible_id_fkey" FOREIGN KEY ("utilisateur_cible_id") REFERENCES "UTILISATEUR"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JOURNAL_AUDIT" ADD CONSTRAINT "JOURNAL_AUDIT_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UTILISATEUR_BADGE" ADD CONSTRAINT "UTILISATEUR_BADGE_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UTILISATEUR_BADGE" ADD CONSTRAINT "UTILISATEUR_BADGE_badge_id_fkey" FOREIGN KEY ("badge_id") REFERENCES "BADGE"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UTILISATEUR_BADGE" ADD CONSTRAINT "UTILISATEUR_BADGE_attribue_par_fkey" FOREIGN KEY ("attribue_par") REFERENCES "UTILISATEUR"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HISTORIQUE_POINTS" ADD CONSTRAINT "HISTORIQUE_POINTS_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NOTIFICATION" ADD CONSTRAINT "NOTIFICATION_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SESSION" ADD CONSTRAINT "SESSION_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PREFERENCE_UTILISATEUR" ADD CONSTRAINT "PREFERENCE_UTILISATEUR_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ADMIN_SETTING" ADD CONSTRAINT "ADMIN_SETTING_mis_a_jour_par_fkey" FOREIGN KEY ("mis_a_jour_par") REFERENCES "UTILISATEUR"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DEMANDE_RETRAIT" ADD CONSTRAINT "DEMANDE_RETRAIT_traite_par_fkey" FOREIGN KEY ("traite_par") REFERENCES "UTILISATEUR"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SUPPORT_REPORT" ADD CONSTRAINT "SUPPORT_REPORT_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TWO_FACTOR_ACCOUNT" ADD CONSTRAINT "TWO_FACTOR_ACCOUNT_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PASSWORD_RESET_TOKEN" ADD CONSTRAINT "PASSWORD_RESET_TOKEN_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "UTILISATEUR"("id") ON DELETE CASCADE ON UPDATE CASCADE;
