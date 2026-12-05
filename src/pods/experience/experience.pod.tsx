import data from "@/data/experience.json";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TagList } from "@/components/ui/TagList";
import styles from "./experience.module.css";
export function ExperiencePod() {
  return <section id="experience" className={`section ${styles.section}`} aria-labelledby="experience-title"><div className={`container ${styles.grid}`}><div className={styles.heading}><SectionTitle id="experience-title" title="Una trayectoria cerca de la tecnología y las personas." subtitle="Desarrollo web independiente, apoyado en experiencia previa en innovación, soporte y desarrollo móvil." /><p className={styles.note}>La experiencia en TI complementa mi perfil; mi experiencia frontend independiente comienza en 2023.</p></div><ol className={styles.timeline}>{data.map(item=><li key={item.id} className={styles.item}><span className={styles.period}>{item.period}</span><span className={styles.kind}>{item.kind === "frontend" ? "Desarrollo web" : "Experiencia previa"}</span><h3>{item.title}</h3><p className={styles.company}>{item.company}</p><p className={styles.description}>{item.description}</p><ul className={styles.achievements}>{item.achievements.map(achievement=><li key={achievement}>{achievement}</li>)}</ul><TagList items={item.technologies} /></li>)}</ol></div></section>;
}
