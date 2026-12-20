// Skills section: tool categories (Languages, Processing, Orchestration, etc.)
// displayed in spotlight cards with hover glow effect.
import { skills } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { SpotlightCard } from './SpotlightCard'

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32"
    >
      <Reveal>
        <SectionHeading
          eyebrow="Toolbox"
          title={
            <>
              Stack I reach for <em className="text-sage-deep">daily.</em>
            </>
          }
          description="Not a checklist—just the tools that have earned a place in my everyday workflows."
        />
      </Reveal>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, index) => (
          <Reveal key={skill.title} delay={(index % 3) * 70}>
            <SpotlightCard className="group h-full rounded-3xl border border-line bg-paper p-6 transition hover:border-ink/20 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-sage-deep">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="h-2 w-2 rounded-full bg-sage transition group-hover:scale-150" />
              </div>
              <h3 className="mt-10 font-serif text-2xl">{skill.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {skill.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-cream px-2.5 py-1 font-mono text-[11px] text-ink-soft"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
