const tones = {
  mist: "bg-mist",
  sky: "bg-sky",
  forest: "on-dark bg-forest text-on-forest",
};

type Props = {
  /** Background band. Without one the section sits on the plain page. */
  tone?: keyof typeof tones;
  id?: string;
  className?: string;
  children: React.ReactNode;
};

/** A page section with the site's standard width and spacing. `className` lays out its contents. */
export function Section({ tone, id, className, children }: Props) {
  const content = className ? `wrap section ${className}` : "wrap section";
  if (!tone) {
    return (
      <section id={id} className={content}>
        {children}
      </section>
    );
  }
  return (
    <section id={id} className={tones[tone]}>
      <div className={content}>{children}</div>
    </section>
  );
}
