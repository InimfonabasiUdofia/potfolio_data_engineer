// Contact section: dark card with dynamic particle background, CV/LinkedIn/GitHub
// buttons, contact card (name, role, email), and your portrait on the right.
// Replace /cv.pdf with your real CV file in public/.
import { Reveal } from './Reveal'
import { DynamicBackground } from './DynamicBackground'
import { DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons'
import { siteLinks } from '../data'

export function Contact() {
  return (
    <section id="contact" className="mt-20 mx-auto max-w-6xl scroll-mt-24 px-6 pb-24">
      <Reveal>
        <div
          className="relative overflow-hidden rounded-[2rem] bg-sage-deep shadow-xl shadow-ink/10"
        >
          <DynamicBackground />
          <div
            className="pointer-events-none absolute top-[-10%] right-[-10%] h-[30rem] w-[30rem] rounded-full bg-sage/10 blur-[100px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute bottom-[-10%] left-[-10%] h-[24rem] w-[24rem] rounded-full bg-ink/5 blur-[80px]"
            aria-hidden="true"
          />

          <div className="relative grid gap-8 p-8 md:grid-cols-[1fr_420px] md:items-center md:p-12">
            <div className="space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-cream/60">
                // let's talk
              </p>
              <h2 className="font-serif text-4xl leading-tight md:text-5xl text-cream">
                Let's build a data stack you don't have to{' '}
                <em className="text-sage-light">babysit.</em>
              </h2>
              <p className="text-base leading-relaxed text-cream/80">
                Whether you're scaling a pipeline, fixing a warehouse, or
                starting from scratch, I'd love to hear what you're working on.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={siteLinks.cv}
                  download="Inimfonabasi_Udofia_Data_Engineer_CV.docx"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition hover:bg-ink-soft hover:-translate-y-0.5"
                >
                  <DownloadIcon className="h-4 w-4" />
                  Download CV
                </a>
                <a
                  href={siteLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-6 py-3 text-sm font-medium text-ink transition hover:border-ink/20 hover:shadow-md"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  Connect on LinkedIn
                </a>
                <a
                  href={siteLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-6 py-3 text-sm font-medium text-ink transition hover:border-ink/20 hover:shadow-md"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>
              </div>

              <div className="mt-4 ">
                <a
                  href={`mailto:${siteLinks.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-cream/30 px-4 py-2 text-xs font-mono text-cream transition hover:bg-cream hover:text-sage-deep"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-cream"
                    aria-hidden="true"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  {siteLinks.email}
                </a>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="relative flex shrink-0">
                <span
                  className=""
                  aria-hidden="true"
                />
                <img
                  src="/Monochrome%20Confident%20Portrait%20Cutout.png"
                  alt="Inimfonabasi Udofia"
                  className="relative rounded-[1.75rem] object-contain h-[320px] w-[320px] "
                />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
