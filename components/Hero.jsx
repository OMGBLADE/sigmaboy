"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, hideStrokes } from "@/lib/gsap";
import { DUR, EASE, STAGGER, SCRUB, MQ } from "@/lib/motion";
import { FRIEND, HERO_PHOTO } from "@/lib/content";
import Scales, { pansTo } from "./svg/Scales";

const GREETING = ["Happy", "Birthday"];
const SCALES_REST_OPACITY = 0.14;

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add({ motion: MQ.motion, reduce: MQ.reduce, mobile: MQ.mobile }, ({ conditions }) => {
        const { reduce, mobile } = conditions;
        const scalesWrap = q(".hero__scales");
        const words = q(".hero__word");
        const name = q(".hero__name");
        const eyebrow = q(".hero__eyebrow");
        const frame = q(".hero__frame");
        const cue = q(".hero__cue");

        // Reduced motion: simple fades, scales static and fully drawn.
        if (reduce) {
          gsap.set(q(".hero__line"), { opacity: 0 });
          gsap.fromTo(scalesWrap, { opacity: 0 }, { opacity: SCALES_REST_OPACITY, duration: 0.8 });
          gsap.fromTo([eyebrow, words, name, frame, cue], { opacity: 0 }, { opacity: 1, duration: 0.8, stagger: 0.12 });
          return;
        }

        const line = q(".hero__line");
        const drop = q(".scales__drop");
        const pans = q(".scales__pan");
        const beamStrokes = q(".scales__beam > .draw");
        const standStrokes = q(".scales__stand .draw");
        const panStrokes = q(".scales__pan .draw");
        const float = q(".hero__scales-float");
        const cueLine = q(".hero__cue-line");

        hideStrokes(q(".hero__scales .draw"));

        // Ambient loops, started when the intro finishes.
        const idle = gsap.to(float, {
          y: -10,
          duration: DUR.ambient,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          paused: true,
        });
        const cuePulse = gsap
          .timeline({ repeat: -1, repeatDelay: 0.3, paused: true })
          .fromTo(cueLine, { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 0.9, ease: EASE.inOut })
          .set(cueLine, { transformOrigin: "50% 100%" })
          .to(cueLine, { scaleY: 0, duration: 0.9, ease: EASE.inOut });

        // ── The Opening Statement: master intro timeline ───────────
        const intro = gsap.timeline({
          defaults: { ease: EASE.out },
          onComplete: () => {
            idle.play();
            cuePulse.play();
          },
        });

        intro
          .addLabel("line")
          .fromTo(line, { opacity: 1, scaleX: 0 }, { scaleX: mobile ? 1.6 : 3, duration: 0.7, ease: EASE.expo }, "line")
          .set(scalesWrap, { opacity: 1 }, "line")

          .addLabel("scales", "line+=0.65")
          .to(line, { scaleX: 1, duration: 0.45, ease: EASE.inOut }, "scales")
          .to(beamStrokes, { strokeDashoffset: 0, duration: 0.4, ease: EASE.draw }, "scales+=0.3")
          .to(line, { opacity: 0, duration: 0.2 }, "scales+=0.55")
          .to(standStrokes, { strokeDashoffset: 0, duration: 0.6, stagger: 0.06, ease: EASE.draw }, "scales+=0.35")
          .set(pans, pansTo((i) => (i ? -16 : 16)), "scales+=0.5")
          .fromTo(drop, { y: -46 }, { y: 0, duration: 0.45, ease: "power2.in" }, "scales+=0.5")
          .to(panStrokes, { strokeDashoffset: 0, duration: 0.5, ease: EASE.draw }, "scales+=0.5")
          .to(pans, { ...pansTo(0), duration: 1.3, ease: EASE.pendulum }, "scales+=0.95")

          .addLabel("greeting", "scales+=1.35")
          .to(scalesWrap, { opacity: SCALES_REST_OPACITY, scale: 0.92, duration: 1.1, ease: EASE.inOut }, "greeting")
          .fromTo(
            words,
            { opacity: 0, y: 28, filter: "blur(10px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, stagger: STAGGER.word, clearProps: "filter" },
            "greeting+=0.1"
          )

          .fromTo(eyebrow, { opacity: 0 }, { opacity: 1, duration: 0.8 }, "greeting")
          .addLabel("name", "greeting+=0.55")
          .fromTo(name, { opacity: 0, letterSpacing: "0.22em" }, { opacity: 1, letterSpacing: "-0.01em", duration: 1.2, ease: EASE.expo }, "name")

          .addLabel("portrait", "name+=0.35")
          .fromTo(frame, { opacity: 0 }, { opacity: 1, duration: 1.1 }, "portrait")
          .fromTo(q(".hero__photo"), { scale: 1.08 }, { scale: 1, duration: DUR.slow + 0.4, ease: EASE.out }, "portrait")
          .fromTo(cue, { opacity: 0 }, { opacity: 1, duration: 0.6 }, "portrait+=0.6");

        // ── Scrubbed parallax after the intro ──────────────────────
        const scroll = {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: SCRUB,
        };
        gsap.to(q(".hero__portrait"), { y: mobile ? 40 : 110, scale: 0.94, ease: "none", scrollTrigger: scroll });
        gsap.to(q(".hero__copy"), { y: mobile ? -20 : -60, ease: "none", scrollTrigger: { ...scroll } });
      });
    },
    { scope: root }
  );

  return (
    <section className="hero" ref={root} aria-label="Opening statement">
      <div className="hero__stage" aria-hidden="true">
        <span className="hero__line" data-intro />
        <div className="hero__scales" data-intro>
          <div className="hero__scales-float">
            <Scales />
          </div>
        </div>
      </div>

      <div className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow" data-intro>
            The Opening Statement
          </p>
          <h1 className="hero__title">
            <span className="hero__greeting">
              {GREETING.map((w) => (
                <span key={w} className="hero__word" data-intro>
                  {w}
                </span>
              ))}
            </span>
            <span className="hero__name" data-intro>
              {FRIEND}
            </span>
          </h1>
        </div>

        <div className="hero__portrait">
          <figure className="hero__frame" data-intro>
            <div className="hero__photo">
              <Image
                src={HERO_PHOTO.src}
                alt={HERO_PHOTO.alt}
                width={HERO_PHOTO.width}
                height={HERO_PHOTO.height}
                priority
                sizes="(max-width: 767px) 78vw, 30vw"
              />
            </div>
          </figure>
        </div>
      </div>

      <div className="hero__cue" data-intro aria-hidden="true">
        <span className="hero__cue-label">Scroll</span>
        <span className="hero__cue-track">
          <span className="hero__cue-line" />
        </span>
      </div>
    </section>
  );
}
