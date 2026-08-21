import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Section from './Section'
import { profile } from '../data/profile'

export default function Contact() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const links = [
    { label: t('contact.github'), href: profile.github },
    { label: t('contact.linkedin'), href: profile.linkedin },
  ]

  return (
    <Section id="contact" eyebrow={t('contact.eyebrow')} title={t('contact.title')} lede={t('contact.lede')}>
      <div className="reveal space-y-8">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="font-display text-2xl font-bold tracking-tight text-jade underline-offset-8 hover:underline sm:text-3xl dark:text-jade-bright"
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="rounded-md border border-line px-3 py-1.5 font-mono text-xs transition-colors hover:border-jade hover:text-jade dark:border-ink-700 dark:hover:border-jade-bright dark:hover:text-jade-bright"
          >
            {copied ? t('contact.copied') : t('contact.copy')}
          </button>
        </div>

        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted underline-offset-4 transition-colors hover:text-jade hover:underline dark:text-muted-inv dark:hover:text-jade-bright"
              >
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
