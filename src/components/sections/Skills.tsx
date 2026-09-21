"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsapConfig";
import { SectionTitle } from "@/components/ui/SectionTitle";
import styles from "./Skills.module.css";
import skillsData from "@/data/skills.json";

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(`.${styles.categoryCard}`);

      cards.forEach((card: any, i) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });

        // Animar badges dentro de cada tarjeta
        const badges = card.querySelectorAll(`.${styles.skillBadge}`);
        gsap.from(badges, {
          scale: 0.8,
          opacity: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="skills" ref={sectionRef} className={`section ${styles.skills}`}>
      <div className="container">
        <SectionTitle
          label="Habilidades"
          title="Stack Tecnológico"
          subtitle="Herramientas y tecnologías que domino para construir soluciones digitales de alta calidad"
        />

        <div className={styles.categoryGrid}>
          {skillsData.categories.map((category) => (
            <div key={category.id} className={styles.categoryCard}>
              <div className={styles.categoryHeader}>
                <span className={styles.categoryIcon}>{category.icon}</span>
                <h3 className={styles.categoryTitle}>{category.name}</h3>
              </div>
              <div className={styles.skillsList}>
                {category.skills.map((skill) => (
                  <div key={skill.name} className={styles.skillBadge}>
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
