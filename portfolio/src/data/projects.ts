import type { Project } from '../types'

// Para agregar un proyecto: sumá un objeto acá y sus textos en i18n/es.json y en.json
// bajo projects.items.<id> (title, summary, highlights[]).
export const projects: Project[] = [
  {
    id: 'pos-multitenant',
    period: '2024 — presente',
    kind: 'work',
    confidential: true,
    tech: ['Laravel 11', 'Vue 3', 'Inertia', 'MySQL', 'Tailwind', 'PWA', 'IndexedDB'],
    highlights: 3,
  },
  {
    id: 'certificacion-ambiental',
    period: '2024 — presente',
    kind: 'work',
    confidential: true,
    tech: ['Laravel', 'Vue 3', 'DomPDF', 'MySQL'],
    highlights: 3,
  },
  {
    id: 'gestion-tickets',
    period: '2025',
    kind: 'work',
    confidential: true,
    tech: ['Laravel', 'Vue 3', 'IMAP', 'Spatie Permissions'],
    highlights: 2,
  },
  {
    id: 'bi-chatbot',
    period: '2024',
    kind: 'academic',
    confidential: false,
    tech: ['Python', 'pandas', 'scikit-learn', 'Matplotlib'],
    repo: 'https://github.com/tuusuario/nombre-del-repo', // TODO
    highlights: 2,
  },
  {
    id: 'powerbi-dashboard',
    period: '2024',
    kind: 'academic',
    confidential: false,
    tech: ['Power BI', 'DAX', 'SQL'],
    repo: 'https://github.com/tuusuario/nombre-del-repo', // TODO
    highlights: 2,
  },
]
