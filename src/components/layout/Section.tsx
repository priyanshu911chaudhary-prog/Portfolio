import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  title: string
  children: ReactNode
  className?: string
}

export function Section({ id, title, children, className = '' }: SectionProps) {
  const headingId = id + '-heading'
  return (
    <section
      id={id}
      className={'page-section ' + className}
      aria-labelledby={headingId}
    >
      <div className="page-container section-inner">
        <h2 id={headingId} className="section-heading">{title}</h2>
        {children}
      </div>
    </section>
  )
}
