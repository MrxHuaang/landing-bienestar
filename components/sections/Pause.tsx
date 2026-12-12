"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Bloom from "@/components/ui/Bloom";

export default function Pause() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const stage = root.current!;
      const panel = stage.querySelector(".pause-panel");
      gsap.fromTo(panel, { clipPath: "inset(13% 12% round 4rem)" }, {
        clipPath: "inset(0% 0% round 0rem)",
        ease: "power2.out",
        scrollTrigger: {
          trigger: stage, start: "top 90%", end: "top top", scrub: 0.35,
        },
      });

      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage, start: "top bottom", end: "bottom top", scrub: 0.45,
        },
      })
        .fromTo(".pause-bloom", { rotation: -55, scale: 0.52 },
          { rotation: 100, scale: 1.65, duration: 1 }, 0)
        .from(".pause-line", { yPercent: 110, stagger: 0.055, duration: 0.17 }, 0.12)
        .from(".pause-accent", { color: "#a2beaf", duration: 0.16 }, 0.34)
        .to(".pause-copy", { yPercent: -32, scale: 1.08, duration: 0.32 }, 0.68);
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="relative motion-safe:h-[160svh]">
      <div className="pause-panel sticky top-0 grid h-svh place-items-center overflow-hidden bg-accent-deep text-paper">
        <Bloom className="pause-bloom absolute w-[max(92vw,110svh)] max-w-none text-[#b7e3bc] opacity-20" />
        <p className="pause-copy relative text-center font-display text-[min(12vw,17svh)] leading-[0.98] font-semibold tracking-[-0.055em]">
          {["Un espacio", "para hablar", "a tu ritmo."].map((line, i) => (
            <span key={line} className="block overflow-clip pb-[0.16em] -mb-[0.16em]">
              <span className={`pause-line block ${i === 2 ? "pause-accent text-[#d4f4bd]" : ""}`}>
                {line}
              </span>{" "}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
