import { hobbies } from '../data/portfolioData'

const chipColors = ['bg-lime', 'bg-lilac-soft', 'bg-mint', 'bg-pink/80', 'bg-paper']

export default function Hobbies() {
  return (
    <section id="hobbies" className="border-b-2 border-ink bg-cream">
      <div className="grid grid-cols-1 divide-y-2 divide-ink lg:grid-cols-2 lg:divide-x-2 lg:divide-y-0">
        <div className="flex flex-col justify-center bg-cream px-5 py-8 sm:px-8 lg:px-14 lg:py-10">
          <p className="mb-1.5 font-sans text-xs font-medium text-muted sm:text-sm">
            Beyond the screen
          </p>
          <h2 className="mb-5 font-display text-[clamp(1.65rem,2.6vw,2.15rem)] font-medium leading-tight tracking-[-0.02em] text-ink">
            Hobbies & Interests
          </h2>

          <div className="flex flex-wrap gap-2.5">
            {hobbies.items.map((hobby, idx) => (
              <span
                key={hobby.label}
                className={`inline-flex items-center gap-2 border-2 border-ink px-4 py-2 font-display text-sm font-medium text-ink shadow-brutal-sm transition-transform hover:-translate-y-0.5 ${chipColors[idx % chipColors.length]}`}
              >
                <span aria-hidden="true">{hobby.emoji}</span>
                <span>{hobby.label}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center bg-lime/45 px-5 py-8 sm:px-8 lg:px-14 lg:py-10">
          <blockquote className="border-l-4 border-ink pl-5 font-display text-[1.08rem] font-normal leading-[1.65] text-ink sm:text-[1.18rem]">
            &ldquo;{hobbies.note}&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  )
}
