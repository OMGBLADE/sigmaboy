"use client";

import { useEffect } from "react";
import { refreshSoon } from "@/lib/gsap";

// Marks GSAP as live (cancels the no-JS safety fallback in layout.js)
// and refreshes ScrollTrigger once fonts and images have settled.
export default function MotionBoot() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("gsap-live");

    const onLoad = () => refreshSoon();
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    document.fonts?.ready.then(onLoad);

    return () => window.removeEventListener("load", onLoad);
  }, []);

  return null;
}
