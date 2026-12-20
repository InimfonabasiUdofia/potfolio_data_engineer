// Projects section: case-study cards with cover illustration, title,
// description, tags, metric, and link arrow. Uses SpotlightCard for hover.
import { projects } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { ArrowIcon } from './Icons'
import { SpotlightCard } from './SpotlightCard'
import { ProjectCover } from './ProjectCover'

export function Projects() {
  return (
    <section id="projects" className="bg-paper/60">
      <div className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Selected work"
              title={
                <>
                  Projects I'm <em className="text-sage-deep">proud of.</em>
                </>
              }
              description="A few builds that show how I approach pipelines, modeling, and reliability."
            />
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-line bg-cream px-5 py-2.5 text-sm font-medium transition hover:border-ink/30 md:self-auto"
            >
              Start a project
              <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 80}>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="block">
                <SpotlightCard className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-cream transition hover:-translate-y-1 hover:border-ink/20 hover:shadow-xl">
                <ProjectCover index={project.index} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">
                      {project.index}
                    </span>
                    <span className="rounded-full bg-paper px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-sage-deep">
                      Case study
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-2xl leading-tight">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-soft"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-5">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-sage-deep">
                      {project.metric}
                    </span>
                    <ArrowIcon className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-ink" />
                  </div>
                </div>
                </SpotlightCard>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
