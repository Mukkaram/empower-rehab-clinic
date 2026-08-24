// A goniometer is the actual tool physiotherapists use to measure joint
// range of motion. This arc-with-ticks motif is the site's recurring
// signature element — used as a divider under headings and as ambient
// background texture, grounded in the real subject matter.

export default function GoniometerArc({
  className = "",
  color = "#149EAE",
  degrees = 120,
}) {
  const ticks = Array.from({ length: 7 }, (_, i) => i * (degrees / 6));

  return (
    <svg
      viewBox="0 0 200 110"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 10 100 A 90 90 0 0 1 190 100"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {ticks.map((deg, i) => {
        const rad = ((180 - deg) * Math.PI) / 180;
        const x1 = 100 + 90 * Math.cos(rad);
        const y1 = 100 - 90 * Math.sin(rad);
        const x2 = 100 + 80 * Math.cos(rad);
        const y2 = 100 - 80 * Math.sin(rad);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth={i === 0 || i === 6 ? 2 : 1.25}
            opacity={i === 3 ? 1 : 0.55}
          />
        );
      })}
      <circle cx="100" cy="100" r="2.5" fill={color} />
    </svg>
  );
}
