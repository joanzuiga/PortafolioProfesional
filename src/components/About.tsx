import { useTranslation } from 'react-i18next'
import Section from './Section'
import { profile } from '../data/profile'

export default function About() {
  const { t } = useTranslation()
  const facts = [
    { label: t('about.facts.role'), value: t('about.facts.roleValue') },
    { label: t('about.facts.focus'), value: t('about.facts.focusValue') },
    { label: t('about.facts.location'), value: profile.location },
    { label: t('about.facts.languages'), value: t('about.facts.languagesValue') },
  ]

  return (
    <Section id="about" eyebrow={t('about.eyebrow')} title={t('about.title')}>
      <div className="reveal grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-muted dark:text-muted-inv">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <p>{t('about.p3')}</p>
        </div>
        <dl className="h-fit space-y-4 rounded-lg border border-line p-6 dark:border-ink-700 dark:bg-ink-800/40">
          <p className="font-mono text-xs tracking-widest text-jade dark:text-jade-bright">{t('about.factsTitle')}</p>
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="font-mono text-xs text-muted dark:text-muted-inv">{f.label}</dt>
              <dd className="mt-0.5 text-sm">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
