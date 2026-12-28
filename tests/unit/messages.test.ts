import assert from "node:assert/strict";
import { test } from "node:test";
import { acknowledgementMail, enquiryMail, registrationMail } from "../../src/server/mail/messages.ts";

const team = "team@example.com";
const asha = {
  name: "Asha Rao",
  school: "",
  age: 15,
  city: "Bengaluru",
  guardian: "Meera Rao",
  email: "meera@example.com",
  why: "I like growing food.",
  impact: "Less waste.",
  plans: "A compost bay.",
  consent: true as const,
};

test("a registration goes to the team, with replies to the adult contact", () => {
  const mail = registrationMail(asha, team, new Date(0));
  assert.deepEqual([mail.to, mail.replyTo], [team, asha.email]);
  assert.match(mail.text, /under 18: wait for the guardian's reply/);
  assert.match(mail.text, /Consent box ticked: 1970-01-01T00:00:00.000Z/);
  assert.doesNotMatch(registrationMail({ ...asha, age: 30 }, team).text, /under 18/);
});

test("the acknowledgement repeats nothing the visitor typed, and asks a guardian for consent", () => {
  const mail = acknowledgementMail(asha, team);
  assert.deepEqual([mail.to, mail.replyTo], [asha.email, team]);
  assert.match(mail.text, /reply "I agree"/);
  for (const typed of [asha.name, asha.guardian, asha.city, asha.why]) assert.ok(!mail.text.includes(typed), typed);
  assert.doesNotMatch(acknowledgementMail({ ...asha, age: 18 }, team).text, /guardian/);
});

test("an enquiry carries its topic and message", () => {
  const mail = enquiryMail(
    {
      name: "Ravi",
      email: "r@example.com",
      organisation: "",
      topic: "Something else",
      message: "Hello there",
      consent: true,
    },
    team,
  );
  assert.equal(mail.subject, "Website enquiry: Something else");
  assert.match(mail.text, /Organisation: -/);
});
