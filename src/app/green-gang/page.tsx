import Image from "next/image";
import Link from "next/link";
import tgg from "@/assets/tgg.webp";
import { Films } from "@/components/sections/films";
import { TeamPicture } from "@/components/sections/team-picture";
import { Cta } from "@/components/ui/cta";
import { Section } from "@/components/ui/section";
import { habits, teams, toolkit } from "@/content/green-gang";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta(
  "/green-gang",
  "The Green Gang: a youth-led movement",
  "The Green Gang brings students, teachers, parents and support staff together. See the teams you can join and small habits you can start today.",
);

export default function GreenGang() {
  return (
    <>
      <section className="on-dark bg-forest text-on-forest">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <h1 className="h1 text-paper">The Green Gang</h1>
            <p className="lead mt-6 max-w-xl">
              Hasire Usiru is the idea. The Green Gang is the people. It is the youth-led movement that brings students,
              teachers, parents, school support staff and communities together in meaningful environmental action,
              irrespective of their backgrounds.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/join" className="btn btn-lime">
                Become a Green Warrior
              </Link>
              <Image
                src={tgg}
                alt="The Green Gang logo: a golden tree growing around the letters T, G and G"
                sizes="144px"
                className="w-36 rounded-2xl"
              />
            </div>
          </div>
          <TeamPicture />
        </div>
      </section>

      <Section>
        <h2 className="h2 max-w-3xl">Find the team that suits you</h2>
        <p className="lead mt-4 max-w-2xl">
          Every school group would run in small teams, so nobody has to do everything. Swap each term and learn the
          whole loop.
        </p>
        <dl className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {teams.map((t) => (
            <div key={t.title} className="tile lg:col-span-2 lg:nth-[n+4]:col-span-3">
              <dt className="h3 font-display text-ink">{t.title}</dt>
              <dd className="mt-2">{t.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="sky" className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h2 className="h2">My School. My Street. My Neighbourhood. My City. My Nation. My Planet.</h2>
          <p className="lead mt-5">
            Environmental education should travel outwards from the school gate. Every school can have its own Green
            Gang.
          </p>
        </div>
        <div>
          <h3 className="h3">What every new chapter starts with</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-ocean">
            {toolkit.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="mt-5">
            We will write this toolkit from what the first pilot teaches us. Taking part is always voluntary.
          </p>
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="h2 max-w-3xl">Small actions you can start today</h2>
        <p className="lead mt-4 max-w-2xl">
          No school approval needed. Pick one, keep it for a month, then add another.
        </p>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {habits.map((h) => (
            <li key={h.area} className="tile">
              <h3 className="h3 text-leaf">{h.area}</h3>
              <ul className="mt-4 space-y-3">
                {h.list.map((t) => (
                  <li key={t} className="border-t border-hair pt-3">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <h2 className="h2">Watch what we are working towards</h2>
        <p className="lead mt-4 mb-12 max-w-2xl">
          Concept films made for the campaign. Share them with your class or your parents&apos; group.
        </p>
        <Films />
      </Section>

      <Cta
        title="Small actions. Big impact."
        text="Tell us who you are and what you would like to change. Under 18? Ask a parent or guardian to fill in the form with you."
        second={{ href: "/contact", label: "Ask a question" }}
      />
    </>
  );
}
