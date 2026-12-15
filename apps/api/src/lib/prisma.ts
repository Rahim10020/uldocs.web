import { PrismaPg } from "@prisma/adapter-pg";
import { type Prisma, PrismaClient } from "../generated/prisma/client.js";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL est requis pour initialiser Prisma.");
  }

  const adapter = new PrismaPg({
    connectionString,
    // Garde une connexion ouverte une minute entre deux requêtes (10 s par
    // défaut) : en ouvrir une nouvelle coûte plusieurs allers-retours (TLS).
    // Reste bien en dessous de la mise en veille de Neon (5 min).
    idleTimeoutMillis: 60_000,
  });
  return new PrismaClient({ adapter });
}

/**
 * Client Prisma partagé, créé au premier usage : importer un module qui en
 * dépend ne demande pas de base de données (tests, outils).
 */
export function getPrisma(): PrismaClient {
  globalForPrisma.prisma ??= createPrismaClient();
  return globalForPrisma.prisma;
}

/**
 * Délais des transactions interactives. Le défaut de Prisma (5 s) est trop
 * court face à la latence d'une base distante : une décision de modération
 * enchaîne plusieurs allers-retours. Au-delà, tout est annulé (atomicité).
 */
export const TRANSACTION_OPTIONS = {
  maxWait: 10_000,
  timeout: 20_000,
} as const;

/** Transaction interactive avec les délais de l'application. */
export function runTransaction<T>(
  work: (tx: Prisma.TransactionClient) => Promise<T>,
): Promise<T> {
  return getPrisma().$transaction(work, TRANSACTION_OPTIONS);
}
