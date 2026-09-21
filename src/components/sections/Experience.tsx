"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsapConfig";
import { SectionTitle } from "@/components/ui/SectionTitle";
import styles from "./Experience.module.css";
import experienceData from "@/data/experience.json";

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Dibujar la línea de progreso del timeline
      gsap.from(`.${styles.timelineProgress}`, {
        scaleY: 0,
        ease: "none",
        scrollTrigger: {
          trigger: `.${styles.timeline}`,
          start: "top 70%",
          end: "bottom 50%",
          scrub: 1,
        },
      });

      // Animar cada item del timeline
      const items = gsap.utils.toArray(`.${styles.timelineItem}`);
      
      items.forEach((item: any, i) => {
        const isEven = i % 2 === 0;
        const xOffset = window.innerWidth > 768 ? (isEven ? -50 : 50) : 50;

        gsap.from(item.querySelector(`.${styles.timelineContent}`), {
          x: xOffset,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from(item.querySelector(`.${styles.timelineNode}`), {
          scale: 0,
          opacity: 0,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="experience" ref={sectionRef} className={`section ${styles.experience}`}>
      <div className="container">
        <SectionTitle
          label="Experiencia"
          title="Trayectoria Profesional"
          subtitle="Mi historial laboral y logros principales en el desarrollo de software"
        />

        <div className={styles.timeline}>
          <div className={styles.timelineProgress} />
          
          {experienceData.map((exp) => (
            <div key={exp.id} className={styles.timelineItem}>
              <div className={styles.timelineNode} />
              <div className={styles.timelineContent}>
                <span className={styles.period}>{exp.period}</span>
                <h3 className={styles.role}>{exp.title}</h3>
                <h4 className={styles.company}>{exp.company}</h4>
                
                <p className={styles.description}>{exp.description}</p>
                
                <ul className={styles.achievements}>
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} className={styles.achievement}>
                      {achievement}
                    </li>
                  ))}
                </ul>

                <div className={styles.technologies}>
                  {exp.technologies.map((tech) => (
                    <span key={tech} className={styles.tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
