// Shared motion tokens: one place to tune the feel of the whole page.
// Main easings are mirrored as CSS custom properties in app/globals.css.

export const DUR = {
  fast: 0.5,
  reveal: 1.1, // standard fade-and-rise
  slow: 1.4, // hero beats, big type
  ambient: 3.2, // idle float, drift
};

export const EASE = {
  out: "power3.out", // --ease-out
  inOut: "power2.inOut", // --ease-in-out
  expo: "expo.out", // --ease-expo
  draw: "power2.inOut", // stroke drawing
  pendulum: "elastic.out(1, 0.32)", // damped swing of the pans
  settle: "back.out(2.4)", // gavel settle
  linear: "none",
};

export const STAGGER = {
  line: 0.08,
  word: 0.14,
  item: 0.15,
};

// Scrub smoothing for every scrubbed scene (0.6 – 1 feels best).
export const SCRUB = 0.8;

// Pinned "weighing the case" scene length, as % of viewport height.
export const PIN_LENGTH = { desktop: 180, mobile: 150 };

export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  mobile: "(max-width: 767px)",
};
