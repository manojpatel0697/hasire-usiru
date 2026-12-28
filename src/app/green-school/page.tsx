import Image from "next/image";
import Link from "next/link";
import { Films } from "@/components/sections/films";
import { Cta } from "@/components/ui/cta";
import { Section } from "@/components/ui/section";
import { features } from "@/content/green-school";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "/green-school",
  "Green School 2030: nine parts of a circular campus",
  "Food waste, biogas, compost, solar GrowBoxes, hydroponic balconies, renewable energy, water, trees and zero discharge: how a Green School would work.",
);

export default function GreenSchool() {
  return (
    <>
      <section className="bg-mist">
        <div className="wrap py-12 lg:py-20">
          <h1 className="h1">Green School 2030</h1>
          <p className="lead mt-5 max-w-4xl text-ink">
            A school that gives back. Our aim is a circular, zero-discharge school, moving towards net zero by 2030,
            subject to feasibility and checks.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {features.map((f, i) => (
              <li key={f.id} className="last:col-span-2 lg:last:col-span-1">
                <a
                  href={`#${f.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-card rounded-tr-[3.5rem] border border-hair bg-paper p-2 transition-colors hover:border-leaf"
                >
                  <Image
                    src={f.image}
                    alt=""
                    placeholder="blur"
                    loading={i < 3 ? "eager" : "lazy"}
                    sizes="(min-width: 1024px) 30vw, 50vw"
                    className="aspect-3/2 w-full rounded-xl rounded-tr-[3rem] object-cover lg:aspect-2/1"
                  />
                  <span className="px-2 py-3 font-display text-base leading-snug text-ink underline-offset-4 group-hover:underline sm:px-3 sm:text-xl">
                    {f.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap section space-y-20 lg:space-y-32">
        {features.map((f, i) => (
          <section
            key={f.id}
            id={f.id}
            aria-labelledby={`${f.id}-title`}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20"
          >
            <Image
              src={f.image}
              alt={f.alt}
              placeholder="blur"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className={`leaf aspect-3/2 w-full object-cover lg:aspect-5/4 ${i % 2 ? "leaf-flip lg:order-2" : ""}`}
            />
            <div>
              <h2 id={`${f.id}-title`} className="h2">
                {f.title}
              </h2>
              <p className="mt-4 text-lg">{f.intro}</p>
              <dl className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                <div>
                  <dt className="mb-1 font-semibold text-ink">What students do</dt>
                  <dd>{f.students}</dd>
                </div>
                <div>
                  <dt className="mb-1 font-semibold text-ink">What adults handle</dt>
                  <dd>{f.adults}</dd>
                </div>
                <div className="rounded-card bg-mist px-5 py-4 sm:col-span-2">
                  <dt className="mb-1 font-semibold text-ink">What we measure</dt>
                  <dd>{f.measure}</dd>
                </div>
              </dl>
            </div>
          </section>
        ))}
      </div>

      <Section tone="mist">
        <h2 className="h2">See the idea in motion</h2>
        <p className="lead mt-4 mb-12 max-w-2xl">
          Five short concept films. They show what a Green School could look like, not a finished project.
        </p>
        <Films />
      </Section>

      <Section className="grid gap-6 lg:grid-cols-2 lg:gap-20">
        <h2 className="h2">Not every school needs all nine</h2>
        <div>
          <p className="lead">
            A small school with one courtyard can begin with two bins, a leaf-compost bay and a few pots. A larger one
            might have the roof for solar and the kitchen for biogas. Start with what the site allows, get it working,
            then add the next part.
          </p>
          <p className="mt-4">
            <Link href="/vision-2047" className="link">
              See where the plan goes after the first school
            </Link>
          </p>
        </div>
      </Section>

      <Cta
        title="Want this at your school?"
        text="Tell us what you have: a sunny wall, a kitchen, a patch of soil. We will reply with where we would begin."
        action={{ href: "/contact", label: "Send an enquiry" }}
        second={{ href: "/pilot", label: "See the pilot" }}
      />
    </>
  );
}
