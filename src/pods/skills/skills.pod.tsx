import data from "@/data/skills.json";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TagList } from "@/components/ui/TagList";
import styles from "./skills.module.css";
export function SkillsPod() {
  return <section id="skills" className={`section ${styles.section}`} aria-labelledby="skills-title"><div className="container"><SectionTitle id="skills-title" title="Las herramientas detrás del trabajo." subtitle="Mi especialidad es el frontend. Amplío esa base con datos, APIs y herramientas de entrega, sin perder de vista la experiencia de uso." /><div className={styles.grid}>{data.categories.map(category=><article key={category.id} className={styles.group}><h3>{category.name}</h3><p>{category.description}</p><TagList items={category.skills.map(skill=>skill.name)} /></article>)}</div></div></section>;
}
