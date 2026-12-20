// Education section: degrees and certificates with graduation icon.
// Update bracketed placeholders in data.ts with real school/years.
import { education } from '../data'
import { Reveal } from './Reveal'
import { GraduationIcon } from './Icons'

export function Education() {
  return (
    <section id="education" className="bg-paper/60">
      <div className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-sage-deep">
                Education
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
                Built on <em className="text-sage-deep">fundamentals.</em>
              </h2>
              <p className="mt-4 text-muted">
                A quick note on the foundations behind the work—plus the
                continuing study that keeps it current.
              </p>
            </div>
          </Reveal>

          <div className="space-y-4">
            {education.map((item, index) => (
              <Reveal key={item.degree} delay={index * 80}>
                <div className="group rounded-3xl border border-line bg-cream p-6 transition hover:border-ink/20 hover:shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-cream transition-colors group-hover:bg-sage-deep">
                      <GraduationIcon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl">{item.degree}</h3>
                  <p className="mt-1 text-sm font-medium text-ink-soft">
                    {item.school}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                  {item.coursework && (
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-sage-deep block mb-1">
                        Coursework
                      </span>
                      {item.coursework}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
