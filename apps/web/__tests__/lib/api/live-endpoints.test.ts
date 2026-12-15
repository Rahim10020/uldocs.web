import { describe, expect, it } from "vitest";
import { isLiveEndpoint } from "@/lib/api/live-endpoints";

describe("isLiveEndpoint", () => {
  it.each([
    ["GET", "/documents?q=droit&page=2"],
    ["GET", "/documents/12"],
    ["PUT", "/documents/12/reaction"],
    ["GET", "/documents/mine?page=1"],
    ["GET", "/users/4"],
    ["GET", "/users/4/documents?page=1"],
    ["get", "/academic/tree"],
    ["GET", "/reports?statut=ouvert"],
    ["PATCH", "/reports/3"],
    ["POST", "/moderation/actions"],
  ])("%s %s est servi par l'API réelle", (method, path) => {
    expect(isLiveEndpoint(method, path)).toBe(true);
  });

  it.each([
    ["GET", "/documents/abc"],
    ["GET", "/documents/12/extra"],
    ["POST", "/documents/12/reaction"],
    ["GET", "/admin/stats"],
    ["PATCH", "/admin/settings"],
    ["GET", "/admin/academic/tree"],
  ])("%s %s reste mocké", (method, path) => {
    expect(isLiveEndpoint(method, path)).toBe(false);
  });
});
