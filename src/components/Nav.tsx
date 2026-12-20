// Navigation bar: site logo, section links, LinkedIn, CTA button,
// and mobile hamburger menu. Sticks to the top on scroll.
import { useState } from 'react'
import { LinkedInIcon } from './Icons'
import { siteLinks } from '../data'

const links = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'What I do' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
]

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 z-50 w-full bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink font-mono text-sm font-bold text-cream">
            IU
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:inline">
            Inimfonabasi Udofia
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink transition hover:border-ink/40"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-cream transition hover:bg-ink-soft"
          >
            Let's talk
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
            {menuOpen ? (
              <path
                d="m5 5 10 10M15 5 5 15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3 6h14M3 10h14M3 14h14"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-line bg-cream px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 text-sm text-muted transition hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 py-2 text-sm text-muted transition hover:text-ink"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-ink px-4 py-2.5 text-center text-sm font-medium text-cream"
            >
              Let's talk
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
