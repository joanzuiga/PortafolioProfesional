import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import es from './es.json'
import en from './en.json'

const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') : null
const browser = typeof navigator !== 'undefined' && navigator.language.startsWith('en') ? 'en' : 'es'

i18n.use(initReactI18next).init({
  resources: { es: { translation: es }, en: { translation: en } },
  lng: saved ?? browser,
  fallbackLng: 'es',
  interpolation: { escapeValue: false },
})

/** Título y descripción tienen que seguir al idioma, no quedarse en el del HTML. */
function syncDocument(lng: string) {
  document.documentElement.lang = lng
  document.title = i18n.t('meta.title')

  const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (description) description.content = i18n.t('meta.description')
}

i18n.on('languageChanged', (lng) => {
  localStorage.setItem('lang', lng)
  syncDocument(lng)
})

syncDocument(i18n.language)

export default i18n
