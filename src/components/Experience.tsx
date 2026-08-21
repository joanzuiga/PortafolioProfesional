import { useTranslation } from 'react-i18next'
import Section from './Section'
import { education, jobs } from '../data/experience'

export default function Experience() {
  const { t } = useTranslation()

  return (
    <Section id="experience" eyebrow={t('experience.eyebrow')} title={t('experience.title')}>
      <ol className="relative space-y-12 border-l border-line pl-7 dark:border-ink-700">
        {jobs.map((job) => (
          <li key={job.id} className="reveal relative">
            <span
              className={`absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-paper dark:ring-ink-900 ${
                job.current ? 'bg-jade dark:bg-jade-bright' : 'bg-line dark:bg-ink-600'
              }`}
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-baseline gap-x-3">
              <h3 className="font-display text-lg font-bold">{t(`experience.items.${job.id}.role`)}</h3>
              <span className="text-sm text-jade dark:text-jade-bright">{t(`experience.items.${job.id}.company`)}</span>
            </div>
            <p className="mt-1 font-mono text-xs text-muted dark:text-muted-inv">{job.period}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted dark:text-muted-inv">
              {Array.from({ length: job.bullets }, (_, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-line dark:bg-ink-600" />
                  {t(`experience.items.${job.id}.bullets.${i}`)}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="reveal mt-16">
        <h3 className="font-mono text-xs tracking-widest text-jade dark:text-jade-bright">
          <span aria-hidden="true">// </span>
          {t('experience.educationTitle')}
        </h3>
        <ul className="mt-5 space-y-4">
          {education.map((e) => (
            <li key={e.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line pb-4 dark:border-ink-700">
              <div>
                <p className="font-medium">{t(`experience.education.${e.id}.degree`)}</p>
                <p className="text-sm text-muted dark:text-muted-inv">{t(`experience.education.${e.id}.school`)}</p>
              </div>
              <p className="font-mono text-xs text-muted dark:text-muted-inv">{e.period}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
