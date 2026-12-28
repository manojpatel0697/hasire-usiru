const ANALYTICS_HOSTS = "https://www.googletagmanager.com https://*.google-analytics.com";

type Options = { nonce: string; isDevelopment: boolean; analytics: boolean; forceHttps: boolean };

/** Content Security Policy: only scripts we rendered, marked with this request's nonce, may run. */
export function contentSecurityPolicy({ nonce, isDevelopment, analytics, forceHttps }: Options): string {
  const analyticsHosts = analytics ? ` ${ANALYTICS_HOSTS}` : "";
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDevelopment ? " 'unsafe-eval'" : ""}`,
    isDevelopment ? "style-src 'self' 'unsafe-inline'" : `style-src 'self' 'nonce-${nonce}'`,
    "style-src-attr 'unsafe-inline'", // next/image sets inline style attributes
    `img-src 'self' data:${analyticsHosts}`,
    "media-src 'self'",
    "font-src 'self'",
    `connect-src 'self'${analyticsHosts}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(forceHttps ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}
