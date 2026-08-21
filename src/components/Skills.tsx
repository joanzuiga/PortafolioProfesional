import { useTranslation } from 'react-i18next'
import Section from './Section'
import { skillGroups } from '../data/skills'

export default function Skills() {
  const { t } = useTranslation()

  return (
    <Section id="skills" eyebrow={t('skills.eyebrow')} title={t('skills.title')} lede={t('skills.lede')}>
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.id} className="reveal">
            <h3 className="font-mono text-xs tracking-widest text-jade dark:text-jade-bright">
              {t(`skills.groups.${group.id}`)}
            </h3>
            <ul className="mt-4 divide-y divide-line dark:divide-ink-700">
              {group.items.map((item) => (
                <li key={item} className="py-2.5 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
