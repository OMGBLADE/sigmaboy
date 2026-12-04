"use client";

// Registers GSAP plugins once, client-side only. Import gsap from here everywhere.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

// Debounced refresh, used after images and fonts load so pin/trigger
// positions are measured against the final layout.
let refreshTimer;
export function refreshSoon(delay = 150) {
  if (typeof window === "undefined") return;
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), delay);
}

// Stroke-draw helper. Drawable SVG parts use pathLength="1",
// so no getTotalLength() measuring is needed.
export function hideStrokes(targets) {
  gsap.set(targets, { strokeDasharray: 1, strokeDashoffset: 1 });
}

export { gsap, ScrollTrigger, useGSAP };
