"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DUR, EASE, MQ } from "@/lib/motion";

const OFFSETS = {
  up: (d) => ({ y: d }),
  down: (d) => ({ y: -d }),
  left: (d) => ({ x: d }),
  right: (d) => ({ x: -d }),
  none: () => ({}),
};

/**
 * Reusable scroll reveal (fade + rise by default).
 * - stagger > 0 animates the direct children instead of the wrapper.
 * - Hidden state is set from JS only, so content stays visible without JS.
 */
export default function Reveal({
  as: Tag = "div",
  children,
  delay = 0,
  direction = "up",
  distance = 36,
  stagger = 0,
  start = "top 85%",
  className,
  ...rest
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      const targets = stagger ? el.children : el;
      const mm = gsap.matchMedia();

      mm.add({ motion: MQ.motion, reduce: MQ.reduce }, ({ conditions }) => {
        const offset = conditions.reduce ? {} : (OFFSETS[direction] || OFFSETS.up)(distance);
        gsap.fromTo(
          targets,
          { opacity: 0, ...offset },
          {
            opacity: 1,
            x: 0,
            y: 0,
            delay,
            stagger,
            duration: conditions.reduce ? 0.6 : DUR.reveal,
            ease: EASE.out,
            scrollTrigger: { trigger: el, start, once: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
