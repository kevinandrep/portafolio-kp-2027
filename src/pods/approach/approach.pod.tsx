import type { CSSProperties } from "react";
import { TechnologyRow } from "@/components/visuals/technology-row";
import { ProcessVisual } from "./components/process-visual";
import { approachPhases } from "./approach.data";
import styles from "./approach.module.css";

export function ApproachPod() {
  return (
    <section id="approach" className={styles.section} aria-labelledby="approach-title">
      <div className={styles.stage} data-approach-stage>
        <h2 id="approach-title" className="sr-only">Diseñar, construir, conectar y desplegar</h2>
        <div className={styles.canvas} data-process-canvas>
          <ProcessVisual />
          <ol className={styles.phases}>
            {approachPhases.map((phase, index) => (
              <li className={styles.phase} data-process-phase key={phase.label} style={{ "--phase-index": index } as CSSProperties}>
                <h3 className={styles.word} data-story-word>{phase.label}</h3>
                <TechnologyRow technologies={phase.technologies} label={`Herramientas para ${phase.label.toLowerCase()}`} />
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.controls}>
          <p data-story-caption>De la primera idea a una experiencia que puedes usar.</p>
          <label className={styles.pause} data-story-control>
            <input type="checkbox" aria-label="Pausar los bucles de animación de los logos" />
            Pausar logos
          </label>
        </div>
      </div>
    </section>
  );
}
