import "server-only";
import type { z } from "zod";
import { site } from "@/config/site";
import { enquirySchema, fieldErrors, registrationSchema, type FieldErrors } from "@/lib/form-schemas";
import { readEnv } from "./env";
import { log } from "./log";
import { acknowledgementMail, enquiryMail, registrationMail } from "./mail/messages";
import { sendMail } from "./mail/transport";
import { allowRequest } from "./rate-limit";

// Anyone can type a stranger's address, so it gets only a few emails a day. Three lets a parent register siblings.
const ACKNOWLEDGEMENTS_PER_DAY = 3;
const DAY = 24 * 60 * 60;

type Checked = { errors: FieldErrors } | { deliver: () => Promise<void> };
type FormHandler = (data: unknown) => Checked;

/** Pairs the rules for a form with what happens once its answers pass them. */
function defineForm<S extends z.ZodType>(
  schema: S,
  deliver: (data: z.output<S>, team: string) => Promise<void>,
): FormHandler {
  return (data) => {
    const parsed = schema.safeParse(data);
    if (!parsed.success) return { errors: fieldErrors(parsed.error) };
    return { deliver: () => deliver(parsed.data, readEnv().mail.to ?? site.email) };
  };
}

/** Every form the site accepts, by the last part of its address: /api/<name>. */
const forms = new Map<string, FormHandler>([
  [
    "register",
    defineForm(registrationSchema, async (data, team) => {
      await sendMail(registrationMail(data, team));
      // The team already has the registration, so a failed acknowledgement is not the visitor's problem.
      if (!allowRequest(`acknowledge:${data.email.toLowerCase()}`, ACKNOWLEDGEMENTS_PER_DAY, DAY)) {
        log("warn", "mail.acknowledge_limited");
        return;
      }
      await sendMail(acknowledgementMail(data, team)).catch((error: Error) =>
        log("warn", "mail.acknowledge_failed", { error: error.name }),
      );
    }),
  ],
  ["enquiry", defineForm(enquirySchema, (data, team) => sendMail(enquiryMail(data, team)))],
]);

export const findForm = (name: string) => forms.get(name);
