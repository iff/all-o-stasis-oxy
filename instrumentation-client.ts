import * as Sentry from "@sentry/nextjs";
import { clientSentryOptions } from "./src/sentry";

Sentry.init({
  ...clientSentryOptions,
  integrations: [Sentry.browserTracingIntegration()],
});
