import { education } from '../data/portfolioData'

const nodeColors = ['bg-lime', 'bg-lilac', 'bg-pink', 'bg-mint']

export default function Education() {
  return (
    <section id="education" className="flex flex-col bg-cream">
      <div className="border-b-2 border-ink bg-cream px-5 py-7 sm:px-8 lg:px-14 lg:py-8">
        <p className="mb-1.5 font-sans text-xs font-medium text-muted sm:text-sm">
          Background
        </p>
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-medium leading-tight tracking-[-0.02em] text-ink">
          Education
        </h2>
      </div>

      <div className="px-5 py-8 sm:px-8 lg:px-14 lg:py-10">
        <div className="relative border-l-2 border-ink pl-7">
          {education.map((item, idx) => {
            const nodeBg = nodeColors[idx % nodeColors.length]
            return (
              <div key={item.degree} className="relative mb-8 last:mb-0">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[37px] top-1 h-4 w-4 rounded-full border-2 border-ink ${nodeBg}`}
                />

                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span className="border-[1.5px] border-ink bg-paper px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink">
                    {item.year}
                  </span>
                  <span className={`border-[1.5px] border-ink px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink ${nodeBg}`}>
                    {item.grade}
                  </span>
                </div>

                <h3 className="font-display text-[1.2rem] font-semibold leading-snug text-ink">
                  {item.degree}
                </h3>
                <p className="mt-0.5 text-[0.92rem] text-muted">{item.institution}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
