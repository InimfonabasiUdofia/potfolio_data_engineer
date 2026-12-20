import type { ReactNode } from 'react'

type BackgroundProps = {
  children: ReactNode
}

export function Background({ children }: BackgroundProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-bg text-text">
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-[-10%] left-[-10%] h-[40rem] w-[40rem] rounded-full bg-sage/10 blur-[120px]"
        />
        <div
          className="absolute bottom-[-10%] right-[-10%] h-[36rem] w-[36rem] rounded-full bg-ink/40 blur-[100px]"
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[28rem] w-[28rem] rounded-full bg-sage/6 blur-[110px] animate-pulse-slow"
        />
        <div
          className="absolute inset-0 [mask-image:radial-gradient(transparent_30%,black_90%)] bg-gradient-to-tr from-sage/15 via-transparent to-transparent"
        />
      </div>

      <div className="relative z-10 min-h-screen">{children}</div>
    </div>
  )
}
