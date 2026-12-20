// Back-to-top floating button: appears after scrolling 800px, returns to top.
import { useEffect, useState } from 'react'
import { ArrowIcon } from './Icons'

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 800)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-50 grid h-11 w-11 place-items-center rounded-full bg-ink text-cream shadow-lg transition-all duration-300 hover:bg-ink-soft ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowIcon className="h-4 w-4 -rotate-90" />
    </a>
  )
}
