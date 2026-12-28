import SectionHeading from './SectionHeading'
import { skillCategories } from '../data/portfolioData'

const pillarStyles = [
  {
    circleBg: 'bg-lilac',
    tagBg: 'hover:bg-lilac',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-9 w-9" aria-hidden="true">
        <rect x="13" y="13" width="22" height="22" rx="3" />
        <rect x="19" y="19" width="10" height="10" rx="1" />
        <path d="M18 8v5M24 8v5M30 8v5M18 35v5M24 35v5M30 35v5M8 18h5M8 24h5M8 30h5M35 18h5M35 24h5M35 30h5" />
      </svg>
    ),
  },
  {
    circleBg: 'bg-lime',
    tagBg: 'hover:bg-lime',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="#111111" strokeWidth="2.2" className="h-9 w-9" aria-hidden="true">
        <circle cx="24" cy="24" r="16" />
        <ellipse cx="24" cy="24" rx="7" ry="16" />
        <line x1="8" y1="24" x2="40" y2="24" />
        <path d="M10.5 16h27M10.5 32h27" />
      </svg>
    ),
  },
  {
    circleBg: 'bg-mint',
    tagBg: 'hover:bg-mint',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-9 w-9" aria-hidden="true">
        <path d="m24 8 3.6 10.4L38 22l-10.4 3.6L24 36l-3.6-10.4L10 22l10.4-3.6L24 8z" />
        <path d="M36 10v6M33 13h6" />
      </svg>
    ),
  },
]

export default function Skills() {
  return (
    <section id="skills" className="border-b-2 border-ink bg-cream">
      <SectionHeading label="Passion led us here" title="What can I do for you" />

      <div className="grid grid-cols-1 divide-y-2 divide-ink md:grid-cols-3 md:divide-x-2 md:divide-y-0">
        {skillCategories.map((category, idx) => {
          const style = pillarStyles[idx % pillarStyles.length]

          return (
            <article
              key={category.title}
              className="flex flex-col bg-paper px-6 py-9 transition-colors hover:bg-cream sm:px-8 lg:px-10 lg:py-11"
            >
              {/* Pastel circle icon badge matching reference */}
              <div
                className={`mb-7 flex h-[74px] w-[74px] items-center justify-center rounded-full border-2 border-ink shadow-brutal-sm ${style.circleBg}`}
              >
                {style.icon}
              </div>

              <h3 className="mb-3 font-display text-[1.45rem] font-medium tracking-[-0.02em] text-ink lg:text-[1.6rem]">
                {category.title}
              </h3>

              <p className="mb-6 text-[0.94rem] leading-[1.65] text-muted">
                {category.description}
              </p>

              <div className="mt-auto flex flex-wrap gap-2">
                {category.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className={`inline-flex items-center gap-1.5 border-[1.5px] border-ink bg-cream px-2.5 py-1 font-mono text-[11px] font-medium text-ink transition-colors ${style.tagBg}`}
                  >
                    <i className={`${tag.icon} text-xs`} aria-hidden="true" />
                    <span>{tag.label}</span>
                  </span>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
