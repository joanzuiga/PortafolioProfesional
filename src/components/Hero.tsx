import { useTranslation } from 'react-i18next'
import { profile } from '../data/profile'

export default function Hero() {
  const { t, i18n } = useTranslation()
  const cvFile = i18n.language === 'en' ? profile.cv.en : profile.cv.es
  const cvUrl = cvFile ? import.meta.env.BASE_URL + cvFile : null

  return (
    <section id="top" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10 grid-lines text-line opacity-60 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)] dark:text-ink-700"
        aria-hidden="true"
      />
      <p className="font-mono text-xs tracking-widest text-jade dark:text-jade-bright">
        <span aria-hidden="true">// </span>
        {t('hero.role')}
      </p>
      <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
        {t('hero.title')}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted dark:text-muted-inv">{t('hero.lede')}</p>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted dark:text-muted-inv">
        <span className="flex items-center gap-2">
          <span
            className={`inline-block h-2 w-2 rounded-full ${profile.availableForWork ? 'bg-jade dark:bg-jade-bright' : 'bg-muted'}`}
            aria-hidden="true"
          />
          {t(profile.availableForWork ? 'hero.available' : 'hero.unavailable')}
        </span>
        <span aria-hidden="true" className="hidden sm:inline">·</span>
        <span>{profile.location}</span>
        <span aria-hidden="true" className="hidden sm:inline">·</span>
        <span>{profile.timezone}</span>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href="#projects"
          className="rounded-md bg-jade px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-jade/90 dark:bg-jade-bright dark:text-ink-900 dark:hover:bg-jade-bright/90"
        >
          {t('hero.ctaProjects')}
        </a>
        <a
          href="#contact"
          className="rounded-md border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-jade hover:text-jade dark:border-ink-700 dark:hover:border-jade-bright dark:hover:text-jade-bright"
        >
          {t('hero.ctaContact')}
        </a>
        {cvUrl && (
          <a
            href={cvUrl}
            download={`CV - ${profile.name}.pdf`}
            className="px-2 py-2.5 text-sm font-medium text-muted underline-offset-4 transition-colors hover:text-jade hover:underline dark:text-muted-inv dark:hover:text-jade-bright"
          >
            {t('hero.cv')}
          </a>
        )}
      </div>
    </section>
  )
}
