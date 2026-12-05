import styles from "./project-preview.module.css";
export function ProjectPreview({ kind }: { kind: string }) {
  return <figure className={styles.preview} data-kind={kind}>
    {kind === "dashboard" ? <div className={styles.dashboard} aria-hidden="true" data-project-screen>
      <div className={styles.top}><span className={styles.logo}>E</span><strong>Evaluación docente</strong><span className={styles.avatar}>KP</span></div>
      <div className={styles.appBody}><div className={styles.sidebar}><span className={styles.active}>Vista general</span><span>Instrumentos</span><span>Docentes</span><span>Evaluaciones</span><span>Resultados</span><small>Gestión educativa</small></div><div className={styles.appMain}>
        <div className={styles.greeting}><span>Panel de seguimiento</span><span className={styles.period}>Periodo académico</span></div><strong className={styles.headline}>Una mirada al progreso.</strong><p>Información para acompañar a cada docente.</p>
        <div className={styles.metrics}><div><span>Instrumentos</span><strong>Organizados</strong></div><div><span>Evaluaciones</span><strong>Conectadas</strong></div><div><span>Resultados</span><strong>Al instante</strong></div></div>
        <div className={styles.analysis}><div><strong>Seguimiento de evaluaciones</strong><span>Datos ilustrativos</span></div><div className={styles.bars}>{[45,65,52,82,70,92,88].map((height,i)=><div key={i}><i data-chart-bar style={{height: `${height}%`}} /><span>{['L','M','M','J','V','S','D'][i]}</span></div>)}</div></div>
        <div className={styles.row}><span className={styles.check}>✓</span><span>Instrumentos y resultados en un solo lugar</span></div>
      </div></div>
    </div> : <div className={styles.website} aria-hidden="true"><div className={styles.siteNav}><strong>{kind === "cyber" ? "cyber" : "CETPRO"}<span>{kind === "cyber" ? "." : " Concepción"}</span></strong><div><i /><i /><i /></div></div><div className={styles.siteBody}><span>Educación que abre caminos</span><strong>{kind === "cyber" ? <>Aprender.<br />Crear. Avanzar.</> : <>Tu próximo paso<br />empieza aquí.</>}</strong><p>{kind === "cyber" ? "Una experiencia institucional construida en React." : "Formación técnica, información y oportunidades."}</p><div className={styles.fakeButton}>Conoce nuestra propuesta</div></div><div className={styles.siteGraphic}><div /><div /><div /></div></div>}
    <figcaption>Vista conceptual · {kind === "dashboard" ? "datos ilustrativos" : "no es una captura del sitio"}</figcaption>
  </figure>;
}
