import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'pos-multitenant',
    period: '2024 — presente',
    kind: 'work',
    confidential: true,
    tech: ['Laravel 11', 'Vue 3', 'Inertia', 'MySQL', 'Tailwind', 'PWA', 'IndexedDB'],
  },
  {
    id: 'certificacion-ambiental',
    period: '2024 — presente',
    kind: 'work',
    confidential: true,
    tech: ['Laravel', 'Vue 3', 'DomPDF', 'MySQL'],
  },
  {
    id: 'gestion-tickets',
    period: '2025',
    kind: 'work',
    confidential: true,
    tech: ['Laravel', 'Vue 3', 'IMAP', 'Spatie Permissions'],
  },
  {
    id: 'bi-chatbot',
    period: '2024',
    kind: 'academic',
    confidential: false,
    tech: ['Python', 'pandas', 'scikit-learn', 'Matplotlib'],
  },
  {
    id: 'powerbi-dashboard',
    period: '2024',
    kind: 'academic',
    confidential: false,
    tech: ['Power BI', 'DAX', 'SQL'],
  },
]
