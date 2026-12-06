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
- `src/pods`: hero, transición de enfoque, proyectos, perfil, habilidades, experiencia, educación y contacto. Cada pod agrupa su vista, CSS Module y componentes específicos.
- `src/components`: UI compartida, navegación, footer y proveedores.
- `src/data`: fuente de contenido del perfil, proyectos, experiencia, habilidades y formación.

Los pods se renderizan en servidor. Los límites cliente se reservan para comportamiento interactivo. La apariencia usa variables globales de tema y CSS Modules para cada componente.

## Animaciones y accesibilidad

La dirección visual toma como referencia las transiciones de https://superconscious-app.webflow.io/: portada con profundidad, figuras que convergen, tipografía ligada al scroll y proyectos en capas. Los gráficos orbitales son propios, construidos con SVG y CSS; no se utilizan imágenes ni código de la referencia.

`src/scenes/home/motion` separa la animación de portada, el recorrido de fases, las capas de proyectos y la lectura de texto. GSAP ScrollTrigger coordina estos efectos; el pod de enfoque se fija solo en escritorio con altura suficiente. Los proyectos usan posicionamiento sticky y escalado cuando todas las tarjetas caben en la ventana. Si una tarjeta se expande y deja de caber, la sección vuelve al flujo normal. El foco de teclado lleva la tarjeta activa al frente.

Lenis se activa únicamente en escritorio con puntero preciso. En móvil se conserva un recorrido directo con efectos suaves ligados al scroll, sin fijación de secciones. El movimiento reducido desactiva la coreografía; las animaciones, observadores y listeners se limpian al desmontar o cambiar las condiciones de pantalla. La sección de enfoque presenta Diseñar, Construir, Conectar y Desplegar alineados a la izquierda con sangría progresiva, formando una escalera. Los logos se muestran en una fila debajo de cada verbo, sin órbitas ni flechas. El scroll revela cada fase y sus logos secuencialmente. Solo los SVG tienen bucles individuales: pueden pausarse con el control de la sección, al pasar el cursor o al enfocar una fila. Con movimiento reducido se muestra todo estático. La salida conserva desplazamiento a la izquierda, fade completo y blur; la entrada permanece nítida.

La lectura y los enlaces de navegación funcionan sin JavaScript. Hay enlace para saltar al contenido, foco visible, menú móvil nativo y temas claro/oscuro. El CV tiene estilos de impresión independientes.

## Actualizar contenido

Editar `src/data/profile.ts` para nombre, contacto, resumen e idiomas. Los proyectos se configuran en `src/data/projects.json`. Sus URLs son ficticias por petición del propietario; reemplazar `githubUrl` y `demoUrl`, y cambiar `linksArePlaceholders` a `false` al publicar enlaces reales. Las vistas de proyectos son representaciones conceptuales, no capturas de producción.

Actualizar los JSON de experiencia, habilidades y educación para mantener el sitio y el CV sincronizados. No se representan porcentajes de dominio de tecnologías.

## Despliegue y SEO

Las fuentes Inter y Space Grotesk se descargan mediante `next/font/google` durante la compilación; el entorno necesita acceso a Google Fonts. Copiar `.env.example` a `.env.local` si se necesita configuración local. Definir `NEXT_PUBLIC_SITE_URL` con el origen público definitivo al desplegar para generar URLs sociales y canonical. No configurar un dominio ficticio como dominio de producción.

La imagen social se genera con `next/og`. El dominio final y los enlaces profesionales reales siguen pendientes de proporcionar. No se han añadido analítica, backend de contacto ni servicios externos.

## Agentes y skills

Las reglas compartidas del usuario están en el `AGENTS.md` global de Codex. Las reglas del repositorio y los tres perfiles de `.codex/agents` delimitan revisión de contenido, implementación y QA. `.codex/skills-lock.json` registra las revisiones de skills instaladas a nivel de usuario; no instala automáticamente sus dependencias.

## Logos de tecnologías

Los 15 SVG se almacenan como trazados locales en `src/data/technology-logos.json`, procedentes de [Simple Icons](https://github.com/simple-icons/simple-icons). Cada entrada conserva la URL de origen fijada a una revisión. La licencia CC0-1.0 se incluye en `public/licenses/simple-icons.txt`. No hay descargas de logos en tiempo de ejecución ni dependencias nuevas. La selección por fase está en `src/pods/approach/approach.data.ts`; los nombres de tecnologías se reservan para accesibilidad y tooltips.

## Ilustración del proceso

`public/images/software-process.webp` es una ilustración conceptual generada con la herramienta integrada de imagen, optimizada a WebP (aproximadamente 83 KB). El prompt se conserva en `docs/assets/software-process.prompt.txt`.

El componente `ProcessVisual` la presenta dentro de una cuña triangular con esquina superior derecha puntiaguda, diagonal ondulada paralela a la escalera y bordes suavizados por máscara SVG. Una segunda máscara revela progresivamente el prototipo, el código, las conexiones de datos y el despliegue, coordinados con las cuatro fases. Al finalizar el revelado, la ilustración permanece completa hasta la salida con fade y blur. Sin JavaScript o con movimiento reducido se muestra completa; en móvil se atenúa para conservar la legibilidad del contenido.
