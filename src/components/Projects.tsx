import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Section from './Section'
import { projects } from '../data/projects'
import { useList } from '../hooks/useList'
import type { Project } from '../types'

function Card({ project }: { project: Project }) {
  const { t } = useTranslation()
  const base = `projects.items.${project.id}`
  const highlights = useList(`${base}.highlights`)
  const hasLinks = project.confidential || Boolean(project.repo || project.demo)

  return (
    <article
      className={`reveal flex flex-col rounded-lg bg-paper-card p-6 transition-colors dark:bg-ink-800/50 ${
        project.confidential
          ? 'border-y border-r border-l-2 border-line border-l-amber dark:border-ink-700 dark:border-l-amber'
          : 'border border-line hover:border-jade dark:border-ink-700 dark:hover:border-jade-bright'
      }`}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted dark:text-muted-inv">
        <span>{project.period}</span>
        <span aria-hidden="true">·</span>
        <span>{t(`projects.kind.${project.kind}`)}</span>
        {project.confidential && (
          <span className="ml-auto rounded-sm bg-amber/12 px-2 py-0.5 text-amber">{t('projects.confidential')}</span>
        )}
      </div>

      <h3 className="mt-3 font-display text-xl font-bold tracking-tight">{t(`${base}.title`)}</h3>
      <p className="mt-2 text-sm text-muted dark:text-muted-inv">{t(`${base}.summary`)}</p>

      <ul className="mt-4 space-y-2 text-sm text-muted dark:text-muted-inv">
        {highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2.5">
            <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-jade dark:bg-jade-bright" />
            {highlight}
          </li>
        ))}
      </ul>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="rounded-sm border border-line px-2 py-0.5 font-mono text-[11px] text-muted dark:border-ink-700 dark:text-muted-inv"
          >
            {tech}
          </li>
        ))}
      </ul>

      {hasLinks && (
        <div className="mt-5 flex items-center gap-4 border-t border-line pt-4 text-sm dark:border-ink-700">
          {project.confidential ? (
            <p className="font-mono text-xs text-muted dark:text-muted-inv">{t('projects.confidentialNote')}</p>
          ) : (
            <>
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noreferrer" className="text-jade underline-offset-4 hover:underline dark:text-jade-bright">
                  {t('projects.repo')} <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="text-jade underline-offset-4 hover:underline dark:text-jade-bright">
                  {t('projects.demo')} <span aria-hidden="true">↗</span>
                </a>
              )}
            </>
          )}
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState<string | null>(null)

  const allTech = useMemo(
    () => Array.from(new Set(projects.flatMap((p) => p.tech))).sort((a, b) => a.localeCompare(b)),
    [],
  )
  const visible = filter ? projects.filter((p) => p.tech.includes(filter)) : projects

  return (
    <Section id="projects" eyebrow={t('projects.eyebrow')} title={t('projects.title')} lede={t('projects.lede')}>
      <div className="reveal mb-10 flex flex-wrap gap-2" role="group" aria-label={t('projects.title')}>
        <button
          type="button"
          onClick={() => setFilter(null)}
          aria-pressed={filter === null}
          className={`rounded-full px-3 py-1 font-mono text-xs transition-colors ${
            filter === null
              ? 'bg-jade text-white dark:bg-jade-bright dark:text-ink-900'
              : 'border border-line text-muted hover:border-jade hover:text-jade dark:border-ink-700 dark:text-muted-inv dark:hover:border-jade-bright dark:hover:text-jade-bright'
          }`}
        >
          {t('projects.all')}
        </button>
        {allTech.map((tech) => (
          <button
            key={tech}
            type="button"
            onClick={() => setFilter(tech === filter ? null : tech)}
            aria-pressed={filter === tech}
            className={`rounded-full px-3 py-1 font-mono text-xs transition-colors ${
              filter === tech
                ? 'bg-jade text-white dark:bg-jade-bright dark:text-ink-900'
                : 'border border-line text-muted hover:border-jade hover:text-jade dark:border-ink-700 dark:text-muted-inv dark:hover:border-jade-bright dark:hover:text-jade-bright'
            }`}
          >
            {tech}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-muted dark:text-muted-inv">{t('projects.empty')}</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((p) => (
            <Card key={p.id} project={p} />
          ))}
        </div>
      )}
    </Section>
  )
}
