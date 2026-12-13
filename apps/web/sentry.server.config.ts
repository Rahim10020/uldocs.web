import * as Sentry from "@sentry/nextjs";
import { isSentryEnabled, sentryOptions } from "./lib/sentry-config";

if (isSentryEnabled()) {
  Sentry.init({
    ...sentryOptions,
    includeServerName: false,
  });
}
