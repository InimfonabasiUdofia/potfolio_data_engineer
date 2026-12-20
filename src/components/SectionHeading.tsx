// SectionHeading: reusable eyebrow + title + description block for sections.
import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-sage-deep">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-muted">{description}</p>}
    </div>
  )
}
