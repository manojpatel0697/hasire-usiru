import Image from "next/image";
import Link from "next/link";
import campus from "@/assets/campus.webp";
import vision from "@/assets/vision.webp";
import { Cta, Hero } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("/vision-2047", "Vision 2047: three trees for every Indian",
  "Start small, measure, replicate. How The Green Gang plans to go from 50 to 100 trees in Bengaluru schools to three nurtured trees for every citizen by 2047.");

const road = [
  { when: "Now", title: "One school", text: "Agree the first pilot, take baselines and get the simple habits working." },
  { when: "2030", title: "Across Bengaluru", text: "Take the movement across the city, and work towards green, net-zero and zero-discharge schools." },
  { when: "2035", title: "Across India", text: "Establish Green Gang communities across the country, with a school toolkit that can be adapted to each climate and language." },
  { when: "2047", title: "Three trees per citizen", text: "Inspire every Indian to plant and nurture three trees for a greener India, in the hundredth year of independence." },
];

const care = [
  { when: "Before planting", text: "Choose a species that suits the soil and the space. Dig the pit and mix in mature compost." },
  { when: "Planting day", text: "Set the tree upright, firm the soil, stake it loosely and water it deeply. Tag it with a number." },
  { when: "First summer", text: "Water regularly through the dry months. Keep mulch around the base, away from the trunk." },
  { when: "Every term", text: "Check the stake, record height and health, and replace any tree that has died." },
];

export default function Vision() {
  return (
    <>
      <Hero image={vision}>
        <h1 className="h1">Start small. Measure. Replicate.</h1>
        <p className="mt-6 font-display text-2xl text-ink sm:text-3xl">Three trees for every Indian.</p>
        <p className="mt-6 font-display text-7xl leading-none text-leaf sm:text-8xl">50–100</p>
        <p className="mt-5 text-ink">As a first step, Curly Gurly proposes planting 50–100 established nursery trees in Bengaluru school campuses, supported by a portion of AB&apos;s income as Vanaprastha Youth Ambassador. The first pilot is proposed at VNS, subject to school approval.</p>
        <p className="mt-5 font-display text-xl text-ink">Plant with purpose. Nurture every tree.</p>
      </Hero>

      <section className="wrap section grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <h2 className="h2">From one school to an entire city, from one city to a nation.</h2>
        <div className="space-y-5">
          <p className="lead">Hasire Usiru seeks to inspire a revolution built on participation, responsibility and measurable action.</p>
          <p>Every school follows the same seven steps: measure, reduce and segregate, recover, regenerate, grow, replicate, then plant and nurture. What changes is the campus.</p>
          <p><Link href="/pilot#method" className="link">Read the seven steps</Link></p>
        </div>
      </section>

      <section className="on-dark bg-forest text-on-forest">
        <div className="wrap section">
          <h2 className="h2 text-paper">The road to 2047</h2>
          <ol className="mt-12 divide-y divide-on-forest/30 border-y border-on-forest/30">
            {road.map((r) => (
              <li key={r.when} className="grid gap-2 py-8 lg:grid-cols-[14rem_1fr_1.4fr] lg:items-baseline lg:gap-10">
                <span className="font-display text-5xl text-lime">{r.when}</span>
                <h3 className="h3 text-paper">{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-3xl">India has more than 1.4 billion people, so three trees each means over four billion trees. No single group can do that. A habit passed from school to school might.</p>
        </div>
      </section>

      <section className="wrap section grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="h2">The right tree in the right place</h2>
          <p className="mt-5">We propose established nursery trees, about 6–7 feet tall, because they cope better with a busy campus than tiny saplings do.</p>
          <dl className="mt-6 space-y-5">
            <div><dt className="h3 font-display text-ink">Fruit trees in open spaces</dt><dd className="mt-1">Room for a wide canopy, shade for students and fruit for birds and people.</dd></div>
            <div><dt className="h3 font-display text-ink">Timber trees along compound walls</dt><dd className="mt-1">A tall green edge, planted with enough space for roots to grow without harming the wall.</dd></div>
            <div><dt className="h3 font-display text-ink">Native flowers in between</dt><dd className="mt-1">Food and shelter for bees, butterflies and sunbirds.</dd></div>
          </dl>
        </div>
        <Image src={campus} alt="Concept picture of a shaded school courtyard with trees, shrubs and a path" placeholder="blur" sizes="(min-width: 1024px) 46vw, 100vw" className="rounded-card" />
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <h2 className="h2 max-w-3xl">Planting takes a morning. Care takes years.</h2>
          <p className="lead mt-4 max-w-2xl">We count trees that are alive a year later, not trees photographed on planting day.</p>
          <dl className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {care.map((c) => <div key={c.when} className="border-t-2 border-leaf pt-4"><dt className="h3 font-display text-ink">{c.when}</dt><dd className="mt-2">{c.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <Cta title="Your three trees can start this year" text="Join the Green Gang and take one tree under your care." second={{ href: "/impact", label: "How we measure" }} />
    </>
  );
}
