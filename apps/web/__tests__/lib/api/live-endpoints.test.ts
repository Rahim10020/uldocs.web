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
    ["GET", "/moderation/documents?page=1"],
    ["POST", "/notifications/4/read"],
    ["PATCH", "/admin/settings"],
    ["GET", "/admin/users/9"],
    ["GET", "/admin/stats?period=7d"],
    ["GET", "/admin/academic/tree"],
    ["POST", "/admin/academic/facultes/bulk-delete"],
    ["DELETE", "/admin/academic/ues/12"],
    ["POST", "/auth/2fa/challenge"],
    ["GET", "/auth/2fa/status"],
    ["POST", "/auth/2fa/disable"],
    ["POST", "/support/problem-reports"],
    ["POST", "/support/copyright-reports"],
    ["GET", "/admin/copyright-reports"],
    ["PATCH", "/admin/copyright-reports/4"],
  ])("%s %s est servi par l'API réelle", (method, path) => {
    expect(isLiveEndpoint(method, path)).toBe(true);
  });

  it.each([
    ["GET", "/documents/abc"],
    ["GET", "/documents/12/extra"],
    ["POST", "/documents/12/reaction"],
    ["DELETE", "/admin/users/9"],
    ["GET", "/admin/copyright-reports/abc"],
    ["GET", "/route-inconnue"],
  ])("%s %s reste mocké", (method, path) => {
    expect(isLiveEndpoint(method, path)).toBe(false);
  });
});
