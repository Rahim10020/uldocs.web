import { Pencil } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { UserAvatar } from "@/components/ui/user-avatar";
import { routes } from "@/lib/routes";

type ProfileHeaderUser = {
  nom: string;
  avatarUrl: string | null;
  role?: string;
};

type ProfileHeaderProps = {
  user: ProfileHeaderUser;
  academicLabel: string | null;
  isAcademicLoading: boolean;
  /** `null` tant que le classement n'est pas chargé : la ligne est masquée. */
  rank: { position: number; totalContributors: number } | null;
  /** Masque les actions réservées au propriétaire du profil. */
  editable?: boolean;
};

/** En-tête du profil : identité, cursus et actions du propriétaire. */
export function ProfileHeader({
  user,
  academicLabel,
  isAcademicLoading,
  rank,
  editable = true,
}: ProfileHeaderProps) {
  return (
    <section className="flex items-start justify-between gap-4">
      <div className="flex min-w-0 items-start gap-4">
        <UserAvatar
          nom={user.nom}
          avatarUrl={user.avatarUrl}
          className="size-16 text-xl sm:size-20 sm:text-2xl"
        />
        <div className="min-w-0">
          <h1 className="text-lg font-bold tracking-tight text-black sm:text-3xl">
            {user.nom}
          </h1>
          {user.role === "admin" ? (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary-10 px-3 py-1 text-xs font-semibold text-primary">
                Administrateur
              </span>
            </div>
          ) : null}
          {academicLabel ? (
            <p className="mt-1 text-sm text-black-60 sm:text-base">
              {academicLabel}
            </p>
          ) : editable && !isAcademicLoading ? (
            <Link
              href={routes.profileEdit}
              className="mt-1 inline-block text-sm font-medium text-primary hover:text-primary-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40"
            >
              Complète tes informations académiques
            </Link>
          ) : null}
          {rank ? (
            <p className="mt-1 text-xs text-black-50 sm:text-sm">
              #{rank.position} sur {rank.totalContributors} contributeurs
            </p>
          ) : null}
        </div>
      </div>

      {editable ? (
        <ButtonLink
          href={routes.profileEdit}
          variant="secondary"
          size="sm"
          className="shrink-0"
        >
          <Pencil aria-hidden className="size-4" />
          <span>Modifier</span>
        </ButtonLink>
      ) : null}
    </section>
  );
}
