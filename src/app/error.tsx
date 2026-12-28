"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="wrap section">
      <h1 className="h1">Something went wrong</h1>
      <p className="lead mt-6">The page did not load properly. Trying again usually fixes it.</p>
      <button type="button" className="btn btn-primary mt-8" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
