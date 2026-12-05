"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsapConfig";
export function HomeMotion({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (!scope.current) return;
    const media = gsap.matchMedia(scope.current);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero-enter]", { y: 20, opacity: 0, duration: .65, stagger: .09, ease: "power2.out", clearProps: "all" });
      gsap.fromTo("[data-chart-bar]", { scaleY: .3 }, { scaleY: 1, stagger: .03, ease: "none", scrollTrigger: { id: "project-chart", trigger: "[data-project-screen]", start: "top 85%", end: "center 50%", scrub: .5 } });
    });
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to("[data-hero-visual]", { yPercent: 10, rotation: 2, ease: "none", scrollTrigger: { id: "hero-depth", trigger: "#hero", start: "top top", end: "bottom top", scrub: .6 } });
    });
    return () => media.revert();
  }, { scope });
  return <div ref={scope}>{children}</div>;
}
