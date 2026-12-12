/** Un mismo trazo se abre en abanico alrededor del centro. */
export default function Bloom({ className, compact = false }: { className: string; compact?: boolean }) {
  const count = compact ? 16 : 48;
  return (
    <svg
      viewBox="-102 -102 204 204"
      fill="none"
      stroke="currentColor"
      strokeWidth={compact ? 3 : 0.65}
      className={className}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => (
        <ellipse
          key={i}
          cx="34"
          rx="65"
          ry="31"
          transform={`rotate(${(i * 360) / count}) rotate(28 34 0)`}
        />
      ))}
    </svg>
  );
}
