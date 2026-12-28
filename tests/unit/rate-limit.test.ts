import assert from "node:assert/strict";
import { test } from "node:test";
import { allowRequest } from "../../src/server/rate-limit.ts";

test("the sixth request is blocked, per visitor, until the window ends", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  for (let i = 0; i < 5; i++) assert.ok(allowRequest("a", 5, 3600));
  assert.equal(allowRequest("a", 5, 3600), false);
  assert.ok(allowRequest("b", 5, 3600));
  t.mock.timers.tick(3600 * 1000);
  assert.ok(allowRequest("a", 5, 3600));
});
