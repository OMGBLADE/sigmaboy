"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP, refreshSoon } from "@/lib/gsap";
import { DUR, EASE, STAGGER, SCRUB, MQ } from "@/lib/motion";
import { EXHIBITS } from "@/lib/content";

const letter = (i) => String.fromCharCode(65 + i);

function ExhibitImage({ src, alt, onLoad }) {
  const [unoptimized, setUnoptimized] = useState(false);
  return (
    <Image
      key={unoptimized ? "raw" : "opt"}
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 767px) 92vw, (max-width: 1099px) 46vw, 31vw"
      className="exhibit__img"
      unoptimized={unoptimized}
      onLoad={onLoad}
      onError={() => {
        if (!unoptimized) setUnoptimized(true);
      }}
    />
  );
}

export default function Gallery() {
  const root = useRef(null);
  const [active, setActive] = useState(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add({ motion: MQ.motion, reduce: MQ.reduce, mobile: MQ.mobile }, ({ conditions }) => {
        const { reduce, mobile } = conditions;
        const exhibits = q(".exhibit");

        // Progress line fills as you move through the evidence.
        gsap.fromTo(
          q(".gallery__progress-fill"),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: q(".gallery__grid")[0], start: "top 70%", end: "bottom 70%", scrub: SCRUB },
          }
        );

        if (reduce) {
          gsap.set(exhibits, { opacity: 0 });
          ScrollTrigger.batch(exhibits, {
            start: "top 90%",
            once: true,
            onEnter: (batch) => gsap.to(batch, { opacity: 1, duration: 0.6, stagger: 0.1 }),
          });
          return;
        }

        const frames = q(".exhibit__frame");

        // Curtain reveal: clip-path wipes bottom → top, image settles 1.15 → 1.
        gsap.set(frames, { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(q(".exhibit__media"), { scale: 1.15 });
        ScrollTrigger.batch(frames, {
          start: "top 88%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: DUR.slow,
              ease: EASE.expo,
              stagger: STAGGER.item,
            });
            gsap.to(
              batch.map((f) => f.querySelector(".exhibit__media")),
              { scale: 1, duration: DUR.slow + 0.4, ease: EASE.out, stagger: STAGGER.item }
            );
          },
        });

        // Gentle parallax of each image inside its frame.
        const travel = mobile ? 2.5 : 4;
        q(".exhibit__parallax").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -travel },
            {
              yPercent: travel,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: SCRUB },
            }
          );
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="gallery" ref={root} id="exhibits" aria-labelledby="exhibits-title">
      <header className="section-head">
        <p className="eyebrow">Part III</p>
        <h2 id="exhibits-title" className="section-title">Exhibits</h2>
        <p className="section-sub">Evidence submitted for the court&apos;s consideration. Objections will be overruled.</p>
      </header>

      <div className="gallery__body">
        <div className="gallery__progress" aria-hidden="true">
          <span className="gallery__progress-fill" />
        </div>

        <div className="gallery__grid">
          {EXHIBITS.map((ex, i) => {
            const label = `Exhibit ${letter(i)}`;
            return (
              <figure
                key={ex.src}
                className={`exhibit${active === i ? " is-active" : ""}`}
                tabIndex={0}
                onClick={() => setActive((cur) => (cur === i ? null : i))}
                onBlur={() => setActive((cur) => (cur === i ? null : cur))}
              >
                <div className="exhibit__frame" style={{ aspectRatio: `${ex.width} / ${ex.height}` }}>
                  <div className="exhibit__parallax">
                    <div className="exhibit__media">
                      <ExhibitImage
                        src={ex.src}
                        alt={`${label}: ${ex.caption}`}
                        onLoad={() => refreshSoon()}
                      />
                    </div>
                  </div>
                  <span className="exhibit__tag" aria-hidden="true">
                    {label}
                  </span>
                </div>
                <figcaption className="exhibit__caption">
                  <span className="exhibit__label">{label}</span>
                  <span className="exhibit__note">{ex.caption}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
