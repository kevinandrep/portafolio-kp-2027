import { gsap } from "@/lib/gsapConfig";
export function setupReadingMotion(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-reading]").forEach(paragraph => {
    gsap.fromTo(paragraph.querySelectorAll("[data-reading-word]"), { opacity: .2 }, { opacity: 1, stagger: .1, ease: "none", scrollTrigger: { trigger: paragraph, start: "top 85%", end: "bottom 50%", scrub: .5 } });
  });
  const bars = root.querySelectorAll("[data-chart-bar]");
  if (bars.length) gsap.fromTo(bars, { scaleY: .3 }, { scaleY: 1, stagger: .03, ease: "none", scrollTrigger: { id: "project-chart", trigger: root.querySelector("[data-project-screen]"), start: "top 85%", end: "center 50%", scrub: .5 } });
  gsap.fromTo(root.querySelector("[data-footer-wordmark]"), { yPercent: 22 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: root.querySelector("footer"), start: "top bottom", end: "bottom bottom", scrub: .8 } });
  gsap.to(root.querySelector("[data-contact-orbit]"), { rotation: 40, yPercent: -12, ease: "none", scrollTrigger: { trigger: root.querySelector("#contact"), start: "top bottom", end: "bottom top", scrub: 1 } });
}
