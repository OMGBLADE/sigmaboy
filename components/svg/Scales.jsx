// Scales of justice: single-stroke line art.
// Every drawable part has pathLength="1" so it can be drawn with
// strokeDasharray: 1 / strokeDashoffset: 1 → 0.
// Rotation uses explicit SVG pivots via the transform attribute (deterministic,
// no bbox maths): beam pivots on the post (200,64), each pan on its hook.

const PIVOTS = { beam: [200, 64], pans: [[66, 64], [334, 64]] };
const rot = (a, [x, y]) => `rotate(${a} ${x} ${y})`;

// GSAP vars: gsap.to(".scales__beam", beamTo(-9)), gsap.to(".scales__pan", pansTo(9))
export const beamTo = (deg) => ({ attr: { transform: rot(deg, PIVOTS.beam) } });
export const pansTo = (deg) => ({
  attr: { transform: (i) => rot(typeof deg === "function" ? deg(i) : deg, PIVOTS.pans[i]) },
});

export default function Scales({ className = "" }) {
  return (
    <svg
      className={`scales ${className}`}
      viewBox="0 0 400 330"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <g className="scales__stand">
        <circle className="draw" pathLength="1" cx="200" cy="36" r="7" />
        <path className="draw" pathLength="1" d="M200 43 V292" />
        <path className="draw" pathLength="1" d="M186 120 H214 M190 200 H210" />
        <path className="draw" pathLength="1" d="M164 292 Q200 270 236 292" />
        <path className="draw" pathLength="1" d="M132 304 H268" />
      </g>

      <g className="scales__beam" transform="rotate(0 200 64)">
        <path className="draw scales__bar" pathLength="1" d="M66 64 Q200 54 334 64" />
        <circle className="draw" pathLength="1" cx="200" cy="61" r="4" />

        <g className="scales__drop">
        <g className="scales__pan scales__pan--l" transform="rotate(0 66 64)">
          <path className="draw" pathLength="1" d="M66 64 L32 172 M66 64 L100 172" />
          <path className="draw" pathLength="1" d="M22 172 H110 Q100 204 66 204 Q32 204 22 172 Z" />
        </g>

        <g className="scales__pan scales__pan--r" transform="rotate(0 334 64)">
          <path className="draw" pathLength="1" d="M334 64 L300 172 M334 64 L368 172" />
          <path className="draw" pathLength="1" d="M290 172 H378 Q368 204 334 204 Q300 204 290 172 Z" />
        </g>
        </g>
      </g>
    </svg>
  );
}
