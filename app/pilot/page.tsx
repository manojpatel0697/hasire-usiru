import Image from "next/image";
import Link from "next/link";
import weighing from "@/assets/weighing.webp";
import growbox from "@/assets/growbox.webp";
import { Cta } from "@/components/ui";
import { steps } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("/pilot", "The proposed pilot at Vidyaniketan School",
  "The first Green School pilot is proposed at Vidyaniketan School, Hebbal, Bengaluru. See what is planned, who does what, how it stays safe and what needs approval.");

const audit = [
  { title: "Before day one", text: "The school gives consent and names a teacher and an adult coordinator. Covered bins, a scale, signs and protective gear are ready." },
  { title: "Every lunch break", text: "Children finish lunch, empty unavoidable leftovers into a marked bin and carry on with their day. There is no extra class or duty." },
  { title: "After lunch", text: "An adult caretaker weighs the waste without the bin, notes any contamination and arranges same-day collection by an authorised operator." },
  { title: "Days 12 to 15", text: "Compare the first days with the awareness days. Report the actual results, then let the school decide what happens next." },
];

const streams = [
  { title: "Goes in the bin", text: "Unavoidable food scraps from lunch, in covered bins near the places where children already clear their tiffins." },
  { title: "Stays out", text: "Plastic, wrappers, cutlery, liquids and anything else that contaminates the waste." },
  { title: "Handled separately", text: "Dry leaves go to composting. Dry recyclables, sanitary, hazardous and electronic waste go through their own authorised routes." },
];

const invite = [
  { title: "What we ask of a school", items: ["Permission to discuss the pilot", "Safe collection points and one responsible adult lead", "Approval of the measuring plan and where the waste goes", "A review of the data before any next phase"] },
  { title: "What we bring", items: ["A founding vision and a practical learning framework", "Planning for the pilot and help to mobilise the team", "The intention to bring in experienced farmers, sponsors and qualified technology partners"] },
  { title: "What we measure", items: ["Food waste per student-day, and how well it is sorted", "Participation and what children learn", "Waste responsibly treated, fuel and water saved", "Crops harvested and trees that survive"] },
];

const roles = [
  ["Students", "Sort their leftovers, plant, water, harvest and chart totals", "Gas, machinery, chemicals, electrical panels and waste handling"],
  ["Teachers", "Supervise, link the work to lessons, check the data", "Specialist repairs"],
  ["Support staff", "Weigh, record and collect the waste once a day", "Work they have not been trained for"],
  ["Parents", "Give consent, send thoughtful lunches, volunteer skills", "Restricted service areas"],
  ["Specialists", "Survey, install and maintain larger systems", "Unsupervised contact with students"],
];

const safety = [
  "The digester and compost curing area sit behind a locked fence, for trained adults only.",
  "There is no gas equipment in classrooms or play areas.",
  "Corridors, gates and emergency exits stay clear at all times.",
  "No child handles gas, machinery, digesters, chemicals or collected waste.",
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

      <section id="method" className="bg-mist">
        <div className="wrap section">
          <h2 className="h2">Seven steps for a greener school</h2>
          <p className="lead mt-4 max-w-2xl">Any school can adapt the same method once its leadership approves. The school stays in control throughout.</p>
          <ol className="mt-12 divide-y divide-line/50 border-y border-line/50">
            {steps.map((p, i) => (
              <li key={p.title} className="grid gap-2 py-6 lg:grid-cols-[4rem_1fr_1.6fr] lg:items-baseline lg:gap-8">
                <span aria-hidden className="font-display text-4xl text-leaf">{i + 1}</span>
                <h3 className="h3">{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="audit" className="wrap section">
        <div className="max-w-3xl">
          <h2 className="h2">The first request: a 12 to 15 school-day waste audit</h2>
          <p className="lead mt-5">The idea is to turn the ordinary lunch break into a circular-economy experience, without taking time away from lessons. We are asking for permission to measure, not to install a biogas plant.</p>
        </div>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {audit.map((a) => <li key={a.title} className="border-t-2 border-leaf pt-4"><h3 className="h3">{a.title}</h3><p className="mt-2">{a.text}</p></li>)}
        </ol>
      </section>

      <section className="on-dark bg-forest text-on-forest">
        <div className="wrap section">
          <h2 className="h2 text-paper">The tiffin waste station</h2>
          <p className="lead mt-4 max-w-2xl">Waste is not waste until we mix it. The best leftovers are the ones that never happen, so we start by encouraging children not to waste food they can eat.</p>
          <dl className="mt-12 grid gap-10 md:grid-cols-3">
            {streams.map((w) => <div key={w.title}><dt className="h3 font-display text-lime">{w.title}</dt><dd className="mt-2">{w.text}</dd></div>)}
          </dl>
          <div className="mt-14 border-t border-on-forest/30 pt-10 lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <h3 className="h3 text-paper">From waste to energy, one stage at a time</h3>
            <div className="mt-4 space-y-4 lg:mt-0">
              <p>We start with a manageable group of classes. Sorted leftovers go to an authorised biogas operator, and we record the quantity and what is actually recovered.</p>
              <p>If the school has enough steady waste, we look into a small, professionally installed biogas plant in a zone for adults only. The gas could replace some cooking fuel or support a demonstration of energy generation.</p>
            </div>
          </div>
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
          <Image src={weighing} alt="Concept picture of a caretaker in gloves holding a bucket of food scraps beside a teacher with a clipboard, both in Green Gang T-shirts" placeholder="blur" sizes="(min-width: 1024px) 42vw, 100vw" className="rounded-card" />
          <div>
            <h2 className="h2">Safety comes before ambition</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 marker:text-ocean">{safety.map((s) => <li key={s}>{s}</li>)}</ul>
            <p className="mt-6">Have a question about the pilot? <Link href="/contact" className="link">Ask us directly</Link>.</p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2">Let us begin together</h2>
        <p className="lead mt-4 max-w-3xl">Dear school leadership, the first step is modest: a supervised waste audit and a student team with a teacher coordinator. Together we can look at the results, then decide what a practical plan looks like for your campus. No fee is proposed for the first school.</p>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {invite.map((v) => <div key={v.title} className="border-t-2 border-forest pt-5"><h3 className="h3">{v.title}</h3><ul className="mt-4 list-disc space-y-2 pl-5 marker:text-leaf">{v.items.map((t) => <li key={t}>{t}</li>)}</ul></div>)}
        </div>
      </section>

      <Cta title="Is your school next?" text="If you run or work in a school and want to follow the pilot closely, tell us about your campus." href="/contact" label="Send an enquiry" second={{ href: "/green-school", label: "Explore the Green School" }} />
    </>
  );
}
