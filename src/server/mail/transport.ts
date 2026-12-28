import "server-only";
import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";
import { readEnv } from "../env";
import { log } from "../log";

export type Mail = { to: string; subject: string; text: string; replyTo?: string };

let client: SESv2Client | undefined;

// The SDK retries throttling and network faults with exponential backoff.
function ses(region: string) {
  client ??= new SESv2Client({
    region,
    maxAttempts: 3,
    requestHandler: { connectionTimeout: 3000, requestTimeout: 8000, throwOnRequestTimeout: true },
  });
  return client;
}

/** Sends one plain-text email: nothing a visitor types is ever interpreted as HTML. */
export async function sendMail({ to, subject, text, replyTo }: Mail): Promise<void> {
  const { region, from, dryRun } = readEnv().mail;
  if (dryRun) {
    log("info", "mail.dry_run", { subject: subject.length, body: text.length });
    return;
  }
  if (!from) throw new Error("MAIL_FROM is not set");
  await ses(region).send(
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
