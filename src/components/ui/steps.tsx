type Props = { items: { title?: string; text: string }[] };

/** Numbered steps joined by a line, like points along a stem. */
export function Steps({ items }: Props) {
  return (
    <ol>
      {items.map((s, i) => (
        <li key={s.text} className="relative pb-10 pl-18 last:pb-0">
          {i < items.length - 1 && <span aria-hidden className="absolute top-12 bottom-0 left-6 w-0.5 bg-leaf/40" />}
          <span
            aria-hidden
            className="absolute top-0 left-0 grid size-12 place-items-center rounded-[0.5rem_1.5rem_0.5rem_1.5rem] bg-forest font-display text-xl text-lime"
          >
            {i + 1}
          </span>
          {s.title && <h3 className="h3 pt-1.5">{s.title}</h3>}
          <p className={s.title ? "mt-2" : "pt-2.5"}>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
