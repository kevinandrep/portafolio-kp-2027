"use client";

import { useTheme } from "@/components/providers/ThemeProvider";
import styles from "./ThemeToggle.module.css";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className={`${styles.toggle} ${theme === "dark" ? styles.dark : ""}`}
      onClick={toggleTheme}
      aria-label={`Cambiar a modo ${theme === "dark" ? "claro" : "oscuro"}`}
      title={`Modo ${theme === "dark" ? "claro" : "oscuro"}`}
    >
      <div className={styles.iconWrapper}>
        <span className={`${styles.icon} ${styles.sunIcon}`}>☀️</span>
        <span className={`${styles.icon} ${styles.moonIcon}`}>🌙</span>
      </div>
    </button>
  );
}
