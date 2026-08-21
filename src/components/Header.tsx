import { useTranslation } from 'react-i18next'
import { useTheme } from '../hooks/useTheme'

const LINKS = ['about', 'experience', 'projects', 'skills', 'contact'] as const

export default function Header() {
  const { t, i18n } = useTranslation()
  const { theme, toggle } = useTheme()
  const other = i18n.language === 'es' ? 'en' : 'es'

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/85 backdrop-blur-md dark:border-ink-700/80 dark:bg-ink-900/85">
      <div className="mx-auto flex h-16 max-w-5xl items-center gap-4 px-5 sm:px-8">
        <a href="#top" className="font-mono text-sm font-medium tracking-tight shrink-0">
          <span className="text-jade dark:text-jade-bright">/</span>joan
        </a>

        <nav className="flex-1 overflow-x-auto" aria-label={t('a11y.menu')}>
          <ul className="flex items-center gap-5 whitespace-nowrap text-sm text-muted dark:text-muted-inv">
            {LINKS.map((l) => (
              <li key={l}>
                <a href={`#${l}`} className="transition-colors hover:text-jade dark:hover:text-jade-bright">
                  {t(`nav.${l}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => i18n.changeLanguage(other)}
            aria-label={t('a11y.lang')}
            className="rounded-md border border-line px-2 py-1 font-mono text-xs uppercase transition-colors hover:border-jade hover:text-jade dark:border-ink-700 dark:hover:border-jade-bright dark:hover:text-jade-bright"
          >
            {other}
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label={t('a11y.theme')}
            className="rounded-md border border-line p-1.5 transition-colors hover:border-jade hover:text-jade dark:border-ink-700 dark:hover:border-jade-bright dark:hover:text-jade-bright"
          >
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
