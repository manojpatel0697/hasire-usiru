import type { NextConfig } from "next";

// Vercel builds and compresses its own way. These settings are for running on a server.
const onServer: NextConfig = process.env.VERCEL
  ? {}
  : {
      output: "standalone",
      compress: false, // Caddy compresses in front of the app
      // The tracer misses sharp's native libraries, which silently turns off image resizing.
      outputFileTracingIncludes: { "/**": ["node_modules/sharp/**/*", "node_modules/@img/**/*"] },
    };

const config: NextConfig = {
  ...onServer,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: { formats: ["image/webp"], qualities: [75, 82], minimumCacheTTL: 2678400, maximumDiskCacheSize: 500_000_000 },
  // This page was on the first published version of the site.
  async redirects() {
    return [{ source: "/start-at-home", destination: "/green-gang", permanent: false }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
      { source: "/films/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
    ];
  },
};

export default config;
