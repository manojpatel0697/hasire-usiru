/** The registration form and what follows it. Rules for each answer live in src/lib/form-schemas.ts. */
import type { Field } from "@/lib/form-field";

export const fields: Field[] = [
  { name: "name", label: "Full name", required: true, half: true, max: 100, autoComplete: "off" },
  { name: "school", label: "School / institution", half: true, max: 150, autoComplete: "off" },
  { name: "age", label: "Age", required: true, half: true, max: 3, inputMode: "numeric", autoComplete: "off" },
  { name: "city", label: "City", required: true, half: true, max: 80, autoComplete: "address-level2" },
  {
    name: "guardian",
    label: "Parent / guardian name",
    requiredUnder18: true,
    half: true,
    max: 100,
    hint: "Needed if you are under 18.",
    autoComplete: "off",
  },
  {
    name: "email",
    label: "Adult contact email",
    type: "email",
    required: true,
    half: true,
    max: 200,
    hint: "Not a child's address.",
    autoComplete: "email",
  },
  { name: "why", label: "Why do you want to join the Green Gang?", type: "textarea", required: true, max: 1000 },
  { name: "impact", label: "What impact do you want to make?", type: "textarea", required: true, max: 1000 },
  { name: "plans", label: "Your future plans for the Green Gang", type: "textarea", required: true, max: 1000 },
];

export const next = [
  "Your answers are emailed to the team.",
  "An acknowledgement goes to the adult contact email.",
  "If the applicant is under 18, their parent or guardian replies to confirm.",
  "We write back to explain how to take part.",
];
