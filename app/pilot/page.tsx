import Image from "next/image";
import Link from "next/link";
import foodWaste from "@/assets/food-waste.webp";
import growbox from "@/assets/growbox.webp";
import { Cta } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("/pilot", "The proposed pilot at Vidyaniketan School",
  "The first Green School pilot is proposed at Vidyaniketan School, Hebbal, Bengaluru. See what is planned, who does what, how it stays safe and what needs approval.");

const phases = [
  { title: "Before anything begins", items: ["School authority reviews and approves the proposal", "Mrs. Hansa Vithani agrees to mentor", "Parents are told about the plan and asked for consent"] },
  { title: "Listen and measure", items: ["Students, teachers and staff form the first team", "Weigh lunch waste and read water and power meters", "Walk the campus to list sunny walls, corridors and corners"] },
  { title: "Start with the simple things", items: ["Two-bin sorting at lunch", "Leaf composting in a managed bay", "First vegetable beds and trees"] },
  { title: "Add systems if studies allow", items: ["GrowBoxes along suitable walls", "Hydroponic troughs on sunny balconies", "Digester, solar and rainwater storage"] },
  { title: "Share what we learnt", items: ["Publish results, costs and mistakes", "Write a practical guide", "Invite other Bengaluru schools to visit"] },
];

const roles = [
  ["Students", "Sort, weigh, plant, water, harvest and record", "Digester, electrical panels, water treatment"],
  ["Teachers", "Supervise, link the work to lessons, check the data", "Specialist repairs"],
  ["Support staff", "Run the kitchen side, garden beds and service corner", "Work they have not been trained for"],
  ["Parents", "Give consent, send thoughtful lunches, volunteer skills", "Restricted service areas"],
  ["Specialists", "Survey, install and maintain larger systems", "Unsupervised contact with students"],
];

const safety = [
  "The digester and compost curing area sit behind a locked fence, for trained adults only.",
  "Corridors, gates and emergency exits stay clear at all times.",
  "Students wear gloves for soil and sorting work and wash their hands afterwards.",
  "Treated water is used for landscaping, never for drinking.",
  "Only mature compost touches food crops.",
  "No photographs of students are published without written permission from a parent or guardian.",
];

export default function Pilot() {
  return (
    <>
      <section className="bg-mist">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <h1 className="h1">Where we begin</h1>
            <p className="mt-5 font-display text-2xl text-ink">Vidyaniketan School, Hebbal, Bengaluru</p>
            <p className="mt-6 border-l-4 border-terra pl-5 text-ink"><strong className="font-semibold text-terra">Proposed, subject to approval.</strong> Nothing on this page has been agreed or built yet. It describes what we would like to do with the school.</p>
            <p className="mt-6">The first pilot is proposed under the mentorship of Mrs. Hansa Vithani, subject to the school&apos;s approval and her agreement. AB, Youth Ambassador of Vanaprastha Eco Village, proposes to bring students, teachers, families and support staff together.</p>
          </div>
          <Image src={growbox} alt="Concept picture of growing cabinets with solar roofs along a school compound wall" placeholder="blur" sizes="(min-width: 1024px) 46vw, 100vw" className="rounded-card" />
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2 max-w-3xl">The whole school becomes a living laboratory</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-16">
          <p>The plan uses places a school already has. Compound walls and playground boundaries hold solar-powered GrowBoxes. Sunny corridors and balconies hold hydroponic troughs, set so they never block movement. Unused corners become vertical gardens.</p>
          <p>Fruit-bearing trees go in open spaces and timber trees along the perimeter. School food waste becomes biogas and compost, which nourish the gardens. Students take part in growing, harvesting and monitoring their own food.</p>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <h2 className="h2">How the pilot would unfold</h2>
          <p className="lead mt-4 max-w-2xl">There are no dates yet, because the school decides the pace. Each stage starts only when the one before it is working.</p>
          <ol className="mt-12 divide-y divide-line/50 border-y border-line/50">
            {phases.map((p, i) => (
              <li key={p.title} className="grid gap-4 py-7 lg:grid-cols-[4rem_1fr_1.6fr] lg:gap-8">
                <span aria-hidden className="font-display text-4xl text-leaf">{i + 1}</span>
                <h3 className="h3">{p.title}</h3>
                <ul className="list-disc space-y-1.5 pl-5 marker:text-leaf">{p.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2">Who does what, and what stays off limits</h2>
        <div className="mt-10 grid gap-4 md:block">
          <table className="block w-full text-left md:table">
            <thead className="hidden md:table-header-group"><tr className="border-b-2 border-forest text-ink"><th scope="col" className="py-3 pr-6">Who</th><th scope="col" className="py-3 pr-6">What they do</th><th scope="col" className="py-3">What they leave to others</th></tr></thead>
            <tbody className="block md:table-row-group">
              {roles.map(([who, does, not]) => (
                <tr key={who} className="block border-b border-hair py-4 md:table-row md:py-0">
                  <th scope="row" className="block font-display text-xl text-ink md:table-cell md:py-5 md:pr-6">{who}</th>
                  <td className="block md:table-cell md:py-5 md:pr-6">{does}</td>
                  <td className="block md:table-cell md:py-5"><span className="font-semibold md:hidden">Leaves to others: </span>{not}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-sky">
        <div className="wrap section grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <Image src={foodWaste} alt="Concept picture of food scraps being weighed and logged" placeholder="blur" sizes="(min-width: 1024px) 42vw, 100vw" className="rounded-card" />
          <div>
            <h2 className="h2">Safety comes before ambition</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 marker:text-ocean">{safety.map((s) => <li key={s}>{s}</li>)}</ul>
            <p className="mt-6">Have a question about the pilot? <Link href="/contact" className="link">Ask us directly</Link>.</p>
          </div>
        </div>
      </section>

      <Cta title="Is your school next?" text="If you run or work in a school and want to follow the pilot closely, tell us about your campus." href="/contact" label="Send an enquiry" second={{ href: "/green-school", label: "Explore the Green School" }} />
    </>
  );
}
