// Experience section: career timeline with company initials, role, company,
// period, and description. Vertical connector line on desktop.
import { experience } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32"
    >
      <Reveal>
        <SectionHeading
          eyebrow="Career"
          title={
            <>
              Where the work has <em className="text-sage-deep">lived.</em>
            </>
          }
        />
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-[0.6fr_1.4fr] lg:gap-20">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
              2022 — now
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              A quick path from reporting automation to leading data platform
              work. Always interested in the systems behind the metrics.
            </p>
          </div>
        </Reveal>

        <div className="relative">
          <div
            className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-sage-deep/50 via-sage/30 to-transparent"
            aria-hidden="true"
          />

          {experience.map((item, index) => {
            const initials = item.company
              .replace(/[^A-Za-z]/g, '')
              .slice(0, 2)
              .toUpperCase()

            return (
              <Reveal key={item.company} delay={index * 80}>
                <div className="relative pb-6 pl-10 last:pb-0">
                  <span className="absolute -left-[48px] top-8 h-4 w-4 rounded-full border-4 border-cream bg-sage-deep" />
                  <div className="rounded-3xl border border-line bg-paper p-6 transition hover:border-ink/20 hover:shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-sage-deep">
                        {item.period}
                      </span>
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink font-serif text-base text-cream">
                        {initials}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl">{item.role}</h3>
                    <p className="text-sm font-medium text-ink-soft">
                      {item.company}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
