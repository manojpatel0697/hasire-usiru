type Props = { title: string; updated: string; children: React.ReactNode };

export function LegalPage({ title, updated, children }: Props) {
  return (
    <article className="wrap section prose-page">
      <h1 className="h1">{title}</h1>
      <p className="mt-4">Last updated: {updated}</p>
      {children}
    </article>
  );
}
