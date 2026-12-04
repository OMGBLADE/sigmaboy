// Quill feather, nib at bottom-left (0, 100%) so it can "write" along a line.
export default function Quill({ className = "" }) {
  return (
    <svg
      className={`quill ${className}`}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path className="draw" pathLength="1" d="M4 116 C30 84 62 44 114 6 C104 40 82 72 44 92 C34 98 24 104 16 106" />
      <path className="draw" pathLength="1" d="M4 116 L80 38" />
      <path className="draw" pathLength="1" d="M58 60 L74 64 M46 72 L60 78 M70 48 L86 50" />
    </svg>
  );
}

// Handwritten-style underline drawn by the quill.
export function Underline({ className = "" }) {
  return (
    <svg
      className={`underline ${className}`}
      viewBox="0 0 400 24"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="draw"
        pathLength="1"
        vectorEffect="non-scaling-stroke"
        d="M4 15 C70 6 120 20 190 11 S320 5 396 13"
      />
    </svg>
  );
}
