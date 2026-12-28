import { Film } from "./film";
import { films } from "@/content/films";

/** The films in one row that scrolls sideways when it does not fit. */
export function Films() {
  return (
    // Focusable so the arrow keys can scroll it; visitors without a mouse need that.
    <section
      aria-label="Films"
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      className="-mx-5 snap-x scroll-px-5 overflow-x-auto px-5 pt-2 pb-6 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-14 lg:scroll-px-14 lg:px-14"
    >
      <ul className="flex gap-6 lg:gap-8">
        {films.map((f) => (
          <li key={f.file} className="w-[72vw] max-w-72 shrink-0 snap-start">
            <Film file={f.file} title={f.title} />
            <h3 className="h3 mt-5">{f.title}</h3>
            <p id={`film-${f.file}`} className="mt-2">
              {f.text}
            </p>
            <p className="mt-1 text-sm">{f.seconds} seconds, no sound</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
