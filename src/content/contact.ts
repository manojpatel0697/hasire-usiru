/** The enquiry form and the questions people ask. */
import type { Field } from "@/lib/form-field";
import { enquiryTopics } from "@/lib/form-schemas";

export const fields: Field[] = [
  { name: "name", label: "Your name", required: true, half: true, max: 100, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, half: true, max: 200, autoComplete: "email" },
  { name: "organisation", label: "School or organisation", half: true, max: 150, autoComplete: "organization" },
  { name: "topic", label: "What is it about?", type: "select", required: true, half: true, options: enquiryTopics },
  { name: "message", label: "Message", type: "textarea", required: true, max: 2000 },
];

export const faqs = [
  {
    q: "Has the pilot started, and at which school?",
    a: "Not yet. It is a proposed pilot. We are in talks with a school in Bengaluru and will announce it soon. No work begins without the school's approval.",
  },
  {
    q: "Who can join the Green Gang?",
    a: "Students, teachers, parents, school support staff and neighbours. Anyone under 18 needs a parent or guardian to register with them.",
  },
  {
    q: "Does it cost anything to join?",
    a: "No. This website does not sell anything, charge a fee or collect donations.",
  },
  {
    q: "Can our school take part?",
    a: "Yes, we would like to hear from you. Send an enquiry and tell us about your campus. The practical guide will come out of the first pilot, and early schools can help shape it.",
  },
  {
    q: "Does a school have to install a biogas plant?",
    a: "No. The first request is only for permission to run a waste audit over 12 to 15 school days. Collected leftovers go to an authorised operator. Any equipment on campus would be decided later, from the measured results.",
  },
  {
    q: "Will it take time away from lessons?",
    a: "No. Children finish lunch, empty unavoidable leftovers into a marked bin and carry on with their day. An adult does the weighing and recording.",
  },
  {
    q: "Is it safe for children?",
    a: "Students sort, measure, plant and learn. Trained adults run the digester, the electrical systems and any water treatment, in areas students do not enter.",
  },
  {
    q: "Are the pictures on this website real?",
    a: "They are AI-generated pictures that show the idea. They are not photographs of a real school or of real students. We will add real photographs, with permission, once work begins.",
  },
  {
    q: "What happens after I register?",
    a: "Your answers are emailed to the team and an acknowledgement goes to the adult contact address. For anyone under 18, we wait for the parent or guardian to reply before doing anything else.",
  },
];
