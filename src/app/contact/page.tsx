import Link from "next/link";
import { Form } from "@/components/forms/form";
import { JsonLd } from "@/components/ui/json-ld";
import { MailLink } from "@/components/ui/mail-link";
import { Section } from "@/components/ui/section";
import { faqs, fields } from "@/content/contact";
import { pageMeta } from "@/lib/page-meta";
import { faqPage } from "@/lib/structured-data";

export const metadata = pageMeta(
  "/contact",
  "Contact and frequently asked questions",
  "Write to the Hasire Usiru team about bringing the Green School to your campus, volunteering or press. Plus answers to common questions about the pilot.",
);

export default function Contact() {
  return (
    <>
      <section className="bg-mist">
        <div className="wrap grid gap-10 py-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-20">
          <div>
            <h1 className="h1">Talk to us</h1>
            <p className="lead mt-6">Schools, volunteers, gardeners, engineers and curious parents are all welcome.</p>
            <p className="mt-8 font-semibold text-ink">Email</p>
            <MailLink className="link text-lg break-words" />
            <h2 className="h3 mt-10">If you are writing from a school</h2>
            <p className="mt-2">It helps to know:</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-leaf">
              <li>how many students you have</li>
              <li>whether food is cooked on campus</li>
              <li>where you have open soil, sunny walls or a flat roof</li>
              <li>who would lead the work</li>
            </ul>
            <p className="mt-6">
              Want to join as a member instead?{" "}
              <Link href="/join" className="link">
                Use the registration form
              </Link>
              .
            </p>
          </div>
          <div className="lg:rounded-card lg:border lg:border-hair lg:bg-paper lg:p-10">
            <h2 className="h2 mb-6">Send an enquiry</h2>
            <Form
              endpoint="enquiry"
              fields={fields}
              submit="Send enquiry"
              consent={
                <>
                  I am 18 or over, and I agree to my details being used to answer this enquiry, as described in the{" "}
                  <Link href="/privacy" className="link">
                    privacy policy
                  </Link>
                  .
                </>
              }
              success={{
                title: "Your enquiry has been sent.",
                text: "Thank you. We will reply to the email address you gave.",
              }}
            />
          </div>
        </div>
      </section>

      <Section className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <h2 className="h2">Questions people ask</h2>
        <div className="divide-y divide-hair border-y border-hair">
          {faqs.map((f) => (
            <details key={f.q} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="text-2xl leading-none text-leaf">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="max-w-2xl pb-5">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>
      <JsonLd data={faqPage(faqs)} />
    </>
  );
}
