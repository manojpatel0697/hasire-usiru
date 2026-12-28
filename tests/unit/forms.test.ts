import assert from "node:assert/strict";
import { test } from "node:test";
import { allowRequest, clientIp, once, readLimited, redisFromEnv, sameOrigin } from "../../lib/guard.ts";
import { enquirySchema, fieldErrors, registrationSchema } from "../../lib/schema.ts";

const valid = {
  name: "Asha Rao", school: "", age: "15", city: "Bengaluru", guardian: "Meera Rao", email: "meera@example.com",
  why: "I like growing food.", impact: "Less waste at lunch.", plans: "Start a compost bay.", consent: true,
};
const errorsFor = (change: object) => {
  const r = registrationSchema.safeParse({ ...valid, ...change });
  return r.success ? {} : fieldErrors(r.error);
};

test("accepts a valid registration and turns age into a number", () => {
  assert.equal(registrationSchema.parse(valid).age, 15);
});
test("requires a guardian only for under 18s", () => {
  assert.ok(errorsFor({ guardian: " " }).guardian);
  assert.deepEqual(errorsFor({ guardian: "", age: "18" }), {});
  assert.ok(errorsFor({ guardian: "", age: "17" }).guardian);
});
test("reports the guardian error together with other errors", () => {
  assert.deepEqual(Object.keys(errorsFor({ guardian: "", city: "" })).sort(), ["city", "guardian"]);
});
test("requires consent", () => {
  assert.ok(errorsFor({ consent: false }).consent);
});
test("rejects bad ages and emails", () => {
  for (const age of ["", "abc", "-3", "4", "111", "12.5"]) assert.ok(errorsFor({ age }).age, age);
  for (const email of ["", "nope", "a@b", "a@example.com\r\nBcc: x@example.com"]) assert.ok(errorsFor({ email }).email, email);
});
test("strips line breaks from anything that reaches a subject line", () => {
  assert.equal(registrationSchema.parse({ ...valid, name: "Asha\r\nBcc: x@example.com" }).name, "Asha Bcc: x@example.com");
});
test("rejects over-long answers and unknown topics", () => {
  assert.ok(errorsFor({ why: "x".repeat(1001) }).why);
  assert.equal(enquirySchema.safeParse({ name: "A", email: "a@example.com", topic: "Other", message: "Hello there team", consent: true }).success, false);
});
/** Just enough Redis to stand in for the shared store that Vercel copies of the app use. */
function fakeRedis() {
  const data = new Map<string, string>();
  return async (...[cmd, key, value, ...flags]: (string | number)[]) => {
    const k = String(key);
    if (cmd === "INCR") return data.set(k, String(Number(data.get(k) ?? 0) + 1)).get(k)!;
    if (cmd === "GET") return data.get(k) ?? null;
    if (cmd === "DEL") return Number(data.delete(k));
    if (cmd === "SET") return flags.includes("NX") && data.has(k) ? null : (data.set(k, String(value)), "OK");
    return 1;
  };
}
const brokenRedis = async () => { throw new Error("down"); };

for (const [name, redis] of [["memory", null], ["Redis", fakeRedis()], ["memory when Redis is down", brokenRedis]] as const) {
  test(`rate limit in ${name} blocks the sixth request, per visitor`, async () => {
    for (let i = 0; i < 5; i++) assert.ok(await allowRequest(`a-${name}`, 5, 3600, redis));
    assert.equal(await allowRequest(`a-${name}`, 5, 3600, redis), false);
    assert.ok(await allowRequest(`b-${name}`, 5, 3600, redis));
  });
  test(`once in ${name} sends a single time, but allows a retry after failure`, async () => {
    let n = 0;
    const send = async () => void n++;
    await Promise.all([once(`c-${name}`, send, redis), once(`c-${name}`, send, redis)]);
    assert.equal(n, 1);
    await assert.rejects(once(`d-${name}`, async () => { throw new Error("ses down"); }, redis), /ses down/);
    await once(`d-${name}`, send, redis);
    assert.equal(n, 2);
  });
}
test("another copy of the app does not repeat a sent message, or claim success for one still sending", async () => {
  const redis = fakeRedis();
  await redis("SET", "once:e", "sent");
  await once("e", async () => assert.fail("sent twice"), redis);
  await redis("SET", "once:f", "sending");
  await assert.rejects(once("f", async () => assert.fail("sent twice"), redis), { name: "Busy" });
});
test("Redis settings are read under either name", () => {
  assert.equal(redisFromEnv({}), null);
  assert.ok(redisFromEnv({ KV_REST_API_URL: "https://x", KV_REST_API_TOKEN: "t" }));
  assert.ok(redisFromEnv({ UPSTASH_REDIS_REST_URL: "https://x", UPSTASH_REDIS_REST_TOKEN: "t" }));
});
test("origin and ip helpers", () => {
  const host = "hasireusiru.life";
  assert.ok(sameOrigin(new Headers({ origin: "https://hasireusiru.life", host })));
  for (const origin of ["", "null", "https://evil.example"]) assert.equal(sameOrigin(new Headers({ origin, host })), false);
  assert.equal(clientIp(new Headers({ "x-forwarded-for": "1.1.1.1, 2.2.2.2" })), "2.2.2.2");
});
test("body reader stops at the limit", async () => {
  const post = (body: string) => new Request("http://x", { method: "POST", body });
  assert.equal(await readLimited(post("héllo"), 100), "héllo");
  assert.equal(await readLimited(post("x".repeat(101)), 100), null);
});
