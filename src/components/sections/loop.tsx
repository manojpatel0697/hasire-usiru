import Image from "next/image";
import logo from "@/assets/logo.webp";
import { loop } from "@/content/home";

/** A point on the ring, in the drawing's own units. 0 degrees is the top. */
const at = (deg: number) =>
  `${480 + 330 * Math.sin((deg * Math.PI) / 180)} ${352 - 270 * Math.cos((deg * Math.PI) / 180)}`;

/** The circular school economy, drawn as a ring around the logo on wide screens and a list on phones. */
export function Loop() {
  return (
    <div className="relative mx-auto lg:h-[44rem] lg:w-[60rem]">
      <svg aria-hidden viewBox="0 0 960 704" className="absolute inset-0 hidden size-full lg:block">
        <defs>
          <marker
            id="tip"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 10 5 0 10z" fill="#2b7a1f" />
          </marker>
        </defs>
        {loop.map((_, i) => {
          const mid = i * 60 + 30;
          return (
            <path
              key={i}
              d={`M${at(mid - 7)} A330 270 0 0 1 ${at(mid + 7)}`}
              fill="none"
              stroke="#2b7a1f"
              strokeWidth="4"
              markerEnd="url(#tip)"
            />
          );
        })}
      </svg>
      <Image
        src={logo}
        alt=""
        sizes="(min-width: 1024px) 288px, 160px"
        className="mx-auto mb-8 w-40 lg:absolute lg:top-1/2 lg:left-1/2 lg:mb-0 lg:w-72 lg:-translate-1/2"
      />
      <ol className="relative space-y-3 lg:static lg:space-y-0">
        {loop.map((s, i) => {
          const a = (i * 60 * Math.PI) / 180;
          return (
            <li
              key={s.title}
              className="rounded-card border border-hair bg-paper p-5 lg:absolute lg:top-(--y) lg:left-(--x) lg:w-60 lg:-translate-1/2 lg:text-center"
              style={
                { "--x": `${50 + 34.375 * Math.sin(a)}%`, "--y": `${50 - 41 * Math.cos(a)}%` } as React.CSSProperties
              }
            >
              <h3 className="text-lg">
                <span className="text-leaf">{i + 1}.</span> {s.title}
              </h3>
              <p className="mt-1 text-[0.95rem]">{s.text}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
