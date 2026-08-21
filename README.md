# Portafolio

Mi sitio personal. React + TypeScript + Tailwind CSS 4, build con Vite y deploy
automático a GitHub Pages en https://joanzuiga.github.io/PortafolioProfesional/

## Correr en local

```bash
npm install
npm run dev
```

`npm run build` compila y `npm run preview` sirve el resultado. Como el sitio se
publica en un subdirectorio, `preview` es la forma de comprobar que las rutas de
`public/` no se rompen.

## Deploy

Cada push a `main` dispara el workflow de `.github/workflows/deploy.yml`, que
compila y publica `dist/`. En el repo: **Settings → Pages → Source: GitHub Actions**.

La opción `base` de `vite.config.ts` tiene que ser igual al nombre del repo
(`/PortafolioProfesional/`). Si el repo cambia de nombre, se cambia ahí también
o todos los assets quedan apuntando a la raíz del dominio.

## Agregar un proyecto

1. Un objeto en `src/data/projects.ts`:

```ts
{
  id: 'mi-proyecto',
  period: '2026',
  kind: 'personal',        // 'work' | 'academic' | 'personal'
  confidential: false,     // true = sin enlaces, muestra badge de código privado
  tech: ['React', 'Node'],
  repo: 'https://github.com/...',
}
```

2. Sus textos en `src/i18n/es.json` y `src/i18n/en.json`, bajo `projects.items.mi-proyecto`:

```json
"mi-proyecto": {
  "title": "…",
  "summary": "…",
  "highlights": ["…", "…"]
}
```

Las viñetas salen del arreglo `highlights`, no hay que contarlas en ningún lado.
El filtro por tecnología se arma solo con los valores de `tech`.

## Estructura

```
src/
  components/   secciones de la página
  data/         contenido (perfil, proyectos, experiencia, stack)
  hooks/        tema claro/oscuro, animación al hacer scroll, listas de i18n
  i18n/         textos en español e inglés
public/         archivos servidos tal cual (favicon, imagen de OG, CVs)
```
