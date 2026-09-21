"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsapConfig";
import styles from "./Hero.module.css";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(`.${styles.greeting}`, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
      })
        .from(
          `.${styles.name}`,
          {
            y: 80,
            opacity: 0,
            duration: 1.2,
          },
          "-=0.4"
        )
        .from(
          `.${styles.title}`,
          {
            y: 50,
            opacity: 0,
            duration: 1,
          },
          "-=0.6"
        )
        .from(
          `.${styles.description}`,
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          `.${styles.ctas} button`,
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.15,
          },
          "-=0.4"
        )
        .from(
          `.${styles.scrollIndicator}`,
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.2"
        )
        .from(
          `.${styles.shape}`,
          {
            scale: 0,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          "-=0.8"
        );

      // Parallax on scroll
      gsap.to(`.${styles.heroContent}`, {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(`.${styles.heroBg}`, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    },
    { scope: heroRef }
  );

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" ref={heroRef} className={styles.hero}>
      {/* Animated Background */}
      <div className={styles.heroBg}>
        <div className={`${styles.gradientOrb} ${styles.orb1}`} />
        <div className={`${styles.gradientOrb} ${styles.orb2}`} />
        <div className={`${styles.gradientOrb} ${styles.orb3}`} />
        <div className={styles.gridOverlay} />
      </div>

      {/* Floating Shapes */}
      <div className={styles.shapes}>
        <div className={`${styles.shape} ${styles.shapeSq1}`} />
        <div className={`${styles.shape} ${styles.shapeSq2}`} />
        <div className={`${styles.shape} ${styles.shapeCircle1}`} />
        <div className={`${styles.shape} ${styles.shapeCircle2}`} />
      </div>

      {/* Content */}
      <div className={styles.heroContent}>
        <span className={styles.greeting}>👋 Hola, soy</span>

        <div className={styles.nameWrapper}>
          <h1 className={styles.name}>Kevin Pizarro</h1>
        </div>

        <div className={styles.titleWrapper}>
          <p className={styles.title}>
            Desarrollador{" "}
            <span className={styles.titleHighlight}>Frontend</span> ·
            Ingeniero de Sistemas
          </p>
        </div>

        <p className={styles.description}>
          Especializado en <strong>React</strong>, <strong>TypeScript</strong> y{" "}
          <strong>Next.js</strong>. Creo experiencias web modernas, performantes
          y visualmente impactantes.
        </p>

        <div className={styles.ctas}>
          <button
            className={styles.ctaPrimary}
            onClick={() => scrollTo("#projects")}
          >
            Ver Proyectos ↓
          </button>
          <button
            className={styles.ctaSecondary}
            onClick={() => scrollTo("#contact")}
          >
            Contactar ✉
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollMouse}>
          <div className={styles.scrollDot} />
        </div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
