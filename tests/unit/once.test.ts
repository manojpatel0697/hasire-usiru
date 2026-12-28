import assert from "node:assert/strict";
import { test } from "node:test";
import { once } from "../../src/server/once.ts";

test("a message is sent a single time, but can be retried after a failure", async () => {
  let n = 0;
  const send = async () => void n++;
  await Promise.all([once("a", send), once("a", send)]);
  await once("a", send);
  assert.equal(n, 1);
  const fail = async () => {
    throw new Error("ses down");
  };
  await assert.rejects(once("b", fail), /ses down/);
  await once("b", send);
  assert.equal(n, 2);
});
