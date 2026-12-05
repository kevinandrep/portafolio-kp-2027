import Link from "next/link";
import { profile } from "@/data/profile";
import skills from "@/data/skills.json";
import experience from "@/data/experience.json";
import education from "@/data/education.json";
import { projects } from "@/pods/projects/projects.data";
import { PrintButton } from "@/components/ui/PrintButton";
import styles from "./cv.module.css";
export function CvScene() {
  return <div className={styles.wrapper}><div className={styles.toolbar}><Link href="/">← Volver al portafolio</Link><PrintButton /></div><main id="main" tabIndex={-1} className={styles.document}><header><h1>{profile.name}</h1><p className={styles.role}>{profile.role} · React · JavaScript / TypeScript</p><address><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.phoneHref}>{profile.phone}</a><span>{profile.location}</span></address></header><section><h2>Resumen profesional</h2><p>{profile.summary}</p></section><section><h2>Habilidades técnicas</h2>{skills.categories.map(category=><p key={category.id}><strong>{category.name}: </strong>{category.skills.map(skill=>skill.name).join(", ")}.</p>)}<p><strong>Idiomas: </strong>{profile.languages.join(". ")}.</p></section><section><h2>Proyectos destacados</h2>{projects.map(project=><article key={project.id}><h3>{project.subtitle} <span>— {project.year}</span></h3><p>{project.description}</p><ul>{project.highlights.map(item=><li key={item}>{item}</li>)}</ul><p>{project.outcome}</p></article>)}</section><section><h2>Experiencia laboral</h2>{experience.map(item=><article key={item.id}><h3>{item.title} <span>— {item.period}</span></h3><p><strong>{item.company}</strong>. {item.description}</p><ul>{item.achievements.map(achievement=><li key={achievement}>{achievement}</li>)}</ul></article>)}</section><section><h2>Formación académica</h2><ul>{education.education.map(item=><li key={item.id}><strong>{item.title}</strong> — {item.institution}, {item.location} ({item.period}).</li>)}</ul></section><section><h2>Certificaciones</h2><ul>{education.certifications.map(item=><li key={item.id}>{item.title} — {item.institution} ({item.year}).</li>)}</ul></section></main></div>;
}
