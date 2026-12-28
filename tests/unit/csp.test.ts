import assert from "node:assert/strict";
import { test } from "node:test";
import { contentSecurityPolicy } from "../../src/server/csp.ts";

const live = { nonce: "abc", isDevelopment: false, analytics: false, forceHttps: true };

test("the live policy allows only our own scripts", () => {
  const csp = contentSecurityPolicy(live);
  assert.match(csp, /script-src 'self' 'nonce-abc' 'strict-dynamic';/);
  assert.match(csp, /frame-ancestors 'none'/);
  assert.match(csp, /upgrade-insecure-requests$/);
  assert.doesNotMatch(csp, /google|unsafe-eval/);
});

test("Google is allowed only when analytics is switched on", () => {
  assert.match(
    contentSecurityPolicy({ ...live, analytics: true }),
    /connect-src 'self' https:\/\/www\.googletagmanager\.com/,
  );
});
