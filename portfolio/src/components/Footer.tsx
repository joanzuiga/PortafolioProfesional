import { useTranslation } from 'react-i18next'
import { profile } from '../data/profile'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-line py-10 dark:border-ink-700">
      <div className="flex flex-col gap-2 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between dark:text-muted-inv">
        <p>
          © {new Date().getFullYear()} {profile.name}. {t('footer.rights')}
        </p>
        <p>{t('footer.built')}</p>
      </div>
    </footer>
  )
}
