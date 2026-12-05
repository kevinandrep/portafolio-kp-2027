import type { AnchorHTMLAttributes } from "react";
import { Icon, type IconName } from "./Icon";
import styles from "./LinkButton.module.css";
type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: "primary" | "secondary"; icon?: IconName };
export function LinkButton({ children, variant = "primary", icon, className = "", ...props }: Props) {
  return <a className={`${styles.button} ${styles[variant]} ${className}`} {...props}>{children}{icon ? <Icon name={icon} /> : null}</a>;
}
