import { profile } from "@/data/profile";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { OrbitalField } from "@/components/visuals/orbital-field";
import styles from "./contact.module.css";
export function ContactPod() {
  return <section id="contact" className={`section ${styles.section}`} aria-labelledby="contact-title"><div className={styles.orbit} data-contact-orbit><OrbitalField /></div><div className={`container ${styles.grid}`}><div><p className={styles.availability}><span />Abierto a nuevas oportunidades</p><h2 id="contact-title" data-contact-title>Lo siguiente<br />lo construimos<br />juntos.</h2><p className={styles.description}>Busco una oportunidad frontend para aportar, aprender en equipo y construir productos que sean útiles para las personas.</p><LinkButton href={`mailto:${profile.email}`} icon="mail">Hablemos por correo</LinkButton></div><address className={styles.details}><a href={`mailto:${profile.email}`}><span>Escríbeme</span><strong>{profile.email}</strong><Icon name="external" /></a><a href={profile.phoneHref}><span>También por teléfono</span><strong>{profile.phone}</strong><Icon name="external" /></a><div><span>Desde</span><strong>{profile.location}</strong></div><a href="/cv"><span>Más sobre mi perfil</span><strong>Ver currículum</strong><Icon name="document" /></a></address></div></section>;
}
