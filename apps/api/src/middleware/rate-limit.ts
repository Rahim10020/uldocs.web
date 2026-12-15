import type { Request, RequestHandler, Response } from "express";
import { HttpError } from "../utils/http-error.js";

type Bucket = { count: number; resetAt: number };

type RateLimitOptions = {
  windowMs: number;
  max: number;
  /** Clé du compteur ; `null` pour ne pas compter la requête. */
  key: (req: Request, res: Response) => string | null;
};

const MAX_BUCKETS = 10_000;
const registry = new Set<Map<string, Bucket>>();

function prune(buckets: Map<string, Bucket>, now: number): void {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) {
      buckets.delete(key);
    }
  }
}

/**
 * Limiteur à fenêtre fixe, en mémoire (une seule instance d'API en V1).
 * Au-delà de `max` requêtes par fenêtre : `429 RATE_LIMITED` et `Retry-After`.
 */
export function rateLimit({
  windowMs,
  max,
  key,
}: RateLimitOptions): RequestHandler {
  const buckets = new Map<string, Bucket>();
  registry.add(buckets);

  return (req, res, next) => {
    const id = key(req, res);

    if (id === null) {
      next();
      return;
    }

    const now = Date.now();

    if (buckets.size > MAX_BUCKETS) {
      prune(buckets, now);
    }

    let bucket = buckets.get(id);

    if (!bucket || bucket.resetAt <= now) {
      bucket = { count: 0, resetAt: now + windowMs };
      buckets.set(id, bucket);
    }

    bucket.count += 1;

    if (bucket.count > max) {
      res.setHeader("Retry-After", Math.ceil((bucket.resetAt - now) / 1000));
      throw new HttpError(
        429,
        "RATE_LIMITED",
        "Trop de tentatives. Réessaie dans quelques minutes.",
      );
    }

    next();
  };
}

export const byIp = (req: Request): string => req.ip ?? "inconnue";

/** Clé IP + email normalisé ; sans email exploitable, la requête n'est pas comptée ici. */
export const byIpAndEmail = (req: Request): string | null => {
  const email = (req.body as { email?: unknown } | undefined)?.email;

  if (typeof email !== "string" || email.trim() === "") {
    return null;
  }

  return `${byIp(req)}|${email.trim().toLowerCase()}`;
};

/** Remet tous les compteurs à zéro (tests). */
export function resetRateLimits(): void {
  for (const buckets of registry) {
    buckets.clear();
  }
}
