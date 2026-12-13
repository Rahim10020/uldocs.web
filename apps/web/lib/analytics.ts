import type { CaptureResult } from "posthog-js";

export const ANALYTICS_EVENTS = {
  accountRegistered: "account_registered",
  documentDownloaded: "document_downloaded",
  documentSearch: "document_search",
  documentUploaded: "document_uploaded",
  documentViewed: "document_viewed",
} as const;

export type AnalyticsEvent =
  (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

let posthogPromise: Promise<typeof import("posthog-js").default | null> | null =
  null;

export function isAnalyticsEnabled(): boolean {
  return (
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PUBLIC_POSTHOG_ENABLED === "true" &&
    Boolean(process.env.NEXT_PUBLIC_POSTHOG_KEY)
  );
}

export function sanitizeAnalyticsEvent(capture: CaptureResult): CaptureResult {
  capture.properties = { distinct_id: "anonymous" };
  delete capture.$set;
  delete capture.$set_once;
  delete capture.$unset;
  return capture;
}

/** Envoie uniquement un événement approuvé, sans propriétés utilisateur. */
export function trackAnalyticsEvent(event: AnalyticsEvent): void {
  if (!isAnalyticsEnabled()) {
    return;
  }

  void getPosthog()
    .then((posthog) => posthog?.capture(event))
    .catch(() => undefined);
}

function getPosthog(): Promise<typeof import("posthog-js").default | null> {
  if (!posthogPromise) {
    posthogPromise = import("posthog-js")
      .then(({ default: posthog }) => {
        posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "", {
          api_host:
            process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://eu.i.posthog.com",
          autocapture: false,
          capture_pageleave: false,
          capture_pageview: false,
          capture_performance: false,
          capture_exceptions: false,
          disable_session_recording: true,
          capture_heatmaps: false,
          capture_dead_clicks: false,
          ip: false,
          person_profiles: "never",
          persistence: "memory",
          advanced_disable_decide: true,
          advanced_disable_feature_flags: true,
          advanced_disable_feature_flags_on_first_load: true,
          before_send: sanitizeAnalyticsEvent,
        });

        return posthog;
      })
      .catch(() => null);
  }

  return posthogPromise;
}
