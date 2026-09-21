"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsapConfig";
import { SectionTitle } from "@/components/ui/SectionTitle";
import styles from "./About.module.css";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Avatar entrance
      gsap.from(`.${styles.avatarFrame}`, {
        scale: 0.5,
        opacity: 0,
        rotation: -10,
        duration: 1.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      // Floating badges stagger
      gsap.from(`.${styles.floatingBadge}`, {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      });

      // Text reveal
      gsap.from(`.${styles.aboutText}`, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.${styles.aboutContent}`,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Stats counter animation
      gsap.from(`.${styles.stat}`, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.${styles.stats}`,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Parallax on decorative line
      gsap.to(`.${styles.decorLine}`, {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="about" ref={sectionRef} className={`section ${styles.about}`}>
      <div className="container">
        <SectionTitle
          label="Sobre mí"
          title="Conoce mi perfil"
          subtitle="Desarrollador Frontend apasionado por crear experiencias web excepcionales"
        />

        <div className={styles.aboutGrid}>
          <div className={styles.aboutVisual}>
            <div className={styles.avatarContainer}>
              <div className={styles.avatarGlow} />
              <div className={styles.avatarFrame}>
                <div className={styles.avatarInner}>👨‍💻</div>
              </div>
              <div className={`${styles.floatingBadge} ${styles.badge1}`}>
                ⚡ React Expert
              </div>
              <div className={`${styles.floatingBadge} ${styles.badge2}`}>
                🎯 TypeScript
              </div>
              <div className={`${styles.floatingBadge} ${styles.badge3}`}>
                🚀 Next.js
              </div>
            </div>
          </div>

          <div className={styles.aboutContent}>
            <p className={styles.aboutText}>
              Soy <span className={styles.aboutHighlight}>Kevin Andree Pizarro Brañez</span>,
              Ingeniero de Sistemas e Informática y Desarrollador Frontend
              especializado en <span className={styles.aboutHighlight}>React</span>,{" "}
              <span className={styles.aboutHighlight}>TypeScript</span> y{" "}
              <span className={styles.aboutHighlight}>Next.js</span>.
            </p>

            <p className={styles.aboutText}>
              He desarrollado sitios web institucionales para clientes reales del
              sector educativo con enfoque en rendimiento y diseño responsive.
              Mis proyectos se caracterizan por una arquitectura limpia basada en
              componentes reutilizables y entregas a tiempo con cero incidencias
              críticas.
            </p>

            <p className={styles.aboutText}>
              Actualmente cursando el <span className={styles.aboutHighlight}>Master FrontEnd en Lemoncode</span> (España),
              fortaleciendo mi expertise en arquitectura frontend avanzada.
              Con experiencia previa en C# y Unity3D, incluyendo un proyecto
              ganador de INNOVATE PERÚ.
            </p>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <div className={styles.statNumber}>4+</div>
                <div className={styles.statLabel}>Proyectos</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>8+</div>
                <div className={styles.statLabel}>Años exp.</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>5+</div>
                <div className={styles.statLabel}>Certificaciones</div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.decorLine} />
      </div>
    </section>
  );
}
