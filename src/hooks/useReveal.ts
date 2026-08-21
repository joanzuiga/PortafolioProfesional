import { useEffect } from 'react'

/** Agrega .is-visible a los elementos .reveal cuando entran en pantalla. */
export function useReveal() {
  useEffect(() => {
    const pending = () => document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)')

    if (!('IntersectionObserver' in window)) {
      pending().forEach((n) => n.classList.add('is-visible'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    )

    const observeAll = () => pending().forEach((n) => io.observe(n))
    observeAll()

    // Las tarjetas que aparecen al filtrar proyectos montan después del primer render.
    const mo = new MutationObserver(observeAll)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [])
}
