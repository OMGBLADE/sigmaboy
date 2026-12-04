// Roman pillar silhouette for the background (very low opacity).
export default function Pillar({ className = "", style }) {
  return (
    <svg
      className={`pillar ${className}`}
      style={style}
      viewBox="0 0 100 420"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 10 H94 M10 18 H90 M14 18 Q14 32 22 34 H78 Q86 32 86 18" />
      <path d="M20 34 V384 M80 34 V384" />
      <path d="M34 40 V378 M50 40 V378 M66 40 V378" />
      <path d="M16 384 H84 M10 394 H90 M4 406 H96" />
    </svg>
  );
}
