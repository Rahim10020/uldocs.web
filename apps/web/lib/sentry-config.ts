export function sanitizeSentryEvent<
  T extends { breadcrumbs?: unknown; request?: unknown; user?: unknown },
>(event: T): T {
  delete event.breadcrumbs;
  delete event.request;
  delete event.user;
  return event;
}

export function isSentryEnabled(): boolean {
  return (
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PUBLIC_SENTRY_ENABLED === "true" &&
    Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN)
  );
}

export const sentryOptions = {
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0,
  maxBreadcrumbs: 0,
  sendClientReports: false,
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: false,
    httpBodies: [],
    urlQueryParams: false,
    databaseQueryData: false,
    queues: false,
    stackFrameVariables: false,
    genAI: { inputs: false, outputs: false },
    mcp: { inputs: false, outputs: false },
  },
  beforeSend: sanitizeSentryEvent,
};
