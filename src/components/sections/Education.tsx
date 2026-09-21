"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsapConfig";
import { SectionTitle } from "@/components/ui/SectionTitle";
import styles from "./Education.module.css";
import educationData from "@/data/education.json";

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  
  useGSAP(
    () => {
      // Columnas
      const columns = gsap.utils.toArray(`.${styles.column}`);
      
      columns.forEach((column: any, i) => {
        // Título de columna
        gsap.from(column.querySelector(`.${styles.columnTitle}`), {
          x: i === 0 ? -30 : 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: column,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });

        // Tarjetas
        const cards = column.querySelectorAll(`.${styles.card}`);
        gsap.from(cards, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: column,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const getIcon = (type: string) => {
    switch (type) {
      case "master": return "🎓";
      case "degree": return "🏛️";
      case "technical": return "💻";
      default: return "📜";
    }
  };

  return (
    <section id="education" ref={sectionRef} className={`section ${styles.education}`}>
      <div className="container">
        <SectionTitle
          label="Educación"
          title="Formación Académica"
          subtitle="Mi base de conocimientos técnicos y estudios profesionales"
        />

        <div className={styles.grid}>
          {/* Columna Educación */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Estudios Superiores</h3>
            
            {educationData.education.map((item) => (
              <div key={item.id} className={styles.card}>
                <div className={styles.iconWrapper}>
                  {getIcon(item.type)}
                </div>
                <div className={styles.cardContent}>
                  <h4 className={styles.title}>{item.title}</h4>
                  <div className={styles.institution}>{item.institution}</div>
                  <div className={styles.meta}>
                    <span className={styles.tag}>{item.period}</span>
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Columna Certificaciones */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Certificaciones</h3>
            
            {educationData.certifications.map((item) => (
              <div key={item.id} className={styles.card}>
                <div className={styles.iconWrapper}>
                  🏅
                </div>
                <div className={styles.cardContent}>
                  <h4 className={styles.title}>{item.title}</h4>
                  <div className={styles.institution}>{item.institution}</div>
                  <div className={styles.meta}>
                    <span className={styles.tag}>{item.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
