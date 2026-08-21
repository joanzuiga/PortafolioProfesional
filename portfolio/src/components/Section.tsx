import type { ReactNode } from 'react'

type Props = { id: string; eyebrow: string; title: string; lede?: string; children: ReactNode }

export default function Section({ id, eyebrow, title, lede, children }: Props) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-20 sm:py-28 dark:border-ink-700">
      <div className="reveal">
        <p className="font-mono text-xs tracking-widest text-jade dark:text-jade-bright">
          <span aria-hidden="true">// </span>
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {lede && <p className="mt-4 max-w-2xl text-muted dark:text-muted-inv">{lede}</p>}
      </div>
      <div className="mt-12">{children}</div>
    </section>
  )
}
