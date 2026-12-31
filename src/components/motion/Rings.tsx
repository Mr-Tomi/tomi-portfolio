/* Faded rings and a dot texture, borrowed from Veyla's look. Purely decorative. */
export default function Rings({
  className = "",
  size = 900,
  tone = "rgba(255,255,255,0.07)",
}: {
  className?: string;
  size?: number;
  tone?: string;
}) {
  const radii = [120, 200, 285, 375, 440];
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 900 900" className="w-full h-full">
        {radii.map((r, i) => {
          const c = 2 * Math.PI * r;
          return (
            <circle
              key={r}
              cx="450"
              cy="450"
              r={r}
              fill="none"
              stroke={tone}
              strokeWidth={1.2}
              // two small breaks per ring, so the slow turn is visible
              strokeDasharray={`${c / 2 - 14} 14`}
              className={i % 2 ? "ring-turn-rev" : "ring-turn"}
              style={{ transformOrigin: "450px 450px", animationDuration: `${70 + i * 18}s` }}
            />
          );
        })}
      </svg>
    </div>
  );
}

export function Dots({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-0 dot-texture ${className}`} />;
}
