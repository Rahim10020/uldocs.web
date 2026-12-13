import * as Sentry from "@sentry/nextjs";
import type { Instrumentation } from "next";
import { isSentryEnabled } from "./lib/sentry-config";

export async function register() {
  if (!isSentryEnabled()) {
    return;
  }

  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    await import("./sentry.edge.config");
  }
}

export const onRequestError: Instrumentation.onRequestError = (
  error,
  request,
  context,
) => {
  if (isSentryEnabled()) {
    Sentry.captureRequestError(error, request, context);
  }
};
