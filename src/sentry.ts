import * as Sentry from "@sentry/nextjs";

export const serverSentryOptions = {
  dsn: "https://bebe546c7792f627270ab5c3f5302498@o4512390467420160.ingest.de.sentry.io/4512536719851600",
  // Keep `next dev` from reporting into the shared project.
  enabled: process.env.NODE_ENV === "production",
  tracesSampleRate: 1.0,
};

export const clientSentryOptions = {
  ...serverSentryOptions,
  // Attach sentry-trace/baggage headers to API requests so the frontend
  // transactions link up with the spans of the ave.rs backend.
  tracePropagationTargets: [/^https:\/\/apiv2(-dev)?\.boulderhalle\.app\//],
};

// Segments following these are ids; replacing them keeps span names low-cardinality
// so Sentry can group them, mirroring the backend's `{id}` / `{rev_id}` route params.
const idSegmentParents = new Set(["objects", "patches", "public-profile"]);

function routeName(url: URL, apiHost: string): string {
  const prefix = new URL(apiHost).pathname.replace(/\/$/, "");
  const path = url.pathname.startsWith(prefix) ? url.pathname.slice(prefix.length) : url.pathname;
  const segments = path.split("/");
  return segments.map((segment, index) => (index > 0 && idSegmentParents.has(segments[index - 1]) ? ":id" : segment)).join("/");
}

/**
 * Every Avers request starts its own trace, so each one shows up under the same
 * `avers.request` op and route name, with the backend spans it caused below it.
 * Avers saves are debounced and happen long after the user interaction anyway, so
 * attaching them to a pageload/navigation trace would not group them meaningfully.
 */
export function tracedFetch(apiHost: string): typeof window.fetch {
  return (input, init) => {
    const url = new URL(input instanceof Request ? input.url : input.toString(), window.location.href);
    const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
    return Sentry.startNewTrace(() =>
      Sentry.startSpan({ name: `${method} ${routeName(url, apiHost)}`, op: "avers.request", forceTransaction: true }, () =>
        window.fetch(input, init),
      ),
    );
  };
}
