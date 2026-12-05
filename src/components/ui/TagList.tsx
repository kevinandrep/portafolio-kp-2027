import styles from "./TagList.module.css";
export function TagList({ items, label = "Tecnologías" }: { items: readonly string[]; label?: string }) {
  return <ul className={styles.tags} aria-label={label}>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
