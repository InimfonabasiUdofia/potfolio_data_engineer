// Hero section: landing area with headline, intro, stats, CV/CTA buttons,
// animated terminal card, and cursor-following spotlight background.
import type { MouseEvent } from 'react'
import { Reveal } from './Reveal'
import { ArrowIcon, CheckIcon, DownloadIcon } from './Icons'
import { CountUp } from './CountUp'

const pipelineSteps = [
  ['extract', '12.4k sources'],
  ['transform', '2.1M rows'],
  ['load', '894 marts'],
  ['quality', '180 checks'],
]

const stats = [
  { to: 2, suffix: '+', label: 'years in data' },
  { to: 12, suffix: '+', label: 'pipelines shipped' },
  { to: 2.4, suffix: 'B', label: 'events per day', decimals: 1 },
  { to: 99.99, suffix: '%', label: 'pipeline uptime', decimals: 2 },
]

export function Hero() {
  const handleHeroMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden"
      onMouseMove={handleHeroMove}
    >
      <div className="bg-dots pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-sage/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="hero-spotlight pointer-events-none absolute inset-0 hidden md:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-[26rem] w-[26rem] rounded-full bg-sage/10 blur-3xl animate-float-slow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-[20rem] w-[20rem] rounded-full bg-ink/5 blur-3xl animate-float"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage-deep opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sage-deep" />
                </span>
                AI Data Engineer · Available for new projects
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
                Data, engineered
                <br />
                to <span className="italic text-shimmer">flow.</span>
              </h1>
            </Reveal>

                <Reveal delay={160}>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                    I'm Inimfonabasi Samuel Udofia, a data engineer who designs,
                    builds, and operates production-style data pipelines on
                    Azure, AWS, Databricks, Snowflake, and ClickHouse.
                  </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition hover:bg-ink-soft"
                >
                  View my work
                  <ArrowIcon className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/60 px-6 py-3 text-sm font-medium text-ink transition hover:border-ink/40"
                >
                  Get in touch
                </a>
                <a
                  href="public/Inimfonabasi_Udofia_Data_Engineer_CV.docx"
                  download="Inimfonabasi_Udofia_Data_Engineer_CV.docx"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/60 px-6 py-3 text-sm font-medium text-ink transition hover:border-ink/40"
                >
                  <DownloadIcon className="h-4 w-4" />
                  Download CV
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 font-serif text-3xl">
                      <CountUp
                        to={stat.to}
                        suffix={stat.suffix}
                        decimals={stat.decimals ?? 0}
                      />
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal className="relative lg:justify-self-end" delay={200}>
            <div
              className="absolute -inset-6 rounded-[2rem] bg-sage/15 blur-2xl"
              aria-hidden="true"
            />
            <div className="scanline relative overflow-hidden rounded-3xl bg-ink p-6 text-cream shadow-2xl shadow-ink/20 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-cream/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-cream/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-cream/25" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-cream/40">
                  pipeline.yaml
                </span>
              </div>

              <div className="mt-6 space-y-3 font-mono text-sm">
                <p className="text-cream/35">$ airflow dags test nightly_ingest</p>
                {pipelineSteps.map(([step, detail]) => (
                  <div key={step} className="flex items-center gap-3">
                    <CheckIcon className="h-4 w-4 shrink-0 text-sage-light" />
                    <span className="text-cream/90">{step}</span>
                    <span className="ml-auto text-cream/40">{detail}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream/10">
                  <div className="h-full w-2/3 animate-pulse rounded-full bg-sage-light" />
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-cream/40">
                  <span>nightly_ingest</span>
                  <span>completed · 6m 12s</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-line bg-paper px-4 py-3 shadow-lg md:block">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                Processed
              </p>
              <p className="mt-1 font-serif text-xl">2.4B events / day</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
