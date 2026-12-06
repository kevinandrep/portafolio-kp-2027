import { profile } from "@/data/profile";
import styles from "./Footer.module.css";
export function Footer() {
  return <footer className={styles.footer}><div className={`container ${styles.inner}`}><p>© {new Date().getFullYear()} {profile.shortName}</p><p>Diseñado y desarrollado con intención.</p><a href="#hero">Volver al inicio ↑</a></div><p className={styles.wordmark} aria-hidden="true" data-footer-wordmark>Kevin Pizarro</p></footer>;
}
