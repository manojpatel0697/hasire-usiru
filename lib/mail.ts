import "server-only";
import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";
import type { Enquiry, Registration } from "./schema";
import { log } from "./log";
import { site } from "./site";

let client: SESv2Client | undefined;

// The SDK retries throttling and network faults with exponential backoff.
const ses = () =>
  (client ??= new SESv2Client({
    region: process.env.AWS_REGION || "ap-south-1",
    maxAttempts: 3,
    requestHandler: { connectionTimeout: 3000, requestTimeout: 8000, throwOnRequestTimeout: true },
  }));

type Mail = { to: string; subject: string; text: string; replyTo?: string };

async function send({ to, subject, text, replyTo }: Mail) {
  if (process.env.MAIL_DRY_RUN === "1") {
    log("info", "mail.dry_run", { subject: subject.length, body: text.length });
    return;
  }
  const from = process.env.MAIL_FROM;
  if (!from) throw new Error("MAIL_FROM is not set");
  // Plain text only: nothing a visitor types is ever interpreted as HTML.
  await ses().send(
    new SendEmailCommand({
      FromEmailAddress: from,
      Destination: { ToAddresses: [to] },
      ReplyToAddresses: replyTo ? [replyTo] : undefined,
      Content: {
        Simple: {
          Subject: { Data: subject, Charset: "UTF-8" },
          Body: { Text: { Data: text, Charset: "UTF-8" } },
        },
      },
    }),
  );
}

const team = () => process.env.MAIL_TO || site.email;

/** Fixed wording on purpose: the address is unverified, so no typed text is echoed to it. */
async function acknowledge(to: string, minor: boolean) {
  try {
    await send({
      to,
      replyTo: team(),
      subject: "We have received a Green Gang registration",
      text: [
        "Thank you. A registration for The Green Gang was sent from hasireusiru.life with this email address as the adult contact.",
        minor
          ? "The person registering is under 18. If you are their parent or guardian, please reply \"I agree\" to confirm your consent. We will not contact them or add them to any activity until you do."
          : "We will write back to you at this address.",
        "If you did not expect this, or want the details deleted, reply \"Delete\" and we will remove them.",
        "Hasire Usiru | The Green Gang",
      ].join("\n\n"),
    });
  } catch (error) {
    log("warn", "mail.acknowledge_failed", { error: (error as Error).name });
  }
}

export async function sendRegistration(d: Registration) {
  await send({
    to: team(),
    replyTo: d.email,
    subject: `Green Gang registration: ${d.name}`,
    text: [
      `Name: ${d.name}`,
      `Age: ${d.age}${d.age < 18 ? " (under 18: wait for the guardian's reply before any contact)" : ""}`,
      `City: ${d.city}`,
      `School / institution: ${d.school || "-"}`,
      `Parent / guardian: ${d.guardian || "-"}`,
      `Adult contact email: ${d.email}`,
      `\nWhy they want to join:\n${d.why}`,
      `\nImpact they want to make:\n${d.impact}`,
      `\nFuture plans:\n${d.plans}`,
      `\nConsent box ticked: ${new Date().toISOString()}`,
    ].join("\n"),
  });
  await acknowledge(d.email, d.age < 18);
}

export async function sendEnquiry(d: Enquiry) {
  await send({
    to: team(),
    replyTo: d.email,
    subject: `Website enquiry: ${d.topic}`,
    text: [`Name: ${d.name}`, `Email: ${d.email}`, `Organisation: ${d.organisation || "-"}`, `Topic: ${d.topic}`, `\n${d.message}`].join("\n"),
  });
}
