"use client";

import styles from "./Footer.module.css";

const FOOTER_LINKS = [
  { label: "Inicio", href: "#hero" },
  { label: "Sobre mí", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Proyectos", href: "#projects" },
  { label: "Contacto", href: "#contact" },
];

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <div className={styles.footerTop}>
          <span className={styles.footerLogo}>{"<KP />"}</span>

          <div className={styles.footerLinks}>
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.href}
                className={styles.footerLink}
                onClick={() => scrollTo(link.href)}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className={styles.footerSocials}>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub"
            >
              🔗
            </a>
            <a
              href="mailto:kevinandrep15@gmail.com"
              className={styles.socialLink}
              aria-label="Email"
            >
              ✉️
            </a>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © {currentYear} Kevin Pizarro Brañez. Todos los derechos reservados.
          </p>
          <p className={styles.builtWith}>
            Hecho con <span className={styles.highlight}>Next.js</span>,{" "}
            <span className={styles.highlight}>GSAP</span> y mucho ☕
          </p>
        </div>
      </div>
    </footer>
  );
}
