"use client";

import { useRef } from "react";
import { gsap, useGSAP, hideStrokes } from "@/lib/gsap";
import { DUR, EASE, MQ } from "@/lib/motion";
import { CLOSING, FRIEND, FROM, VERDICT } from "@/lib/content";
import Reveal from "./Reveal";
import Scales from "./svg/Scales";
import Gavel, { armTo } from "./svg/Gavel";

// Deterministic ember layout (same on server and client).
const EMBERS = Array.from({ length: 16 }, (_, i) => ({
  left: `${8 + ((i * 37) % 84)}%`,
  bottom: `${(i * 23) % 40}%`,
  size: 2 + (i % 3),
}));

export default function Closing() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      const stage = q(".closing__stage")[0];

      const scalesWrap = q(".closing__scales");
      const gavelWrap = q(".closing__gavel");
      const verdict = q(".closing__verdict");
      const signoff = q(".closing__name, .closing__sign");

      mm.add({ motion: MQ.motion, reduce: MQ.reduce, mobile: MQ.mobile }, ({ conditions }) => {
        const { reduce, mobile } = conditions;

        if (reduce) {
          gsap.set(q(".closing__glow"), { opacity: 0.6 });
          gsap.fromTo([scalesWrap, gavelWrap, verdict, signoff], { opacity: 0 }, {
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            scrollTrigger: { trigger: stage, start: "top 75%", once: true },
          });
          return;
        }

        const arm = q(".gavel__arm");
        const page = document.getElementById("page");

        hideStrokes(q(".closing__stage .draw"));
        gsap.set([scalesWrap, gavelWrap, verdict, signoff], { opacity: 0 });

        // Embers: slow, restrained drift. Built paused, started by the timeline.
        const embers = q(".ember").map((el) => {
          const d = gsap.utils.random(6, 10);
          const rise = gsap.utils.random(mobile ? 120 : 160, mobile ? 220 : 320);
          return gsap
            .timeline({ repeat: -1, delay: gsap.utils.random(0, 4), paused: true })
            .fromTo(el, { y: 0, x: 0 }, { y: -rise, x: gsap.utils.random(-24, 24), duration: d, ease: "none" }, 0)
            .fromTo(el, { opacity: 0 }, { opacity: gsap.utils.random(0.45, 0.85), duration: d * 0.3, ease: "sine.out" }, 0)
            .to(el, { opacity: 0, duration: d * 0.4, ease: "sine.in" }, d * 0.6);
        });

        // ── The Verdict: closing timeline ──────────────────────────
        gsap
          .timeline({
            defaults: { ease: EASE.out },
            scrollTrigger: { trigger: stage, start: "top 60%", once: true },
          })
          .addLabel("balance")
          .fromTo(scalesWrap, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: DUR.reveal }, "balance")
          .to(q(".closing__scales .draw"), { strokeDashoffset: 0, duration: 1.2, stagger: 0.04, ease: EASE.draw }, "balance")
          .fromTo(q(".closing__glow"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: DUR.slow }, "balance+=0.5")
          .to(gavelWrap, { opacity: 1, duration: 0.5 }, "balance+=0.8")
          .to(q(".closing__gavel .draw"), { strokeDashoffset: 0, duration: 0.8, stagger: 0.05, ease: EASE.draw }, "balance+=0.8")

          .addLabel("windup", "balance+=1.8")
          .to(arm, { ...armTo(30), duration: 0.45, ease: "power2.out" }, "windup")
          .to(arm, { ...armTo(-3), duration: 0.12, ease: "power4.in" }, "windup+=0.5")
          .addLabel("impact", "windup+=0.62")
          .to(arm, { ...armTo(0), duration: 0.7, ease: EASE.settle }, "impact")
          // Micro-shake. A .to() (not fromTo) so nothing touches the wrapper before impact,
          // and the transform is cleared after: a leftover transform would break pinning.
          .to(
            page,
            {
              keyframes: { x: [0, -3, 3, -2, 2, 0], y: [0, 1, -1, 1, 0, 0] },
              duration: 0.32,
              ease: "none",
              onComplete: () => gsap.set(page, { clearProps: "transform" }),
            },
            "impact"
          )
          .fromTo(
            q(".closing__pulse"),
            { opacity: 0.7, scale: 0.15 },
            { opacity: 0, scale: 2.6, duration: 1.2, ease: "power2.out" },
            "impact"
          )

          .addLabel("verdict", "impact+=0.45")
          .fromTo(verdict, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: DUR.reveal }, "verdict")
          .add(() => embers.forEach((t) => t.play()), "verdict+=0.2")

          .addLabel("signature", "verdict+=0.9")
          .fromTo(signoff, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: DUR.reveal, stagger: 0.3 }, "signature");
      });
    },
    { scope: root }
  );

  return (
    <section className="closing" ref={root} id="verdict" aria-labelledby="verdict-title">
      <header className="section-head">
        <p className="eyebrow">Part IV</p>
        <h2 id="verdict-title" className="section-title">The Verdict</h2>
      </header>

      <Reveal className="closing__wish" stagger={0.15}>
        {CLOSING.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </Reveal>

      <div className="closing__finale">
        <div className="closing__embers" aria-hidden="true">
          {EMBERS.map((e, i) => (
            <span
              key={i}
              className="ember"
              style={{ left: e.left, bottom: e.bottom, width: e.size, height: e.size }}
            />
          ))}
        </div>

        <div className="closing__stage" aria-hidden="true">
          <div className="closing__glow" />
          <div className="closing__scales">
            <Scales />
          </div>
          <div className="closing__gavel">
            <div className="closing__pulse" />
            <Gavel />
          </div>
        </div>

        <p className="closing__verdict">{VERDICT}</p>
        <p className="closing__name">{FRIEND}</p>
        <p className="closing__sign">— from {FROM}</p>
      </div>
    </section>
  );
}
