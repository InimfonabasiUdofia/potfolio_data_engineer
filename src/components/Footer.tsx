// Footer: copyright text and social links (CV, LinkedIn, GitHub, Email).
import { DownloadIcon, LinkedInIcon } from './Icons'
import { siteLinks } from '../data'

export function Footer() {
  return (
    <footer className="">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © 2026 Inimfonabasi Udofia
        </p>
        <div className="flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-widest">
          <a
            href={siteLinks.cv}
            download="Inimfonabasi_Udofia_Data_Engineer_CV.docx"
            className="flex items-center gap-1.5 transition hover:text-ink"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            CV
          </a>
          <a
            href={siteLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 transition hover:text-ink"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <a
            href={siteLinks.github}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-ink"
          >
            GitHub
          </a>
          <a href={`mailto:${siteLinks.email}`} className="transition hover:text-ink">
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
