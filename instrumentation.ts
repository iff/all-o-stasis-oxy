import * as Sentry from "@sentry/nextjs";
import { serverSentryOptions } from "./src/sentry";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    Sentry.init(serverSentryOptions);
  }
}

export const onRequestError = Sentry.captureRequestError;
