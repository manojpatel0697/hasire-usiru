import Image from "next/image";
import Link from "next/link";
import join from "@/assets/join.webp";
import tgg from "@/assets/tgg.webp";
import { Films } from "@/components/films";
import { Cta } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("/green-gang", "The Green Gang: a youth-led movement",
  "The Green Gang brings students, teachers, parents and support staff together. See the teams you can join and small habits you can start today.");

const teams = [
  { title: "Waste team", text: "Runs the bins at lunch, weighs what is thrown away and spots easy ways to waste less." },
  { title: "Garden team", text: "Looks after beds, GrowBoxes and troughs, from sowing to harvest." },
  { title: "Water team", text: "Finds leaks, reads tank levels and plans when the garden needs water." },
  { title: "Tree guardians", text: "Each takes charge of a tagged tree and reports on it every term." },
  { title: "Storytellers", text: "Keep the log, make posters and explain the results at assembly and at home." },
];

const habits = [
  { area: "Food", list: ["Serve a small first helping, then go back for more", "Finish your tiffin", "Grow one herb on a windowsill"] },
  { area: "Water", list: ["Close the tap while brushing", "Carry a reusable bottle", "Give leftover drinking water to a plant"] },
  { area: "Waste", list: ["Keep wet and dry waste apart", "Repair before you replace", "Use both sides of the page"] },
  { area: "Energy", list: ["Switch off fans and lights when you leave", "Walk or cycle short trips with an adult's go-ahead", "Dry clothes in the sun"] },
];

export default function GreenGang() {
  return (
    <>
      <section className="on-dark bg-forest text-on-forest">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:py-20">
          <div>
            <h1 className="h1 text-paper">The Green Gang</h1>
            <p className="lead mt-6 max-w-xl">Hasire Usiru is the idea. The Green Gang is the people. It is the youth-led movement that brings students, teachers, parents, school support staff and communities together to act on it.</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/join" className="btn btn-lime">Become a Green Warrior</Link>
              <span className="grid h-28 w-24 place-items-center rounded-2xl bg-paper p-3"><Image src={tgg} alt="The Green Gang logo: a T above two Gs" sizes="96px" className="h-full w-auto" /></span>
            </div>
          </div>
          <Image src={join} alt="Concept picture of hands of different ages pressing soil around a sapling" placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-4/3 rounded-card object-cover lg:aspect-4/5" />
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2 max-w-3xl">Find the team that suits you</h2>
        <p className="lead mt-4 max-w-2xl">Every school group would run in small teams, so nobody has to do everything. Swap each term and learn the whole loop.</p>
        <dl className="mt-10 divide-y divide-hair border-y border-hair">
          {teams.map((t) => <div key={t.title} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr]"><dt className="h3 font-display text-ink">{t.title}</dt><dd>{t.text}</dd></div>)}
        </dl>
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <h2 className="h2 max-w-3xl">Small actions you can start today</h2>
          <p className="lead mt-4 max-w-2xl">No school approval needed. Pick one, keep it for a month, then add another.</p>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {habits.map((h) => (
              <li key={h.area}><h3 className="h3 text-leaf">{h.area}</h3><ul className="mt-4 space-y-3">{h.list.map((t) => <li key={t} className="border-t border-line/50 pt-3">{t}</li>)}</ul></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2">Watch what we are working towards</h2>
        <p className="lead mt-4 mb-12 max-w-2xl">Concept films made for the campaign. Share them with your class or your parents&apos; group.</p>
        <Films />
      </section>

      <Cta title="Small actions. Big impact." text="Tell us who you are and what you would like to change. Under 18? Ask a parent or guardian to fill in the form with you." second={{ href: "/contact", label: "Ask a question" }} />
    </>
  );
}
