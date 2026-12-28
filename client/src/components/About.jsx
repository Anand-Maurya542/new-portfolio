import { useState } from 'react'
import { about, profile } from '../data/portfolioData'

const factColors = ['bg-lime', 'bg-lilac', 'bg-pink', 'bg-mint']

export default function About() {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <section
      id="about"
      className="flex flex-col bg-paper"
    >
      <div className="border-b-2 border-ink bg-cream px-5 py-7 sm:px-8 lg:px-14 lg:py-8">
        <p className="mb-1.5 font-sans text-xs font-medium text-muted sm:text-sm">
          About me
        </p>
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-medium leading-tight tracking-[-0.02em] text-ink">
          Who I Am
        </h2>
      </div>

      <div className="flex flex-1 flex-col px-5 py-8 sm:px-8 lg:px-14 lg:py-10">
        {!imgFailed && (
          <div className="mb-6 h-32 w-28 overflow-hidden border-2 border-ink bg-pink shadow-brutal-sm">
            <img
              src={profile.photo}
              alt={profile.name}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-top grayscale contrast-110"
            />
          </div>
        )}

        <div className="mb-8 space-y-4">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="text-[0.96rem] leading-[1.75] text-muted">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-auto grid grid-cols-1 gap-3 sm:grid-cols-2">
          {about.details.map((d, idx) => (
            <div
              key={d.label}
              className="flex items-start gap-3 border-2 border-ink bg-cream p-3.5 shadow-brutal-sm"
            >
              <span
                className={`flex h-9 w-9 flex-shrink-0 items-center justify-center border-[1.5px] border-ink text-base ${factColors[idx % factColors.length]}`}
                aria-hidden="true"
              >
                {d.icon}
              </span>
              <div className="min-w-0 text-[0.86rem] leading-snug text-ink">
                <strong className="block font-display text-xs font-semibold uppercase tracking-[0.06em] text-muted">
                  {d.label}
                </strong>
                <span className="mt-0.5 block font-medium">{d.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
