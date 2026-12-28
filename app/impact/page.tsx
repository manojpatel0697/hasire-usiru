import Link from "next/link";
import impact from "@/assets/impact.webp";
import { Cta, Hero } from "@/components/ui";
import { measures } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("/impact", "Impact: measure what matters",
  "Eight things a Green School records, from food waste and water to trees still alive after a year, with how, how often and by whom.");

const rules = [
  { title: "Baseline before targets", text: "We record normal weeks first. A target without a starting point is only a guess." },
  { title: "Same method every time", text: "Same scale, same hour, same sheet. Otherwise a change in the number may only be a change in the method." },
  { title: "Bad news is published too", text: "If a crop fails or trees die, it goes in the report. The next school needs to know." },
  { title: "No claims without checks", text: "Words like zero discharge, net zero and carbon credits need outside verification. Until then, they are aims." },
];

export default function Impact() {
  return (
    <>
      <Hero image={impact}>
        <h1 className="h1">Measure what matters.</h1>
        <p className="lead mt-6 max-w-lg text-ink">Real progress means measurable action. The pilot records results before any targets are set.</p>
        <div className="card mt-10 max-w-xl">
          <h2 className="h3">No results to show yet</h2>
          <p className="mt-2">The pilot has not started, so there are no figures here. When it does, each measure below will show its baseline and its latest reading.</p>
        </div>
      </Hero>

      <section className="wrap section">
        <h2 className="h2">Eight things we will record</h2>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {measures.map((m) => (
            <li key={m.title} className="flex flex-col rounded-card bg-sky p-6">
              <h3 className="text-xl leading-snug text-ocean">{m.title}</h3>
              <dl className="mt-4 space-y-2 text-[0.95rem]">
                <div><dt className="inline font-semibold text-ink">How: </dt><dd className="inline">{m.how}</dd></div>
                <div><dt className="inline font-semibold text-ink">Unit: </dt><dd className="inline">{m.unit}</dd></div>
                <div><dt className="inline font-semibold text-ink">Who: </dt><dd className="inline">{m.who}</dd></div>
                <div><dt className="inline font-semibold text-ink">When: </dt><dd className="inline">{m.often}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist">
        <div className="wrap section grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 className="h2">Four rules for honest numbers</h2>
            <p className="mt-5">Data collected by students can be good data, as long as everyone follows the same rules.</p>
          </div>
          <dl className="grid gap-8 sm:grid-cols-2">
            {rules.map((r) => <div key={r.title}><dt className="h3 font-display text-ink">{r.title}</dt><dd className="mt-2">{r.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="on-dark bg-forest text-on-forest">
        <div className="wrap section grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 className="h2 text-paper">Carbon literacy comes before carbon credits</h2>
          <div className="space-y-5">
            <p className="lead">Children should learn how emissions are measured, and why checking matters.</p>
            <p>Resource savings come first: less food wasted, less cooking fuel bought, less rubbish sent away. Verified carbon credits may be possible one day, perhaps with several schools together. A qualified specialist would have to confirm that, and neither credits nor income are guaranteed.</p>
            <p>We will never encourage a school to create more waste in order to earn credits.</p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="max-w-3xl">
          <h2 className="h2">Try it at home this week</h2>
          <p className="mt-5">You can take a baseline without waiting for your school.</p>
          <ol className="mt-6 list-decimal space-y-3 pl-6 marker:font-semibold marker:text-leaf">
            <li>Keep one container for food scraps, and weigh it every evening for seven days.</li>
            <li>Write each weight down, with a note about what was thrown away most.</li>
            <li>Add the seven numbers together. That total is your baseline.</li>
            <li>Pick one change, such as smaller first servings, and weigh for another week.</li>
          </ol>
          <p className="mt-6">Then tell us what you found when you <Link href="/join" className="link">join the Green Gang</Link>.</p>
        </div>
      </section>

      <Cta title="One school. One city. One nation." text="Students, teachers, parents and school staff all have a part to play. Care for a tree, grow food or save one resource at a time." label="Become a Green Warrior" />
    </>
  );
}
