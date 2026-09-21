"use client";

import { useEffect, useState, useCallback } from "react";
import styles from "./Navbar.module.css";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV_ITEMS = [
  { label: "Inicio", href: "#hero" },
  { label: "Sobre mí", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experiencia", href: "#experience" },
  { label: "Proyectos", href: "#projects" },
  { label: "Educación", href: "#education" },
  { label: "Contacto", href: "#contact" },
];

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  const handleScroll = useCallback(() => {
    const currentScroll = window.scrollY;

    if (currentScroll > 100) {
      setHidden(currentScroll > lastScroll && currentScroll > 300);
    } else {
      setHidden(false);
    }

    setLastScroll(currentScroll);

    // Detect active section
    const sections = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el && el.getBoundingClientRect().top <= 150) {
        setActiveSection(sections[i]);
        break;
      }
    }
  }, [lastScroll]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`${styles.nav} ${hidden ? styles.navHidden : ""}`}
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className={styles.navInner}>
        <button
          className={styles.logo}
          onClick={() => scrollTo("#hero")}
          aria-label="Ir al inicio"
        >
          {"<KP />"}
        </button>

        <div
          className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ""}`}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              className={`${styles.navLink} ${
                activeSection === item.href.replace("#", "")
                  ? styles.navLinkActive
                  : ""
              }`}
              onClick={() => scrollTo(item.href)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className={styles.navActions}>
          <ThemeToggle />
          <button
            className={`${styles.menuBtn} ${menuOpen ? styles.menuOpen : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
          >
            <span className={styles.menuLine} />
            <span className={styles.menuLine} />
            <span className={styles.menuLine} />
          </button>
        </div>
      </div>
    </nav>
  );
}
