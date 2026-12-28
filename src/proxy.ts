import { NextResponse, type NextRequest } from "next/server";
import { contentSecurityPolicy } from "@/server/csp";
import { readEnv } from "@/server/env";

/** Gives every page request a fresh nonce and the security policy that goes with it. */
export function proxy(request: NextRequest) {
  const { isDevelopment, gaId, forceHttps } = readEnv();
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = contentSecurityPolicy({ nonce, isDevelopment, analytics: Boolean(gaId), forceHttps });

  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|films|favicon.ico|icon.png|apple-icon.png|og.jpg).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
