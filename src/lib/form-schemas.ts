import { z } from "zod";

export const enquiryTopics = [
  "Bring the Green School to our campus",
  "Volunteer, mentor or share expertise",
  "Press or speaking",
  "Privacy or data request",
  "Something else",
] as const;

/* oxlint-disable no-control-regex -- removing control characters is the point of this file's patterns */

// Control characters are dropped so nothing typed into a form can shape an email header.
const line = (label: string, max = 100, min = 1) =>
  z
    .string()
    .transform((s) => s.replace(/[\u0000-\u001f\u007f]+/g, " ").trim())
    .pipe(z.string().min(min, `${label} is required.`).max(max, `${label} must be ${max} characters or fewer.`));

const optionalLine = (label: string, max = 100) => line(label, max, 0).optional().default("");

const paragraph = (label: string, max = 1000) =>
  z
    .string()
    .transform((s) =>
      s
        .replace(/\r\n?/g, "\n")
        .replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, " ")
        .trim(),
    )
    .pipe(
      z
        .string()
        .min(10, `${label}: please write at least a few words.`)
        .max(max, `${label}: please keep this under ${max} characters.`),
    );

const email = z
  .string()
  .trim()
  .max(200, "That email address is too long.")
  .pipe(z.email("Enter a valid email address, like name@example.com."));

const age = z
  .string()
  .trim()
  .regex(/^\d{1,3}$/, "Enter an age in years, like 14.")
  .transform(Number)
  .pipe(z.number().min(5, "Age must be 5 or over.").max(110, "Enter a valid age."));

export const registrationSchema = z
  .object({
    name: line("Full name"),
    school: optionalLine("School or institution", 150),
    age,
    city: line("City", 80),
    guardian: optionalLine("Parent or guardian name"),
    email,
    why: paragraph("Why you want to join"),
    impact: paragraph("The impact you want to make"),
    plans: paragraph("Your future plans"),
    consent: z.literal(true, "Please tick the box to agree before sending."),
  })
  .refine((d) => d.age >= 18 || Boolean(d.guardian), {
    path: ["guardian"],
    message: "A parent or guardian name is required for anyone under 18.",
    // Report this alongside other field errors, as soon as the age itself is valid.
    when: ({ value }) => typeof (value as { age?: unknown } | undefined)?.age === "number",
  });

export const enquirySchema = z.object({
  name: line("Name"),
  email,
  organisation: optionalLine("Organisation", 150),
  topic: z.enum(enquiryTopics, "Choose a topic."),
  message: paragraph("Message", 2000),
  consent: z.literal(true, "Please tick the box to agree before sending."),
});

export type Registration = z.output<typeof registrationSchema>;
export type Enquiry = z.output<typeof enquirySchema>;
export type FieldErrors = Record<string, string>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
