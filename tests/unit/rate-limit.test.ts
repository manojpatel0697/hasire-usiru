import assert from "node:assert/strict";
import { test } from "node:test";
import { allowRequest } from "../../src/server/rate-limit.ts";
import { stores } from "./fake-redis.ts";

for (const [name, redis] of stores()) {
  test(`rate limit in ${name} blocks the sixth request, per visitor`, async () => {
    for (let i = 0; i < 5; i++) assert.ok(await allowRequest(`a-${name}`, 5, 3600, redis));
    assert.equal(await allowRequest(`a-${name}`, 5, 3600, redis), false);
    assert.ok(await allowRequest(`b-${name}`, 5, 3600, redis));
  });
}
