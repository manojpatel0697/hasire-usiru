import type { Enquiry, Registration } from "../../lib/form-schemas.ts";
import type { Mail } from "./transport.ts";

export function registrationMail(d: Registration, team: string, now = new Date()): Mail {
  return {
    to: team,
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
      `\nConsent box ticked: ${now.toISOString()}`,
    ].join("\n"),
  };
}

/** Fixed wording on purpose: the address is unverified, so no typed text is echoed to it. */
export function acknowledgementMail(d: Registration, team: string): Mail {
  return {
    to: d.email,
    replyTo: team,
    subject: "We have received a Green Gang registration",
    text: [
      "Thank you. A registration for the Green Gang was sent from the Hasire Usiru website with this email address as the adult contact.",
      d.age < 18
        ? 'The person registering is under 18. If you are their parent or guardian, please reply "I agree" to confirm your consent. We will not contact them or add them to any activity until you do.'
        : "We will write back to you at this address.",
      'If you did not expect this, or want the details deleted, reply "Delete" and we will remove them.',
      "Hasire Usiru | The Green Gang",
    ].join("\n\n"),
  };
}

export function enquiryMail(d: Enquiry, team: string): Mail {
  return {
    to: team,
    replyTo: d.email,
    subject: `Website enquiry: ${d.topic}`,
    text: [
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Organisation: ${d.organisation || "-"}`,
      `Topic: ${d.topic}`,
      `\n${d.message}`,
    ].join("\n"),
  };
}
