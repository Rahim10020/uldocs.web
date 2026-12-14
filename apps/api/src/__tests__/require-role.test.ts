import type { NextFunction, Request, Response } from "express";
import type { Role } from "shared";
import { describe, expect, it, vi } from "vitest";
import { requireRole } from "../middleware/auth.js";
import type { CurrentSession } from "../services/auth-service.js";
import type { HttpError } from "../utils/http-error.js";

function run(role: Role | null, allowed: Role[]) {
  const res = {
    locals: role
      ? { auth: { sessionId: 1, user: { role } } as unknown as CurrentSession }
      : {},
  } as unknown as Response;
  const next = vi.fn() as unknown as NextFunction;

  try {
    requireRole(...allowed)({} as Request, res, next);
    return { next, error: null };
  } catch (error) {
    return { next, error: error as HttpError };
  }
}

describe("requireRole", () => {
  it("laisse passer un rôle autorisé", () => {
    const { next, error } = run("admin", ["moderateur", "admin"]);

    expect(error).toBeNull();
    expect(next).toHaveBeenCalledOnce();
  });

  it("refuse un rôle insuffisant avec 403", () => {
    const { next, error } = run("etudiant", ["moderateur", "admin"]);

    expect(error).toMatchObject({ status: 403, code: "FORBIDDEN" });
    expect(next).not.toHaveBeenCalled();
  });

  it("refuse une requête sans session avec 401", () => {
    const { error } = run(null, ["admin"]);

    expect(error).toMatchObject({ status: 401, code: "UNAUTHORIZED" });
  });
});
