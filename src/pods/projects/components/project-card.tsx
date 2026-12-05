import { Icon } from "@/components/ui/Icon";
import { TagList } from "@/components/ui/TagList";
import type { Project } from "../projects.model";
import { ProjectPreview } from "./project-preview";
import styles from "./project-card.module.css";
export function ProjectCard({ project }: { project: Project }) {
  const noteId = `${project.id}-links-note`;
  return <article className={`${styles.card} ${project.featured ? styles.featured : ""}`} aria-labelledby={`${project.id}-title`} data-project-card>
    <ProjectPreview kind={project.preview} />
    <div className={styles.content}><div className={styles.meta}><span>{project.category}</span><span>{project.year}</span></div><h3 id={`${project.id}-title`}>{project.subtitle}</h3><p className={styles.headline}>{project.title}</p><p className={styles.description}>{project.description}</p><TagList items={project.technologies} />
      <details className={styles.details} open={project.featured || undefined}><summary>Mi aporte y resultado</summary><div><p className={styles.role}>{project.role}</p><ul>{project.highlights.map(item=><li key={item}>{item}</li>)}</ul><p className={styles.outcome}>{project.outcome}</p></div></details>
      <div className={styles.links}><a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub de ${project.subtitle}${project.linksArePlaceholders ? " (enlace de ejemplo)" : ""}`} aria-describedby={project.linksArePlaceholders ? noteId : undefined}><Icon name="code" />GitHub<Icon name="external" /></a><a href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Demo de ${project.subtitle}${project.linksArePlaceholders ? " (enlace de ejemplo)" : ""}`} aria-describedby={project.linksArePlaceholders ? noteId : undefined}>Ver demo<Icon name="external" /></a></div>
      {project.linksArePlaceholders ? <p id={noteId} className={styles.placeholder}>Enlaces de ejemplo. Las URLs reales se añadirán próximamente.</p> : null}
    </div>
  </article>;
}
