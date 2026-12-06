import styles from "./orbital-field.module.css";
export function OrbitalField({ className = "" }: { className?: string }) {
  return <div className={`${styles.field} ${className}`} aria-hidden="true" data-orbital-field><div className={styles.halo} /><svg viewBox="0 0 600 600" fill="none">{Array.from({ length: 22 }, (_, i) => <ellipse key={i} cx="300" cy="300" rx="228" ry="105" transform={`rotate(${i * 8.18} 300 300)`} stroke="currentColor" strokeWidth=".7" opacity={.2 + (i % 4) * .12} />)}<circle cx="300" cy="300" r="230" stroke="currentColor" opacity=".25" /></svg></div>;
}
