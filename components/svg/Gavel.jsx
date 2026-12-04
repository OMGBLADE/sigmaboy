// Gavel + sound block. .gavel__arm rotates around the hand (226,132):
// positive angle lifts the head, 0 = resting on the block.

export const armTo = (deg) => ({ attr: { transform: `rotate(${deg} 226 132)` } });

export default function Gavel({ className = "" }) {
  return (
    <svg
      className={`gavel ${className}`}
      viewBox="0 0 240 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <g className="gavel__block">
        <rect className="draw" pathLength="1" x="92" y="160" width="96" height="16" rx="3" />
        <path className="draw" pathLength="1" d="M70 184 H210" />
      </g>

      <g className="gavel__arm" transform="rotate(0 226 132)">
        <rect className="draw" pathLength="1" x="122" y="102" width="36" height="58" rx="6" />
        <path className="draw" pathLength="1" d="M122 114 H158 M122 148 H158" />
        <path className="draw" pathLength="1" d="M158 128 H222 Q228 132 222 136 H158" />
      </g>
    </svg>
  );
}
