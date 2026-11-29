"use client";

import type { Route } from "next";
import { withNextPath } from "@/lib/next-path";
import { routes } from "@/lib/routes";
import { useSession } from "./use-session";

/**
 * Retourne `/documents/nouveau` si l'utilisateur est connecté, sinon
 * l'URL de connexion avec redirection vers `/documents/nouveau`.
 */
export function useContributeHref(): Route {
  const { isAuthenticated } = useSession();

  return isAuthenticated
    ? routes.newDocument
    : withNextPath(routes.login, routes.newDocument);
}
