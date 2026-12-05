import data from "@/data/education.json";
import { SectionTitle } from "@/components/ui/SectionTitle";
import styles from "./education.module.css";
export function EducationPod() {
  return <section id="education" className="section" aria-labelledby="education-title"><div className="container"><SectionTitle id="education-title" title="Aprender también es parte del proceso." subtitle="Formación en ingeniería, especialización frontend y una base técnica que sigo ampliando." /><div className={styles.grid}><div><h3 className={styles.columnTitle}>Formación académica</h3><ul>{data.education.map(item=><li key={item.id} className={styles.study}><span>{item.period}</span><div><h4>{item.title}</h4><p>{item.institution}, {item.location}</p></div></li>)}</ul></div><div><h3 className={styles.columnTitle}>Certificaciones</h3><ul>{data.certifications.map(item=><li key={item.id} className={styles.certificate}><h4>{item.title}</h4><p>{item.institution}<span>{item.year}</span></p></li>)}</ul></div></div></div></section>;
}
