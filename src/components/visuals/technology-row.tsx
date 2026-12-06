import { TechnologyLogo, type Technology } from "./technology-logo";
import styles from "./technology-row.module.css";

type Props = { technologies: readonly Technology[]; label: string };

export function TechnologyRow({ technologies, label }: Props) {
  return (
    <ul className={styles.row} aria-label={label}>
      {technologies.map((technology, index) => (
        <li className={styles.item} data-phase-logo key={technology}>
          <TechnologyLogo technology={technology} delay={index * -.6} />
        </li>
      ))}
    </ul>
  );
}
