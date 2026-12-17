const { withSentryConfig } = require("@sentry/nextjs/config");

module.exports = withSentryConfig(
  {
    compiler: {
      styledComponents: true,
    },
    experimental: {
      // TypeScript 7 (native Go port) no longer ships the JS compiler API Next.js uses for type checking.
      useTypeScriptCli: true,
    },
  },
  {
    // org, project and authToken are read from SENTRY_ORG, SENTRY_PROJECT and
    // SENTRY_AUTH_TOKEN; without them the build succeeds but skips the source map upload.
    silent: !process.env.CI,
    widenClientFileUpload: true,
    // On Vercel the SDK otherwise generates an App Router `app/sentry-tunnel/route.ts`, whose
    // Next-generated route validator has unused imports and fails our `noUnusedLocals` type check.
    tunnelRoute: false,
  },
);
