/** A plant with a given number of leaf pairs: more pairs, taller plant. */
export function Sprout({ pairs }: { pairs: number }) {
  const height = 60 + pairs * 46;
  return (
    <svg aria-hidden viewBox={`0 0 120 ${height}`} width={120} height={height} className="fill-lime">
      <path d={`M60 ${height}V30`} className="stroke-lime" strokeWidth="3" />
      <path d="M60 40C44 26 46 12 60 0C74 12 76 26 60 40Z" />
      {Array.from({ length: pairs }, (_, i) => {
        const y = 74 + i * 46;
        return (
          <path
            key={y}
            d={`M60 ${y}C70 ${y - 26} 96 ${y - 34} 118 ${y - 28}C110 ${y - 6} 84 ${y + 6} 60 ${y}C50 ${y - 26} 24 ${y - 34} 2 ${y - 28}C10 ${y - 6} 36 ${y + 6} 60 ${y}Z`}
          />
        );
      })}
    </svg>
  );
}
