type Vars = Record<string, string | undefined>;

/** The only place that reads settings. Each one is described in .env.example. */
export function readEnv(vars: Vars = process.env) {
  return {
    isDevelopment: vars.NODE_ENV === "development",
    siteUrl: (vars.SITE_URL || "https://hasireusiru.life").replace(/\/$/, ""),
    /** Only an address we were given counts: a local production run has no HTTPS to upgrade to. */
    forceHttps: Boolean(vars.SITE_URL?.startsWith("https://")),
    version: vars.APP_VERSION ?? "dev",
    gaId: vars.GA_ID || undefined,
    whatsappNumber: vars.WHATSAPP_NUMBER?.replace(/\D/g, "") || undefined,
    mail: {
      region: vars.AWS_REGION || "ap-south-1",
      from: vars.MAIL_FROM || undefined,
      to: vars.MAIL_TO || undefined,
      dryRun: vars.MAIL_DRY_RUN === "1",
    },
  };
}
