import { gsap } from "@/lib/gsapConfig";
export function setupHeroMotion(root: HTMLElement) {
  const heading = root.querySelector("[data-hero-heading]");
  const device = root.querySelector("[data-hero-device]");
  const orbit = root.querySelector("[data-hero-orbit]");
  const chips = root.querySelectorAll("[data-hero-chip]");
  gsap.from(heading?.children ?? [], { y: 28, opacity: 0, duration: .8, stagger: .08, ease: "power3.out", clearProps: "all" });
  gsap.from(device, { y: 60, opacity: 0, duration: 1.2, delay: .12, ease: "power3.out", clearProps: "opacity" });
  gsap.from(chips, { opacity: 0, stagger: .12, duration: .7, delay: .5, clearProps: "opacity" });
  const scroll = gsap.timeline({ scrollTrigger: { id: "hero-depth", trigger: root.querySelector("#hero"), start: "top top", end: "bottom top", scrub: 1, invalidateOnRefresh: true } });
  scroll.to(heading, { yPercent: -28, opacity: .15, ease: "none", duration: 1 }, 0)
    .to(device, { yPercent: -65, rotationY: 12, rotationX: -6, rotationZ: 8, ease: "none", duration: 1 }, 0)
    .to(orbit, { yPercent: -35, rotation: 65, scale: .82, ease: "none", duration: 1 }, 0)
    .to(chips, { y: -110, stagger: .04, ease: "none", duration: 1 }, 0);
}
