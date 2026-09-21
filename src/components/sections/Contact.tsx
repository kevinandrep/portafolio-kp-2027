"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsapConfig";
import { SectionTitle } from "@/components/ui/SectionTitle";
import styles from "./Contact.module.css";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(`.${styles.contactVisual} > h3`, {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.5)",
      })
      .from(`.${styles.infoText}`, {
        x: -30,
        opacity: 0,
        duration: 0.8,
      }, "-=0.5")
      .from(`.${styles.contactLink}`, {
        x: -30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
      }, "-=0.4");
    },
    { scope: sectionRef }
  );

  return (
    <section id="contact" ref={sectionRef} className={`section ${styles.contact}`}>
      <div className="container">
        <SectionTitle
          label="Contacto"
          title="Trabajemos Juntos"
        />

        <div className={styles.contactGrid}>
          <div className={styles.contactInfo}>
            <p className={styles.infoText}>
              ¿Tienes un proyecto en mente o buscas a un desarrollador Frontend comprometido? 
              Estoy disponible para nuevas oportunidades y colaboraciones. ¡Hablemos!
            </p>

            <div className={styles.contactLinks}>
              <a href="mailto:kevinandrep15@gmail.com" className={styles.contactLink}>
                <div className={styles.iconWrapper}>✉️</div>
                <div className={styles.linkDetails}>
                  <span className={styles.linkLabel}>Email</span>
                  <span className={styles.linkValue}>kevinandrep15@gmail.com</span>
                </div>
              </a>

              <a href="tel:+51915226464" className={styles.contactLink}>
                <div className={styles.iconWrapper}>📱</div>
                <div className={styles.linkDetails}>
                  <span className={styles.linkLabel}>Teléfono</span>
                  <span className={styles.linkValue}>+51 915 226 464</span>
                </div>
              </a>
            </div>
          </div>

          <div className={styles.contactVisual}>
            <div className={styles.decorCircle} />
            <h3 className={styles.ctaText}>Let's<br/>Talk.</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
