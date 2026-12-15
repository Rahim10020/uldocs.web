import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import { app } from "../app.js";
import { getCurrentSession } from "../services/auth-service.js";

vi.mock("../services/auth-service.js", () => ({
  getCurrentSession: vi.fn(),
}));

describe("GET /health", () => {
  it("returns ok: true", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });

  it("ne cherche pas la session, même avec un cookie", async () => {
    const res = await request(app)
      .get("/health")
      .set("Cookie", "uldDocs_session=jeton");

    expect(res.status).toBe(200);
    expect(getCurrentSession).not.toHaveBeenCalled();
  });
});
