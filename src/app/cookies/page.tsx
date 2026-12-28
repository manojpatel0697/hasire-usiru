import { ConsentButton } from "@/components/layout/consent";
import { LegalPage } from "@/components/ui/legal-page";
import { pageMeta } from "@/lib/page-meta";
import { readEnv } from "@/server/env";

export const metadata = pageMeta(
  "/cookies",
  "Cookie policy",
  "Which cookies and browser storage the Hasire Usiru website uses, and how to change your choice.",
);

export default function Cookies() {
  const analytics = Boolean(readEnv().gaId);
  return (
    <LegalPage title="Cookie policy" updated="28 December 2026">
      {analytics ? (
        <>
          <p className="lead">We use one optional tool, Google Analytics, and only if you say yes.</p>
          <h2>If you accept</h2>
          <p>
            Google Analytics sets cookies whose names start with <code>_ga</code>. They last up to two years and help us
            count visits and see which pages are read. We have switched off advertising features. Google may process
            this information outside India.
          </p>
          <h2>If you decline</h2>
          <p>Google Analytics is not loaded and sets no cookies. If you are under 18, please decline.</p>
          <h2>What we always store</h2>
          <p>
            We save your yes or no in your browser under the name <code>analytics-consent</code>, so we do not ask
            again.
          </p>
          <ConsentButton className="btn btn-outline mt-4" />
        </>
      ) : (
        <>
          <p className="lead">This website does not set any cookies.</p>
          <p>
            There is no analytics, advertising or social media tracking here, so there is no cookie banner either. If we
            ever add optional cookies, we will ask first and explain them on this page.
          </p>
          <h2>Links to other sites</h2>
          <p>If you follow a link to another website, that site&apos;s own cookie policy applies.</p>
        </>
      )}
    </LegalPage>
  );
}
