// Services section: pipeline engineering, data modeling, and quality & observability.
// Each card has an icon (Pipeline/Model/Quality) and hover lift effect.
import { services } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { ModelIcon, PipelineIcon, QualityIcon } from './Icons'

const icons = [PipelineIcon, ModelIcon, QualityIcon]

export function Services() {
  return (
    <section id="services" className="bg-paper/60">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="What I do"
            title={
              <>
                Practical data infrastructure,{' '}
                <em className="text-sage-deep">without the drama.</em>
              </>
            }
            description="A few ways I can help teams move faster without adding fragile complexity."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[index] ?? PipelineIcon

            return (
              <Reveal key={service.title} delay={index * 80}>
                <div className="group h-full rounded-3xl border border-line bg-cream p-6 transition hover:-translate-y-1 hover:border-ink/20 hover:shadow-lg">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-cream transition-colors group-hover:bg-sage-deep">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-sage-deep">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-10 font-serif text-2xl">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
