import Link from "next/link";

export const metadata = { title: "Page not found | Hasire Usiru" };

export default function NotFound() {
  return (
    <section className="wrap section">
      <h1 className="h1">Nothing is growing here</h1>
      <p className="lead mt-6">
        We could not find that page. It may have moved, or the address may have a typing mistake.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link href="/green-school" className="btn btn-outline">
          Explore the Green School
        </Link>
      </div>
    </section>
  );
}
