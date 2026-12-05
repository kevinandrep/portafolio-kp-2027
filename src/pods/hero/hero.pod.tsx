import { profile } from "@/data/profile";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import styles from "./hero.module.css";
export function HeroPod() {
  return <section id="hero" className={styles.hero} aria-labelledby="hero-title"><div className={`container ${styles.grid}`}>
    <div className={styles.copy}>
      <p className={styles.intro} data-hero-enter><span className={styles.dot} />{profile.role}</p>
      <h1 id="hero-title" data-hero-enter>Kevin Pizarro.<br />Interfaces para<br />el mundo real.</h1>
      <p className={styles.description} data-hero-enter>Conecto diseño, código y necesidades reales. Desarrollo aplicaciones con React y TypeScript, con experiencia en el sector educativo y una mirada hacia el Fullstack.</p>
      <div className={styles.ctas} data-hero-enter><LinkButton href="#projects" icon="arrow">Explorar proyectos</LinkButton><LinkButton href="/cv" variant="secondary" icon="document">Ver mi CV</LinkButton></div>
      <p className={styles.location}><Icon name="location" />{profile.location}<span>Abierto a oportunidades frontend</span></p>
    </div>
    <div className={styles.visual} data-hero-visual aria-hidden="true">
      <div className={styles.canvas}><span className={styles.canvasLabel}>De una necesidad a una interfaz.</span><div className={styles.sheet}><div className={styles.sheetHeader}><span className={styles.sheetMark}>E</span><span>Evaluación docente<small>Una herramienta para decidir mejor</small></span><span className={styles.status}>Conectado</span></div><div className={styles.sheetBody}><div className={styles.side}><span className={styles.sideActive}>Vista general</span><span>Instrumentos</span><span>Evaluaciones</span><span>Resultados</span></div><div className={styles.workspace}><span className={styles.workspaceTitle}>Todo en una sola vista</span><div className={styles.lines}><i /><i /><i /></div><div className={styles.chart}>{[34,56,43,78,62,92,83].map((height,i)=><i key={i} style={{height: `${height}%`}} />)}</div><span className={styles.caption}>Del registro al análisis</span></div></div></div><div className={styles.note}><Icon name="check" /><span>Menos papel.<br /><strong>Más claridad.</strong></span></div><span className={styles.corner}>React / TypeScript / Next.js</span></div>
      <p className={styles.visualCaption}>Representación conceptual de mi enfoque de trabajo.</p>
    </div>
  </div><div className={`container ${styles.bottom}`}><span>Más de 2 años creando soluciones web independientes</span><a href="#projects">Conoce mi trabajo <span aria-hidden="true">↓</span></a></div></section>;
}
