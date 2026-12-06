"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsapConfig";
import { setupHeroMotion } from "./motion/hero.motion";
import { setupApproachMotion } from "./motion/approach.motion";
import { setupProjectDeck } from "./motion/projects.motion";
import { setupReadingMotion } from "./motion/reading.motion";
export function HomeMotion({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const root = scope.current;
    if (!root) return;
    let active = true;
    const media = gsap.matchMedia(root);
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      setupHeroMotion(root);
      setupReadingMotion(root);
    });
    media.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      setupReadingMotion(root);
      gsap.to(root.querySelector("[data-hero-orbit]"), { rotation: 30, ease: "none", scrollTrigger: { trigger: root.querySelector("#hero"), start: "top top", end: "bottom top", scrub: .6 } });
    });
    media.add("(min-width: 1024px) and (min-height: 760px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanupProjects = setupProjectDeck(root);
      return () => cleanupProjects();
    });
    media.add({
      desktop: "(min-width: 1024px) and (min-height: 760px) and (pointer: fine)",
      motion: "(prefers-reduced-motion: no-preference)",
    }, context => {
      if (!context.conditions?.motion) return;
      return setupApproachMotion(root, { pin: Boolean(context.conditions.desktop) });
    });
    document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh(); });
    return () => { active = false; media.revert(); };
  }, { scope });
  return <div ref={scope}>{children}</div>;
}
