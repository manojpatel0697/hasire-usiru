type Vars = Record<string, string | undefined>;

/** The only place that reads settings. Each one is described in .env.example. */
export function readEnv(vars: Vars = process.env) {
  // Without SITE_URL, Vercel supplies the live address, so previews and the sitemap still work.
  const vercelHost = vars.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl = vars.SITE_URL || (vercelHost ? `https://${vercelHost}` : "https://hasireusiru.life");

  const redisUrl = vars.KV_REST_API_URL || vars.UPSTASH_REDIS_REST_URL;
  const redisToken = vars.KV_REST_API_TOKEN || vars.UPSTASH_REDIS_REST_TOKEN;

  return {
    isDevelopment: vars.NODE_ENV === "development",
    siteUrl: siteUrl.replace(/\/$/, ""),
    /** Only an address we were given counts: a local production run has no HTTPS to upgrade to. */
    forceHttps: Boolean(vars.SITE_URL?.startsWith("https://")),
    version: vars.APP_VERSION ?? vars.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) ?? "dev",
    gaId: vars.GA_ID || undefined,
    whatsappNumber: vars.WHATSAPP_NUMBER?.replace(/\D/g, "") || undefined,
    mail: {
      region: vars.AWS_REGION || "ap-south-1",
      from: vars.MAIL_FROM || undefined,
      to: vars.MAIL_TO || undefined,
      dryRun: vars.MAIL_DRY_RUN === "1",
    },
    redis: redisUrl && redisToken ? { url: redisUrl, token: redisToken } : undefined,
  };
}
