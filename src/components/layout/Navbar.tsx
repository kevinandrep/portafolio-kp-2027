"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { navigation, profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import styles from "./Navbar.module.css";
export function Navbar() {
  const menu = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`);
    }, { rootMargin: "-15% 0px -55% 0px", threshold: 0 });
    for (const item of navigation) {
      const section = document.querySelector(item.href);
      if (section) observer.observe(section);
    }
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => { observer.disconnect(); document.removeEventListener("keydown", close); };
  }, []);
  const closeMenu = () => { if (menu.current) menu.current.open = false; };
  return <header className={styles.header}><div className={`container ${styles.inner}`}>
    <a href="#hero" className={styles.brand} aria-label={`${profile.shortName}, inicio`}><span className={styles.monogram} aria-hidden="true">kp.</span><span>{profile.shortName}</span></a>
    <nav className={styles.desktop} aria-label="Navegación principal">{navigation.map(item => <a key={item.href} href={item.href} aria-current={active === item.href ? "location" : undefined}>{item.label}</a>)}</nav>
    <div className={styles.actions}><Link href="/cv" className={styles.cv}>Mi CV</Link><ThemeToggle /><details ref={menu} className={styles.mobile}><summary aria-label="Menú de navegación"><span /><span /></summary><nav aria-label="Navegación móvil">{navigation.map(item => <a href={item.href} key={item.href} onClick={closeMenu}>{item.label}</a>)}<Link href="/cv" onClick={closeMenu}>Ver currículum</Link></nav></details></div>
  </div></header>;
}
