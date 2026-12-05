import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectCard } from "./components/project-card";
import { projects } from "./projects.data";
import styles from "./projects.module.css";
export function ProjectsPod() {
  return <section id="projects" className={`section ${styles.section}`} aria-labelledby="projects-title"><div className="container"><SectionTitle id="projects-title" title="Trabajo que resuelve necesidades." subtitle="Aplicaciones y sitios para instituciones educativas. Del entendimiento del problema a la entrega de una solución funcional." /><div className={styles.grid}>{projects.map(project=><ProjectCard project={project} key={project.id} />)}</div></div></section>;
}
