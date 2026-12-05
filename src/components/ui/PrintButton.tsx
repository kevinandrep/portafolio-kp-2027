"use client";
import { Icon } from "./Icon";
import styles from "./PrintButton.module.css";
export function PrintButton() {
  return <button type="button" className={styles.button} onClick={() => window.print()}><Icon name="document" />Imprimir / guardar PDF</button>;
}
