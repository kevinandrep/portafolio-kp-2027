"use client";

import { gsap, ScrollTrigger } from "./gsapConfig";

export function fadeInUp(
  element: string | Element | Element[],
  trigger: string | Element,
  options?: { delay?: number; duration?: number; y?: number; stagger?: number }
) {
  return gsap.from(element, {
    y: options?.y ?? 60,
    opacity: 0,
    duration: options?.duration ?? 1,
    delay: options?.delay ?? 0,
    stagger: options?.stagger ?? 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger,
      start: "top 85%",
      end: "top 20%",
      toggleActions: "play none none reverse",
    },
  });
}

export function staggerReveal(
  elements: string | Element | Element[],
  trigger: string | Element,
  options?: { stagger?: number; duration?: number; from?: string }
) {
  return gsap.from(elements, {
    y: 40,
    opacity: 0,
    duration: options?.duration ?? 0.8,
    stagger: options?.stagger ?? 0.1,
    ease: "power2.out",
    scrollTrigger: {
      trigger,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });
}

export function parallax(
  element: string | Element,
  trigger: string | Element,
  yPercent: number = -20
) {
  return gsap.to(element, {
    yPercent,
    ease: "none",
    scrollTrigger: {
      trigger,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
  });
}

export function scaleIn(
  element: string | Element | Element[],
  trigger: string | Element,
  options?: { delay?: number; duration?: number; stagger?: number }
) {
  return gsap.from(element, {
    scale: 0.8,
    opacity: 0,
    duration: options?.duration ?? 0.8,
    delay: options?.delay ?? 0,
    stagger: options?.stagger ?? 0.12,
    ease: "back.out(1.7)",
    scrollTrigger: {
      trigger,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });
}

export function drawLine(
  element: string | Element,
  trigger: string | Element
) {
  return gsap.from(element, {
    scaleY: 0,
    transformOrigin: "top center",
    ease: "none",
    scrollTrigger: {
      trigger,
      start: "top 60%",
      end: "bottom 40%",
      scrub: 1,
    },
  });
}

export function textReveal(
  element: string | Element,
  trigger: string | Element
) {
  return gsap.from(element, {
    y: "100%",
    opacity: 0,
    duration: 1.2,
    ease: "power4.out",
    scrollTrigger: {
      trigger,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });
}

export function slideInFromLeft(
  element: string | Element,
  trigger: string | Element,
  options?: { duration?: number; delay?: number }
) {
  return gsap.from(element, {
    x: -100,
    opacity: 0,
    duration: options?.duration ?? 1,
    delay: options?.delay ?? 0,
    ease: "power3.out",
    scrollTrigger: {
      trigger,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });
}

export function slideInFromRight(
  element: string | Element,
  trigger: string | Element,
  options?: { duration?: number; delay?: number }
) {
  return gsap.from(element, {
    x: 100,
    opacity: 0,
    duration: options?.duration ?? 1,
    delay: options?.delay ?? 0,
    ease: "power3.out",
    scrollTrigger: {
      trigger,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });
}

export { ScrollTrigger };
