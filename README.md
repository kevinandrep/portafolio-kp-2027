# Portafolio de Kevin Pizarro

Portafolio orientado a oportunidades como desarrollador Frontend Junior, con proyectos reales del sector educativo y un CV imprimible.

## Desarrollo

Requiere Node.js compatible con la versión instalada de Next.js. Actualmente usa Next.js 16.3.5, React 19 y TypeScript estricto.

```sh
npm ci
npm run dev
npm run lint
npx tsc --noEmit --incremental false
npm run build
npm start
```

El repositorio conserva lockfiles de npm y pnpm. Los comandos anteriores usan npm; elegir un gestor definitivo antes de actualizar dependencias. No regenerar ambos lockfiles.

## Arquitectura

- `src/app`: rutas de Next.js y metadatos. `/` carga el portafolio y `/cv` permite imprimir o guardar el CV como PDF desde el navegador.
- `src/scenes`: composición de cada página y coordinación de animaciones de la escena de inicio.
- `src/pods`: hero, proyectos, perfil, habilidades, experiencia, educación y contacto. Cada pod agrupa su vista, CSS Module y componentes específicos.
- `src/components`: UI compartida, navegación, footer y proveedores.
- `src/data`: fuente de contenido del perfil, proyectos, experiencia, habilidades y formación.

Los pods se renderizan en servidor. Los límites cliente se reservan para comportamiento interactivo. La apariencia usa variables globales de tema y CSS Modules para cada componente.

## Animaciones y accesibilidad

GSAP ScrollTrigger coordina la profundidad del visual de portada y el gráfico conceptual del proyecto destacado. Lenis se activa únicamente en escritorio con puntero preciso. Ambos respetan movimiento reducido y limpian sus recursos al desmontarse o cambiar las condiciones de pantalla.

La lectura y los enlaces de navegación funcionan sin JavaScript. Hay enlace para saltar al contenido, foco visible, menú móvil nativo y temas claro/oscuro. El CV tiene estilos de impresión independientes.

## Actualizar contenido

Editar `src/data/profile.ts` para nombre, contacto, resumen e idiomas. Los proyectos se configuran en `src/data/projects.json`. Sus URLs son ficticias por petición del propietario; reemplazar `githubUrl` y `demoUrl`, y cambiar `linksArePlaceholders` a `false` al publicar enlaces reales. Las vistas de proyectos son representaciones conceptuales, no capturas de producción.

Actualizar los JSON de experiencia, habilidades y educación para mantener el sitio y el CV sincronizados. No se representan porcentajes de dominio de tecnologías.

## Despliegue y SEO

Las fuentes Inter y Space Grotesk se descargan mediante `next/font/google` durante la compilación; el entorno necesita acceso a Google Fonts. Copiar `.env.example` a `.env.local` si se necesita configuración local. Definir `NEXT_PUBLIC_SITE_URL` con el origen público definitivo al desplegar para generar URLs sociales y canonical. No configurar un dominio ficticio como dominio de producción.

La imagen social se genera con `next/og`. El dominio final y los enlaces profesionales reales siguen pendientes de proporcionar. No se han añadido analítica, backend de contacto ni servicios externos.

## Agentes y skills

Las reglas compartidas del usuario están en el `AGENTS.md` global de Codex. Las reglas del repositorio y los tres perfiles de `.codex/agents` delimitan revisión de contenido, implementación y QA. `.codex/skills-lock.json` registra las revisiones de skills instaladas a nivel de usuario; no instala automáticamente sus dependencias.
