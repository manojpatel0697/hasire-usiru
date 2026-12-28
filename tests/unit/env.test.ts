import assert from "node:assert/strict";
import { test } from "node:test";
import { readEnv } from "../../src/server/env.ts";

test("the site address comes from SITE_URL, then Vercel, then the planned domain", () => {
  const vercel = { VERCEL_PROJECT_PRODUCTION_URL: "x.vercel.app" };
  assert.equal(readEnv({ SITE_URL: "https://a.example/", ...vercel }).siteUrl, "https://a.example");
  assert.equal(readEnv(vercel).siteUrl, "https://x.vercel.app");
  assert.equal(readEnv({}).siteUrl, "https://hasireusiru.life");
});

test("HTTPS is only forced for an https SITE_URL", () => {
  assert.equal(readEnv({ SITE_URL: "https://a.example" }).forceHttps, true);
  assert.equal(readEnv({ SITE_URL: "http://localhost:3100" }).forceHttps, false);
  assert.equal(readEnv({}).forceHttps, false);
});

test("Redis settings are read under either name, and only as a pair", () => {
  const settings = { url: "https://x", token: "t" };
  assert.deepEqual(readEnv({ KV_REST_API_URL: "https://x", KV_REST_API_TOKEN: "t" }).redis, settings);
  assert.deepEqual(readEnv({ UPSTASH_REDIS_REST_URL: "https://x", UPSTASH_REDIS_REST_TOKEN: "t" }).redis, settings);
  assert.equal(readEnv({ KV_REST_API_URL: "https://x" }).redis, undefined);
});

test("empty settings count as not set", () => {
  const env = readEnv({ GA_ID: "", WHATSAPP_NUMBER: "", MAIL_FROM: "", MAIL_TO: "", MAIL_DRY_RUN: "" });
  assert.deepEqual([env.gaId, env.whatsappNumber, env.mail.from, env.mail.to], Array(4).fill(undefined));
  assert.equal(env.mail.dryRun, false);
  assert.equal(readEnv({ WHATSAPP_NUMBER: "+91 98765" }).whatsappNumber, "9198765");
});
