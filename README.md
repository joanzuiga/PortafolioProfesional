# Portafolio

Sitio personal en React + TypeScript + Tailwind CSS 4, desplegado en GitHub Pages.

## Correr en local

```bash
npm install
npm run dev
```

## Publicar en GitHub Pages

1. Creá un repo llamado `TUUSUARIO.github.io` (así el sitio queda en la raíz y no hay que tocar `base`).
   - Si preferís un repo con otro nombre, cambiá `base: '/'` a `base: '/nombre-del-repo/'` en `vite.config.ts`.
2. Subí el código a la rama `main`.
3. En el repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Cada push a `main` compila y publica solo.

## Cómo agregar un proyecto

1. Agregá un objeto en `src/data/projects.ts`:

```ts
{
  id: 'mi-proyecto',
  period: '2026',
  kind: 'personal',        // 'work' | 'academic' | 'personal'
  confidential: false,     // true = sin enlaces, muestra badge de código privado
  tech: ['React', 'Node'],
  repo: 'https://github.com/...',
  highlights: 2,           // cuántas viñetas tiene en los archivos de idioma
}
```

2. Agregá sus textos en `src/i18n/es.json` y `src/i18n/en.json`, bajo `projects.items.mi-proyecto`:

```json
"mi-proyecto": {
  "title": "…",
  "summary": "…",
  "highlights": ["…", "…"]
}
```

El filtro por tecnología se arma solo con los valores de `tech`.

## Qué editar primero

- `src/data/profile.ts` — nombre, correo, GitHub, LinkedIn, disponibilidad.
- `public/cv.pdf` — poné tu CV ahí o borrá el campo `cv` del perfil para ocultar el botón.
- `index.html` — título, descripción y metadatos Open Graph.

## Estructura

```
src/
  components/   secciones de la página
  data/         contenido (perfil, proyectos, experiencia, stack)
  hooks/        tema claro/oscuro y animación al hacer scroll
  i18n/         textos en español e inglés
```
