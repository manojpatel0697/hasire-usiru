import assert from "node:assert/strict";
import { test } from "node:test";
import { clientIp, readLimited, sameOrigin } from "../../src/server/request.ts";

test("only our own pages may post", () => {
  const host = "hasireusiru.life";
  assert.ok(sameOrigin(new Headers({ origin: "https://hasireusiru.life", host })));
  for (const origin of ["", "null", "https://evil.example"]) {
    assert.equal(sameOrigin(new Headers({ origin, host })), false);
  }
});

test("the visitor's address is the last one, which the host adds", () => {
  assert.equal(clientIp(new Headers({ "x-forwarded-for": "1.1.1.1, 2.2.2.2" })), "2.2.2.2");
  assert.equal(clientIp(new Headers()), "unknown");
});

test("body reader stops at the limit", async () => {
  const post = (body: string) => new Request("http://x", { method: "POST", body });
  assert.equal(await readLimited(post("héllo"), 100), "héllo");
  assert.equal(await readLimited(post("x".repeat(101)), 100), null);
});
