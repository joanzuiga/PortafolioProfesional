import { useTranslation } from 'react-i18next'

/** Devuelve el arreglo de textos que vive en los archivos de idioma bajo esa clave. */
export function useList(key: string): string[] {
  const { t } = useTranslation()
  const value = t(key, { returnObjects: true }) as unknown
  return Array.isArray(value) ? (value as string[]) : []
}
