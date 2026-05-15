import type { ReactNode } from 'react'

interface CardProps {
  title?: string
  children: ReactNode
  className?: string
}

export default function Card({ title, children, className = '' }: CardProps) {
  return (
    <section className={`rounded-[26px] border border-slate-200/80 bg-white/90 p-5 shadow-card backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/90 ${className}`}>
      {title ? <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">{title}</h2> : null}
      {children}
    </section>
  )
}
