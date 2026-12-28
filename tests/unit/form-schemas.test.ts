import assert from "node:assert/strict";
import { test } from "node:test";
import { enquirySchema, fieldErrors, registrationSchema } from "../../src/lib/form-schemas.ts";

const valid = {
  name: "Asha Rao",
  school: "",
  age: "15",
  city: "Bengaluru",
  guardian: "Meera Rao",
  email: "meera@example.com",
  why: "I like growing food.",
  impact: "Less waste at lunch.",
  plans: "Start a compost bay.",
  consent: true,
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
  assert.deepEqual(Object.keys(errorsFor({ guardian: "", city: "" })).toSorted(), ["city", "guardian"]);
});
test("requires consent", () => {
  assert.ok(errorsFor({ consent: false }).consent);
});
test("rejects bad ages and emails", () => {
  for (const age of ["", "abc", "-3", "4", "111", "12.5"]) assert.ok(errorsFor({ age }).age, age);
  for (const email of ["", "nope", "a@b", "a@example.com\r\nBcc: x@example.com"])
    assert.ok(errorsFor({ email }).email, email);
});
test("strips line breaks from anything that reaches a subject line", () => {
  assert.equal(
    registrationSchema.parse({ ...valid, name: "Asha\r\nBcc: x@example.com" }).name,
    "Asha Bcc: x@example.com",
  );
});
test("rejects over-long answers and unknown topics", () => {
  assert.ok(errorsFor({ why: "x".repeat(1001) }).why);
  assert.equal(
    enquirySchema.safeParse({
      name: "A",
      email: "a@example.com",
      topic: "Other",
      message: "Hello there team",
      consent: true,
    }).success,
    false,
  );
});
