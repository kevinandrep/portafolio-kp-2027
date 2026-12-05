# Portafolio personal

## Objetivo y contexto

- Objetivo principal: conseguir empleo como desarrollador frontend. Priorizar proyectos demostrables, aporte personal y facilidad de contacto.
- Stack: Next.js App Router, React, TypeScript estricto, CSS Modules, GSAP, ScrollTrigger y Lenis. El contenido estructurado vive en `src/data`.
- Mantener las preferencias compartidas en el `AGENTS.md` global de Codex; este archivo contiene únicamente contexto del proyecto.

## Arquitectura

- `src/app` define rutas y metadatos; delega la composición visual a `src/scenes`.
- `src/scenes` compone los pods de cada página. La escena de inicio contiene la coordinación de ScrollTrigger; la de CV ofrece una vista imprimible.
- `src/pods` agrupa cada sección por funcionalidad, con su componente, CSS Module y componentes/modelos propios cuando sean necesarios.
- `src/components` contiene únicamente elementos reutilizables de UI, layout y proveedores. Evitar dependencias entre pods de interfaz.
- Mantener el contenido renderizado en servidor. Reservar componentes cliente para tema, navegación interactiva y animaciones.
- Usar ScrollTrigger con `gsap.matchMedia` y limpieza al desmontar. Respetar movimiento reducido y no fijar todas las secciones ni bloquear la lectura en móvil.
- Los enlaces ficticios de proyectos están en `src/data/projects.json`, identificados con `linksArePlaceholders`. No presentarlos como enlaces reales hasta sustituirlos.

## Agente principal y especialistas

- El agente principal delimita la tarea, coordina los perfiles de `.codex/agents/`, integra resultados y entrega una sola respuesta verificable.
- `portfolio-reviewer`: revisión de contenido y presentación para contratación, sin editar archivos.
- `frontend-engineer`: implementación dentro del alcance autorizado.
- `qa-accessibility`: verificación independiente de interfaz y accesibilidad.
- Los perfiles heredan el modelo y razonamiento de la sesión. No lanzar especialistas para tareas triviales ni asignar la misma edición a varios agentes.

## Comprobaciones del proyecto

- Lint: `npm run lint`.
- Tipos: `npx tsc --noEmit --incremental false`.
- Producción: `npm run build`; las fuentes de Google requieren acceso de red durante la compilación.
- No existe aún un comando de pruebas. No inventarlo ni declarar cobertura inexistente.
- Existen lockfiles de npm y pnpm. Conservarlos hasta acordar el gestor definitivo. No regenerar ambos lockfiles ni alternar gestores sin acordar uno definitivo.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
