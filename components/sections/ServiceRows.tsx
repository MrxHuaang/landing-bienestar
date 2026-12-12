"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ServiceRows({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      root.current!.querySelectorAll("article").forEach((row, index) => {
        gsap.from(row, {
          xPercent: index % 2 ? -12 : 12,
          opacity: 0.35,
          ease: "power2.out",
          scrollTrigger: {
            trigger: row.parentElement,
            start: "top 98%",
            end: "top 62%",
            scrub: 0.3,
          },
        });
      });
    });
    return () => media.revert();
  }, []);

  return <div ref={root}>{children}</div>;
}
