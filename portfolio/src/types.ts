export type Project = {
  id: string
  period: string
  kind: 'work' | 'academic' | 'personal'
  /** true = código bajo NDA: se muestra stack y alcance, sin enlaces */
  confidential: boolean
  tech: string[]
  repo?: string
  demo?: string
  /** Cantidad de viñetas que tiene este proyecto en los archivos de idioma */
  highlights: number
}

export type Job = {
  id: string
  period: string
  current?: boolean
  bullets: number
}

export type Education = { id: string; period: string }

export type SkillGroup = { id: string; items: string[] }
