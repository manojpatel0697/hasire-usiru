"use client";

import { useEffect, useRef, useState } from "react";

/** A film whose poster loads only when it is nearly in view: browsers fetch posters at once otherwise. */
export function Film({ file, title }: { file: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          seen.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    seen.observe(ref.current!);
    return () => seen.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      controls
      muted
      playsInline
      preload="none"
      poster={near ? `/films/${file}.webp` : undefined}
      width={720}
      height={1280}
      aria-label={`Film: ${title}`}
      aria-describedby={`film-${file}`}
      className="aspect-9/16 h-auto w-full rounded-card bg-forest object-cover"
    >
      <source src={`/films/${file}.mp4`} type="video/mp4" />
    </video>
  );
}
