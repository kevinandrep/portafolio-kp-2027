"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsapConfig";
import { SectionTitle } from "@/components/ui/SectionTitle";
import styles from "./Projects.module.css";
import projectsData from "@/data/projects.json";

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      // Entrance animation
      gsap.from(cardsRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.${styles.projectsGrid}`,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: sectionRef }
  );

  // 3D tilt effect en hover para desktop
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    if (window.innerWidth <= 768) return;
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  // Asignar un emoji según la categoría para el placeholder
  const getIconForCategory = (category: string) => {
    if (category.toLowerCase().includes("mobile") || category.toLowerCase().includes("ar")) return "📱";
    if (category.toLowerCase().includes("frontend")) return "💻";
    return "🚀";
  };

  return (
    <section id="projects" ref={sectionRef} className={`section ${styles.projects}`}>
      <div className="container">
        <SectionTitle
          label="Portafolio"
          title="Proyectos Destacados"
          subtitle="Una selección de mis trabajos más relevantes y desafiantes"
        />

        <div className={styles.projectsGrid}>
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => { cardsRef.current[index] = el; }}
              className={styles.projectCard}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => handleMouseLeave(index)}
              style={{
                boxShadow: `0 4px 30px ${project.color}15`,
              }}
            >
              <div 
                className={styles.imagePlaceholder}
                style={{ background: `linear-gradient(135deg, var(--bg-tertiary) 0%, ${project.color}30 100%)` }}
              >
                {getIconForCategory(project.category)}
                <div className={styles.imageOverlay} />
              </div>

              <div className={styles.projectContent}>
                <div className={styles.projectHeader}>
                  <span className={styles.projectCategory}>{project.category} · {project.year}</span>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectSubtitle}>{project.subtitle}</p>
                </div>

                <p className={styles.projectDescription}>{project.description}</p>

                <div className={styles.techList}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className={styles.techItem}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={styles.projectLinks}>
                  <a href="#" className={styles.link} onClick={(e) => e.preventDefault()}>
                    GitHub ↗
                  </a>
                  <a href="#" className={styles.link} onClick={(e) => e.preventDefault()}>
                    Demo ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
