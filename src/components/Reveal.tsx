import { useEffect, useRef, type ReactNode } from 'react'

// Scroll-reveal component: fades children in when they enter the viewport.
// - children: content to animate
// - className: extra Tailwind classes
// - delay: stagger delay in ms (used to sequence reveals)
// Uses IntersectionObserver and auto-disconnects after revealing for performance.
type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          element.classList.add('is-revealed')
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
