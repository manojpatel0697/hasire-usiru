import assert from "node:assert/strict";
import { test } from "node:test";
import { once } from "../../src/server/once.ts";
import { fakeRedis, stores } from "./fake-redis.ts";

for (const [name, redis] of stores()) {
  test(`once in ${name} sends a single time, but allows a retry after failure`, async () => {
    let n = 0;
    const send = async () => void n++;
    await Promise.all([once(`c-${name}`, send, redis), once(`c-${name}`, send, redis)]);
    assert.equal(n, 1);
    const fail = async () => {
      throw new Error("ses down");
    };
    await assert.rejects(once(`d-${name}`, fail, redis), /ses down/);
    await once(`d-${name}`, send, redis);
    assert.equal(n, 2);
  });
}

test("another copy of the app does not repeat a sent message, or claim success for one still sending", async () => {
  const redis = fakeRedis();
  await redis("SET", "once:e", "sent");
  await once("e", async () => assert.fail("sent twice"), redis);
  await redis("SET", "once:f", "sending");
  await assert.rejects(
    once("f", async () => assert.fail("sent twice"), redis),
    { name: "Busy" },
  );
});
