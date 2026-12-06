import { gsap } from "@/lib/gsapConfig";

type ApproachMotionOptions = { pin: boolean };

export function setupApproachMotion(root: HTMLElement, { pin }: ApproachMotionOptions) {
  const stage = root.querySelector<HTMLElement>("[data-approach-stage]");
  if (!stage) return () => {};

  const canvas = stage.querySelector("[data-process-canvas]");
  const phases = stage.querySelectorAll<HTMLElement>("[data-process-phase]");
  const words = stage.querySelectorAll("[data-story-word]");
  const logos = stage.querySelectorAll("[data-phase-logo]");
  const caption = stage.querySelector("[data-story-caption]");
  const control = stage.querySelector("[data-story-control]");
  const visual = stage.querySelector("[data-process-visual]");
  const imageReveal = stage.querySelector("[data-process-image-reveal]");
  const imageRevealHeights = [300, 560, 760, 1140];

  stage.dataset.enhanced = "true";
  if (pin) stage.dataset.pinned = "true";
  gsap.set(phases, { autoAlpha: 0 });
  gsap.set(visual, { autoAlpha: 0 });
  gsap.set(imageReveal, { attr: { height: 0 } });

  const timeline = gsap.timeline({
    scrollTrigger: {
      id: "approach-staircase",
      trigger: stage,
      start: pin ? "top top" : "top 65%",
      end: pin ? "+=230%" : "bottom 65%",
      pin,
      scrub: .3,
      anticipatePin: pin ? 1 : 0,
      invalidateOnRefresh: true,
    },
  });

  timeline.to(visual, {
    autoAlpha: () => window.matchMedia("(max-width: 767px)").matches ? .55 : 1,
    duration: .3,
    ease: "none",
  }, .12);

  phases.forEach((phase, index) => {
    const start = index * .85;
    const phaseLogos = phase.querySelectorAll("[data-phase-logo]");


    timeline
      .set(phase, { autoAlpha: 1 }, start)
      .fromTo(phase.querySelector("[data-story-word]"), {
        x: -90,
        autoAlpha: 0,
      }, {
        x: 0,
        autoAlpha: 1,
        duration: .34,
        ease: "power2.out",
      }, start)
      .set(phase, { "--logo-play-state": "running" }, start + .24)
      .fromTo(phaseLogos, { y: 18, scale: .2, autoAlpha: 0 }, {
        y: 0,
        scale: 1,
        autoAlpha: 1,
        stagger: .07,
        duration: .35,
        ease: "back.out(1.3)",
      }, start + .24)
      .to(imageReveal, { attr: { height: imageRevealHeights[index] }, duration: .55, ease: "none" }, start + .16);
  });

  timeline
    .addLabel("process-exit", "+=.4")
    .to(words, { x: -180, autoAlpha: 0, filter: "blur(12px)", duration: .2, stagger: .07, ease: "power2.in" }, "process-exit")
    .to(logos, { autoAlpha: 0, scale: .6, duration: .2, stagger: .018 }, "process-exit")
    .to(canvas, { x: -70, autoAlpha: 0, filter: "blur(16px)", scale: .96, duration: .4, ease: "power2.in" }, "process-exit")
    .to(caption, { x: -70, autoAlpha: 0, filter: "blur(8px)", duration: .18 }, "process-exit")
    .to(control, { autoAlpha: 0, duration: .12 }, "process-exit")
    .set(phases, { "--logo-play-state": "paused" }, "process-exit+=.2")
    .set(canvas, { autoAlpha: 0 });

  return () => {
    stage.removeAttribute("data-enhanced");
    stage.removeAttribute("data-pinned");
  };
}
