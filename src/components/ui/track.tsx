type Props = { items: { title: string; text: string }[] };

const connector =
  "absolute top-8 -bottom-8 left-[0.9rem] w-0.5 bg-leaf md:top-[0.9rem] md:right-[-1.5rem] md:bottom-auto md:left-0 md:h-0.5 md:w-auto";

/** A dated sequence: vertical on phones, a joined line on larger screens. */
export function Track({ items }: Props) {
  return (
    <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
      {items.map((item, i) => (
        <li key={item.title} className="relative pl-12 md:pt-14 md:pl-0">
          {i < items.length - 1 && <span aria-hidden className={connector} />}
          <span
            aria-hidden
            className="absolute top-0 left-0 grid size-8 place-items-center rounded-full border-2 border-leaf bg-paper"
          >
            <span className="size-3 rounded-full bg-leaf" />
          </span>
          <h3 className="h3">{item.title}</h3>
          <p className="mt-1">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
