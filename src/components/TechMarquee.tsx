// Tech marquee: infinite horizontal scroll of stack items from data.ts.
import { stack } from '../data'

export function TechMarquee() {
  return (
    <div className="border-y border-line bg-paper/70">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-8 pr-8">
              {stack.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.25em] text-muted"
                >
                  {item}
                  <span className="h-1 w-1 rounded-full bg-sage" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
