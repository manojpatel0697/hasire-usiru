import assert from "node:assert/strict";
import { test } from "node:test";
import { readEnv } from "../../src/server/env.ts";

test("the site address comes from SITE_URL, or else is the planned domain", () => {
  assert.equal(readEnv({ SITE_URL: "https://a.example/" }).siteUrl, "https://a.example");
  assert.equal(readEnv({}).siteUrl, "https://hasireusiru.life");
});

test("HTTPS is only forced for an https SITE_URL", () => {
  assert.equal(readEnv({ SITE_URL: "https://a.example" }).forceHttps, true);
  assert.equal(readEnv({ SITE_URL: "http://localhost:3100" }).forceHttps, false);
  assert.equal(readEnv({}).forceHttps, false);
});

test("empty settings count as not set", () => {
  const env = readEnv({ GA_ID: "", WHATSAPP_NUMBER: "", MAIL_FROM: "", MAIL_TO: "", MAIL_DRY_RUN: "" });
  assert.deepEqual([env.gaId, env.whatsappNumber, env.mail.from, env.mail.to], Array(4).fill(undefined));
  assert.equal(env.mail.dryRun, false);
  assert.equal(readEnv({ WHATSAPP_NUMBER: "+91 98765" }).whatsappNumber, "9198765");
});
