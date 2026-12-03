import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "./src/sentry";

Sentry.init(sentryOptions);
