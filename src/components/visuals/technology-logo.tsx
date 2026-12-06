import type { CSSProperties } from "react";
import icons from "@/data/technology-logos.json";
import styles from "./technology-logo.module.css";

export type Technology = keyof typeof icons;

function getMotion(technology: Technology) {
  if (technology === "react") return "orbit";
  if (["angular", "prisma", "nextjs", "hostinger"].includes(technology)) return "tilt";
  if (["figma", "express", "css3"].includes(technology)) return "breathe";
  return "float";
}

export function TechnologyLogo({ technology, delay = 0 }: { technology: Technology; delay?: number }) {
  const icon = icons[technology];
  const variables = { "--logo-color": icon.color, "--logo-delay": `${delay}s` } as CSSProperties;

  return (
    <span className={styles.logo} style={variables} tabIndex={0} role="img" aria-label={icon.title}>
      <svg viewBox="0 0 24 24" fill="currentColor" focusable="false" aria-hidden="true">
        <g className={styles.glyph} data-logo-motion data-motion={getMotion(technology)}>
          {icon.paths.map((path, index) => <path key={index} d={path} />)}
        </g>
      </svg>
      <span className={styles.tooltip} aria-hidden="true">{icon.title}</span>
    </span>
  );
}
