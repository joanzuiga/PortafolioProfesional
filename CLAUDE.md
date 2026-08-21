# CLAUDE.md

Contexto del proyecto para Claude Code. Leé esto antes de tocar código.

## Qué es

Portafolio personal de Joan, Full Stack Developer en Costa Rica. Sitio estático
desplegado en GitHub Pages. El objetivo del sitio es conseguir entrevistas: cada
decisión debe servir a que un reclutador o un tech lead entienda rápido qué sé
hacer y cómo contactarme.

## Stack

- React 18 + TypeScript, build con Vite 5
- Tailwind CSS 4 (configuración vive en `src/index.css`, **no** hay `tailwind.config.js`)
- i18n con `react-i18next` (español e inglés)
- Deploy automático con GitHub Actions a GitHub Pages, servido bajo el
  subdirectorio `/PortafolioProfesional/` (ver `base` en `vite.config.ts`).
  Cualquier ruta a un archivo de `public/` tiene que construirse con
  `import.meta.env.BASE_URL`, nunca con `/` absoluto.

## Comandos

```bash
npm run dev      # servidor local
npm run build    # tsc -b && vite build — debe pasar sin errores antes de commitear
npm run lint     # solo chequeo de tipos
```

## Reglas del proyecto

1. **Ningún texto visible va hardcodeado en los componentes.** Todo string que
   ve el usuario vive en `src/i18n/es.json` y `src/i18n/en.json`. Las dos
   versiones deben tener exactamente las mismas claves.
2. **El contenido vive en `src/data/`**, no en los componentes. Un proyecto
   nuevo es un objeto en `projects.ts` más sus textos en los dos JSON.
3. **Confidencialidad.** Los proyectos de trabajo son de clientes y están bajo
   NDA: nunca incluir nombre del cliente, código, capturas ni URLs internas.
   Solo alcance funcional y stack. Se marcan con `confidential: true`, que
   oculta los enlaces y muestra el badge correspondiente.
4. **Honestidad técnica.** No inflar. Si algo no lo hice o no lo domino, no va
   en el sitio. Preferir descripciones concretas de lo que el sistema hace
   antes que adjetivos.
5. **Tema y colores.** Solo usar los tokens definidos en `@theme` dentro de
   `src/index.css` (`jade`, `amber`, `ink-*`, `paper*`, `line`, `muted*`).
   Nada de colores sueltos tipo `text-blue-500`.
6. **Modo oscuro** con la variante `dark:` en cada clase de color. Cualquier
   componente nuevo tiene que verse bien en los dos temas.
7. **Piso de calidad:** responsive desde 360px, foco visible por teclado,
   `prefers-reduced-motion` respetado, HTML semántico y `aria-label` en los
   botones que solo tienen ícono.

## Convenciones de código

- Componentes en PascalCase, un componente por archivo en `src/components/`.
- Export default para componentes; named export para hooks y datos.
- Tipos compartidos en `src/types.ts`.
- Las secciones de la página usan el componente `Section` para mantener el
  ritmo vertical y el estilo de encabezado (eyebrow en mono con `//`).
- Animación de entrada: agregar la clase `reveal` al elemento; el hook
  `useReveal` se encarga del resto.
- Las listas de texto (viñetas de experiencia y de proyectos) se leen del
  archivo de idioma con el hook `useList`. No se declara la cantidad en ningún
  lado: se agrega o quita una entrada del arreglo en los dos JSON y ya.

## Identidad visual

- Display: Space Grotesk. Cuerpo: IBM Plex Sans. Datos y etiquetas: IBM Plex Mono.
- Acento único: jade (`--color-jade` / `--color-jade-bright` en oscuro).
- Ámbar reservado exclusivamente para marcar contenido confidencial.
- La monoespaciada es para metadatos (fechas, ubicación, tecnologías), nunca
  para texto corrido.

## Cosas pendientes

- Agregar `public/cv-es.pdf` y `public/cv-en.pdf`. El hero sirve el que
  corresponde al idioma activo. Mientras no existan el botón descarga un 404;
  para ocultarlo se vacía el valor en `cv` dentro de `src/data/profile.ts`.
- Publicar los repos de los proyectos académicos y ponerles `repo` en
  `src/data/projects.ts`. Sin ese campo la tarjeta no muestra enlaces.
- Confirmar el usuario de LinkedIn en `src/data/profile.ts`.
- Falta código público que un reclutador pueda leer: los tres proyectos de
  trabajo están bajo NDA.

## Al terminar un cambio

Correr `npm run build` y confirmar que compila. Commits en español, en
imperativo y en una línea (ej. `agrega filtro por año en proyectos`).
