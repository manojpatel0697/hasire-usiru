import { Film } from "./film";
import { films } from "@/content/films";

export function Films() {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-6">
      {films.map((f) => (
        <li key={f.file}>
          <Film file={f.file} title={f.title} />
          <h3 className="h3 mt-5">{f.title}</h3>
          <p id={`film-${f.file}`} className="mt-2">
            {f.text}
          </p>
          <p className="mt-1 text-sm">{f.seconds} seconds, no sound</p>
        </li>
      ))}
    </ul>
  );
}
