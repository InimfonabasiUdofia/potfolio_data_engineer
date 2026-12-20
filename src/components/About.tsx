// About section: profile photo, bio, key-value stats, and highlight list.
// Highlights use CheckIcon bullets.
import { Reveal } from './Reveal'
import { CheckIcon } from './Icons'
import { profile } from '../data'

const highlights = [
  'Batch and streaming pipelines that fail loudly, not silently',
  'Modular dbt models with tests and documented lineage',
  'Cost-aware architecture on cloud data platforms',
  'Clear documentation so the whole team can move fast',
]

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32"
    >
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-paper p-6 md:p-8">
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-sage/15 blur-2xl"
              aria-hidden="true"
            />
              <div className="relative">
                <div className="flex items-center gap-4">
                  <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-ink font-serif text-2xl text-cream">
                    IU
                    <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-paper bg-sage-deep" />
                  </div>
                  <div>
                    <p className="font-serif text-2xl leading-tight">
                      Inimfonabasi Samuel Udofia
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      Data Engineer
                    </p>
                  </div>
                </div>

                <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      Based in
                    </dt>
                    <dd className="mt-1 text-sm font-medium">Remote / Nigeria</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      Focus
                    </dt>
                    <dd className="mt-1 text-sm font-medium">Data Engineering</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      Experience
                    </dt>
                    <dd className="mt-1 text-sm font-medium">2+</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      Status
                    </dt>
                    <dd className="mt-1 flex items-center gap-2 text-sm font-medium">
                      <span className="h-2 w-2 rounded-full bg-sage-deep" />
                      Open to work
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 border-t border-line pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    Currently
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">
                    Data Engineering Intern at Springer Capital
                  </p>
                </div>
              </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-sage-deep">
            About me
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
            Turning raw data into decisions you can{' '}
            <em className="text-sage-deep">trust.</em>
          </h2>
              <p className="mt-6 text-base leading-relaxed text-muted">
                {profile.summary}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                I design, build, and operate production-style data pipelines
                on Azure, AWS, Databricks, Snowflake, and ClickHouse — medallion
                lakehouses, star-schema warehouses, and Airflow orchestration.
                Strong in SQL, Python, and PySpark, with a software engineering
                background in React and TypeScript.
              </p>
          <ul className="mt-8 space-y-3 text-sm">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage-deep" />
                <span className="text-ink-soft">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
