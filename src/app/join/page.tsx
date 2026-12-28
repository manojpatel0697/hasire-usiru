import Image from "next/image";
import Link from "next/link";
import join from "@/assets/join.webp";
import { Form } from "@/components/forms/form";
import { site } from "@/config/site";
import { fields, next } from "@/content/join";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "/join",
  "Become a Green Warrior: join the Green Gang",
  "Register for The Green Gang. Free for students, teachers, parents and school staff. Under 18s register with a parent or guardian.",
);

export default function Join() {
  return (
    <div className="bg-mist">
      <div className="wrap grid gap-10 py-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14 lg:py-16">
        <div className="order-2 lg:order-1">
          <div className="lg:sticky lg:top-28">
            <Image
              src={join}
              alt="Concept picture of hands of different ages planting a sapling together"
              placeholder="blur"
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="hidden max-h-[32rem] rounded-card object-cover lg:block"
            />
            <h2 className="h3 lg:mt-8">What happens next</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-leaf">
              {next.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ol>
          </div>
        </div>
        <div className="order-1 lg:order-2 lg:rounded-card lg:border lg:border-hair lg:bg-paper lg:p-10">
          <h1 className="text-4xl leading-tight lg:text-5xl">Become a Green Warrior</h1>
          <p className="mt-4 mb-6">
            Take the first step towards a greener tomorrow. Tell us a little about yourself and the change you want to
            create.
          </p>
          <Form
            endpoint="register"
            fields={fields}
            submit="Send registration"
            consent={
              <>
                I agree that my answers will be emailed to the Green Gang team at {site.email} and used as described in
                the{" "}
                <Link href="/privacy" className="link">
                  privacy policy
                </Link>
                . If the applicant is under 18, I am their parent or guardian and consent for them.
              </>
            }
            success={{
              title: "Your registration has been sent.",
              text: "Thank you. Please check the adult contact email for our acknowledgement. If the applicant is under 18, their parent or guardian needs to reply to it before we go further.",
            }}
          />
          <p className="mt-6 text-sm">
            Your answers stay on this device until you press send. This website does not keep a copy. Do not enter a
            child&apos;s personal contact details.
          </p>
        </div>
      </div>
    </div>
  );
}
