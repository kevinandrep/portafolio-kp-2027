import styles from "./SectionTitle.module.css";
export function SectionTitle({ title, subtitle, id }: { title: string; subtitle?: string; id?: string }) {
  return <div className={styles.heading}><h2 id={id}>{title}</h2>{subtitle ? <p>{subtitle}</p> : null}</div>;
}
