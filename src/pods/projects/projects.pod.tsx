import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectCard } from "./components/project-card";
import { projects } from "./projects.data";
import styles from "./projects.module.css";
export function ProjectsPod() {
  return <section id="projects" className={`section ${styles.section}`} aria-labelledby="projects-title"><div className="container"><div className={styles.heading}><SectionTitle id="projects-title" title="Ideas que ya son proyectos." subtitle="Aplicaciones y sitios para instituciones educativas. Cada proyecto conecta una necesidad real con una solución funcional." /><span className={styles.count}>Selección de trabajo / 2023–2026</span></div><div className={styles.deck} data-project-deck>{projects.map((project, index)=><div className={styles.panel} key={project.id} data-project-panel style={{ top: `${112 + index * 18}px`, zIndex: index + 1 }}><ProjectCard project={project} /></div>)}</div></div></section>;
}
