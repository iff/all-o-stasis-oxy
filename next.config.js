module.exports = {
  compiler: {
    styledComponents: true,
  },
  experimental: {
    // TypeScript 7 (native Go port) no longer ships the JS compiler API Next.js uses for type checking.
    useTypeScriptCli: true,
  },
};
