import { afterEach, describe, expect, it, vi } from "vitest";
import { isSentryEnabled, sanitizeSentryEvent } from "@/lib/sentry-config";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("isSentryEnabled", () => {
  it("reste désactivé hors production", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_SENTRY_ENABLED", "true");
    vi.stubEnv("NEXT_PUBLIC_SENTRY_DSN", "https://example@sentry.io/1");

    expect(isSentryEnabled()).toBe(false);
  });

  it("demande une activation explicite et un DSN en production", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SENTRY_ENABLED", "false");
    vi.stubEnv("NEXT_PUBLIC_SENTRY_DSN", "https://example@sentry.io/1");
    expect(isSentryEnabled()).toBe(false);

    vi.stubEnv("NEXT_PUBLIC_SENTRY_ENABLED", "true");
    vi.stubEnv("NEXT_PUBLIC_SENTRY_DSN", "");
    expect(isSentryEnabled()).toBe(false);

    vi.stubEnv("NEXT_PUBLIC_SENTRY_DSN", "https://example@sentry.io/1");
    expect(isSentryEnabled()).toBe(true);
  });
});

describe("sanitizeSentryEvent", () => {
  it("retire l'utilisateur, l'URL de requête et les breadcrumbs", () => {
    const event = sanitizeSentryEvent({
      event_id: "event-id",
      request: { url: "/documents/123?q=private-search" },
      user: { id: "user-id", email: "private@example.com" },
      breadcrumbs: [{ message: "Titre de document privé" }],
    });

    expect(event.request).toBeUndefined();
    expect(event.user).toBeUndefined();
    expect(event.breadcrumbs).toBeUndefined();
  });
});
