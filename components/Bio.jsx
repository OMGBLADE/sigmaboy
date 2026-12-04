"use client";

import { useRef } from "react";
import { gsap, useGSAP, hideStrokes } from "@/lib/gsap";
import { DUR, EASE, STAGGER, SCRUB, PIN_LENGTH, MQ } from "@/lib/motion";
import { BIO, FRIEND, TRAITS } from "@/lib/content";
import Scales, { beamTo, pansTo } from "./svg/Scales";
import Quill, { Underline } from "./svg/Quill";
import Pillar from "./svg/Pillar";

const NUMERALS = ["I", "II", "III", "IV", "V"];
// Beam angle for each argument: the case sways, then comes to rest balanced.
const ANGLES = [-9, 7, -4, 0];
const PILLARS = [
  { left: "4%", speed: 8, scale: 1 },
  { left: "22%", speed: 22, scale: 0.7 },
  { left: "74%", speed: 14, scale: 0.85 },
  { left: "90%", speed: 30, scale: 1.1 },
];

// Groups word spans by rendered line (read once at setup, never on scroll)
// and returns a per-word delay so lines reveal one after another.
function lineDelays(words, step) {
  let top = null;
  let line = -1;
  return words.map((w) => {
    if (w.offsetTop !== top) {
      top = w.offsetTop;
      line += 1;
    }
    return line * step;
  });
}

export default function Bio() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add({ motion: MQ.motion, reduce: MQ.reduce, mobile: MQ.mobile }, ({ conditions }) => {
        const { reduce, mobile } = conditions;

        // Reduced motion: no pin, no parallax. Simple fades, static drawn SVGs.
        if (reduce) {
          q(".case__arg, .bio__head, .trait").forEach((el) =>
            gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.6, scrollTrigger: { trigger: el, start: "top 85%", once: true } })
          );
          return;
        }

        // ── Quill writes the underline beneath the title ───────────
        const underlineWrap = q(".bio__underline")[0];
        const quill = q(".bio__quill");
        hideStrokes(q(".bio__underline .underline .draw"));
        gsap
          .timeline({ scrollTrigger: { trigger: underlineWrap, start: "top 85%", once: true } })
          .fromTo(quill, { opacity: 0, x: 0, rotation: -8 }, { opacity: 1, duration: 0.4 })
          .to(q(".bio__underline .underline .draw"), { strokeDashoffset: 0, duration: 1.3, ease: EASE.inOut }, 0.2)
          .to(quill, { x: () => underlineWrap.offsetWidth, duration: 1.3, ease: EASE.inOut }, 0.2)
          .to(quill, { rotation: 4, duration: 0.33, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0.2)
          .to(quill, { opacity: 0.55, rotation: 0, duration: 0.6 });

        // ── Pinned scene: weighing the case ────────────────────────
        const caseEl = q(".case")[0];
        const args = q(".case__arg");
        const beam = q(".case .scales__beam");
        const pans = q(".case .scales__pan");

        caseEl.classList.add("is-pinned"); // stacks arguments in one spot

        const weigh = gsap.timeline({
          defaults: { ease: EASE.out },
          scrollTrigger: {
            trigger: caseEl,
            start: "top top",
            end: `+=${mobile ? PIN_LENGTH.mobile : PIN_LENGTH.desktop}%`,
            pin: true,
            scrub: SCRUB,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        args.forEach((arg, i) => {
          const label = `point${i + 1}`;
          const words = arg.querySelectorAll(".w");
          const delays = lineDelays([...words], STAGGER.line);
          gsap.set(arg, { opacity: 1 });
          gsap.set(words, { opacity: 0, y: 18 });
          gsap.set(arg.querySelector(".case__num"), { opacity: 0 });

          weigh.addLabel(label);
          if (i > 0) weigh.to(args[i - 1], { opacity: 0, y: -28, duration: 0.45, ease: EASE.inOut }, label);
          weigh
            .to(arg.querySelector(".case__num"), { opacity: 1, duration: 0.4 }, `${label}+=0.2`)
            .to(words, { opacity: 1, y: 0, duration: 0.5, stagger: (j) => delays[j] }, `${label}+=0.25`)
            .to(beam, { ...beamTo(ANGLES[i]), duration: 1, ease: EASE.inOut }, label)
            .to(pans, { ...pansTo(-ANGLES[i]), duration: 1.1, ease: EASE.inOut }, label) // pans stay plumb
            .to({}, { duration: 0.5 }); // hold, so each argument gets read
        });

        // ── Pull-quote traits ──────────────────────────────────────
        q(".trait").forEach((trait) => {
          gsap
            .timeline({ scrollTrigger: { trigger: trait, start: "top 82%", once: true } })
            .fromTo(trait.querySelector(".trait__rule"), { scaleX: 0 }, { scaleX: 1, duration: DUR.slow, ease: EASE.expo })
            .fromTo(
              trait.querySelector(".trait__text"),
              { opacity: 0, scale: 0.92 },
              { opacity: 1, scale: 1, duration: DUR.slow, ease: EASE.out },
              0.15
            );
        });

        // ── Pillar parallax (after the pin, so spacing is measured) ─
        q(".bio__pillar").forEach((p, i) => {
          gsap.fromTo(
            p,
            { yPercent: PILLARS[i].speed * (mobile ? 0.5 : 1) },
            {
              yPercent: -PILLARS[i].speed * (mobile ? 0.5 : 1),
              ease: "none",
              scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: SCRUB },
            }
          );
        });

        return () => caseEl.classList.remove("is-pinned");
      });
    },
    { scope: root }
  );

  return (
    <section className="bio" ref={root} id="case" aria-labelledby="case-title">
      <div className="bio__pillars" aria-hidden="true">
        {PILLARS.map((p, i) => (
          <Pillar key={i} className="bio__pillar" style={{ left: p.left, "--s": p.scale }} />
        ))}
      </div>

      <header className="bio__head section-head">
        <p className="eyebrow">Part II</p>
        <h2 id="case-title" className="section-title">
          The Case for <em>{FRIEND}</em>
        </h2>
        <div className="bio__underline">
          <Underline />
          <Quill className="bio__quill" />
        </div>
      </header>

      <div className="case">
        <div className="case__scales" aria-hidden="true">
          <Scales />
        </div>
        <div className="case__args">
          {BIO.map((text, i) => (
            <article className="case__arg" key={i}>
              <span className="case__num">Point {NUMERALS[i]}</span>
              <p className="case__text">
                {text.split(" ").map((word, j) => (
                  <span key={j}>
                    <span className="w">{word}</span>{" "}
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="traits">
        {TRAITS.map((t) => (
          <div className="trait" key={t}>
            <span className="trait__rule" aria-hidden="true" />
            <p className="trait__text">{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
