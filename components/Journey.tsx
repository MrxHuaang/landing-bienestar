"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Journey({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(main);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const root = main.current!;
      const find = (selector: string) => root.querySelector(selector)!;
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".valley img", { scale: 1.09, duration: 2.1 })
        .from(".opening .eyebrow", { opacity: 0, y: 12, duration: 0.7 }, 0)
        .from("h1 > span > *", { yPercent: 115, rotate: 3, duration: 1.1, stagger: 0.12 }, 0.08)
        .from(".horizon > *", { opacity: 0, y: 20, stagger: 0.08, duration: 0.8 }, 0.5);

      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top top", end: "top -100%", scrub: 0.35 },
      })
        .to(".valley", { scale: 1.32, yPercent: 12, duration: 1 }, 0)
        .to(".opening", { yPercent: -46, autoAlpha: 0, duration: 0.59 }, 0)
        .to(".horizon", { autoAlpha: 0, duration: 0.13 }, 0)
        .from(".paper", { borderTopLeftRadius: "8vw", borderTopRightRadius: "8vw", duration: 0.92 }, 0);

      gsap.timeline({
        scrollTrigger: { trigger: find(".intro"), start: "top 85%", end: "center 57%", scrub: 0.3 },
      })
        .from(".intro .symbol", { scale: 0.2, rotation: -32, duration: 0.45 })
        .from(".intro p > *", { opacity: 0.18, stagger: 0.09, ease: "none", duration: 0.32 }, 0.12);

      for (const section of root.querySelectorAll(".wrap")) {
        gsap.from(section.querySelectorAll("h2, .option, details"), {
          y: 55, opacity: 0, stagger: 0.095, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 88%", once: true },
        });
      }
      for (const frame of root.querySelectorAll(".scenes, .portrait")) {
        gsap.fromTo(frame, {
          clipPath: "inset(12% 16% round 45%)",
        }, {
          clipPath: "inset(0% 0% round 3%)", ease: "power2.out",
          scrollTrigger: { trigger: frame, start: "top 94%", end: "top 25%", scrub: 0.45 },
        });
      }
      gsap.fromTo(".portrait img", { yPercent: -6 }, {
        yPercent: 6, ease: "none",
        scrollTrigger: { trigger: find(".portrait"), start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.from(".closing", {
        scale: 0.83, y: 70, ease: "none",
        scrollTrigger: { trigger: find(".contact"), start: "top bottom", end: "center 52%", scrub: 0.4 },
      });

      // Las preguntas y la formación pueden cambiar la altura del recorrido.
      const observer = new ResizeObserver(() => ScrollTrigger.refresh());
      observer.observe(root);
      return () => observer.disconnect();
    });
    return () => media.revert();
  }, []);
  return <main id="home" ref={main}>{children}</main>;
}
