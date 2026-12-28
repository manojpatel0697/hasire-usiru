"use client";

import { useEffect, useState } from "react";

const KEY = "analytics-consent";
const OPEN = "open-consent";
type Choice = "yes" | "no";

function read(): Choice | null {
  try {
    return localStorage.getItem(KEY) as Choice | null;
  } catch {
    return null;
  }
}

/** Google Analytics is not requested at all until someone accepts. */
export function Consent({ gaId }: { gaId: string }) {
  const [show, setShow] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);

  useEffect(() => {
    const saved = read();
    // Browser storage can only be read after the page has loaded.
    // oxlint-disable-next-line react/set-state-in-effect
    setChoice(saved);
    setShow(saved === null);
    const open = () => setShow(true);
    addEventListener(OPEN, open);
    return () => removeEventListener(OPEN, open);
  }, []);

  useEffect(() => {
    if (choice !== "yes" || document.getElementById("ga")) return;
    const w = window as unknown as { dataLayer: unknown[] };
    w.dataLayer ??= [];
    // gtag reads the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    function gtag(..._args: unknown[]) {
      w.dataLayer.push(arguments);
    }
    gtag("js", new Date());
    gtag("config", gaId, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = Object.assign(document.createElement("script"), {
      id: "ga",
      async: true,
      src: `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`,
    });
    document.head.append(s);
  }, [choice, gaId]);

  const decide = (next: Choice) => {
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* private mode: ask again next time */
    }
    setShow(false);
    if (next === "no" && choice === "yes") {
      for (const c of document.cookie
        .split("; ")
        .map((v) => v.split("=")[0])
        .filter((n) => n.startsWith("_ga"))) {
        for (const d of ["", `; domain=${location.hostname}`, `; domain=.${location.hostname}`])
          document.cookie = `${c}=; Max-Age=0; path=/${d}`;
      }
      location.reload(); // unloads the running analytics script
      return;
    }
    setChoice(next);
  };

  if (!show) return null;
  return (
    <section
      aria-label="Cookie choice"
      className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-2xl rounded-card border border-line bg-paper p-6 shadow-xl"
    >
      <p>
        May we use Google Analytics cookies to count visits? The site works the same if you say no. If you are under 18,
        please choose No.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className="btn btn-outline" onClick={() => decide("no")}>
          No, thanks
        </button>
        <button type="button" className="btn btn-outline" onClick={() => decide("yes")}>
          Yes, allow
        </button>
      </div>
    </section>
  );
}

export function ConsentButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => dispatchEvent(new Event(OPEN))}>
      Change cookie choice
    </button>
  );
}
