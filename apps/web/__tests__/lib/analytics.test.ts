import { afterEach, describe, expect, it, vi } from "vitest";
import { isAnalyticsEnabled, sanitizeAnalyticsEvent } from "@/lib/analytics";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("isAnalyticsEnabled", () => {
  it("reste désactivé hors production", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_ENABLED", "true");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "test-key");

    expect(isAnalyticsEnabled()).toBe(false);
  });

  it("demande une activation explicite et une clé en production", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_ENABLED", "false");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "test-key");
    expect(isAnalyticsEnabled()).toBe(false);

    vi.stubEnv("NEXT_PUBLIC_POSTHOG_ENABLED", "true");
    vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "");
    expect(isAnalyticsEnabled()).toBe(false);

    vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "test-key");
    expect(isAnalyticsEnabled()).toBe(true);
  });
});

describe("sanitizeAnalyticsEvent", () => {
  it("supprime les propriétés utilisateur et remplace l'identifiant par une valeur partagée", () => {
    const event = sanitizeAnalyticsEvent({
      uuid: "event-id",
      event: "document_search",
      properties: {
        distinct_id: "temporary-anonymous-id",
        $current_url: "https://example.com/documents?q=private-search",
        $pathname: "/documents/123",
        documentId: 123,
        title: "Titre privé",
      },
      $set: { email: "private@example.com" },
    });

    expect(event.properties).toEqual({
      distinct_id: "anonymous",
    });
    expect(event.$set).toBeUndefined();
  });
});
