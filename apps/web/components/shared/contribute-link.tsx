"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { ButtonLink } from "@/components/ui/button";
import { useContributeHref } from "@/hooks/use-contribute-href";

type ContributeLinkProps = Omit<ComponentProps<typeof Link>, "href">;

/** Lien vers le parcours de contribution, ouvrant la connexion si déconnecté. */
export function ContributeLink({ children, ...props }: ContributeLinkProps) {
  const href = useContributeHref();

  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}

type ContributeButtonLinkProps = Omit<
  ComponentProps<typeof ButtonLink>,
  "href"
>;

/** Bouton-lien vers le parcours de contribution, ouvrant la connexion si déconnecté. */
export function ContributeButtonLink({
  children,
  ...props
}: ContributeButtonLinkProps) {
  const href = useContributeHref();

  return (
    <ButtonLink href={href} {...props}>
      {children}
    </ButtonLink>
  );
}
