"use client";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Icon } from "./Icon";
import styles from "./ThemeToggle.module.css";
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return <button type="button" className={styles.toggle} onClick={toggleTheme} aria-label={theme === "dark" ? "Activar tema claro" : "Activar tema oscuro"}><span className={styles.sun}><Icon name="sun" /></span><span className={styles.moon}><Icon name="moon" /></span></button>;
}
