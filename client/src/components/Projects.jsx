import SectionHeading from './SectionHeading'
import { projects } from '../data/portfolioData'

const cardThemes = [
  { headerBg: 'bg-lilac', btnBg: 'bg-lime', tagBg: 'bg-lilac-soft/50' },
  { headerBg: 'bg-pink', btnBg: 'bg-lilac', tagBg: 'bg-pink/35' },
  { headerBg: 'bg-mint', btnBg: 'bg-lime', tagBg: 'bg-mint/45' },
]

export default function Projects() {
  const hasOddLast = projects.length % 2 === 1

  return (
    <section id="projects" className="border-b-2 border-ink bg-cream">
      <SectionHeading label="My work" title="Featured Projects" />

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {projects.map((project, idx) => {
          const theme = cardThemes[idx % cardThemes.length]
          const techList = project.tech.split('•').map((item) => item.trim()).filter(Boolean)
          const isLastOdd = hasOddLast && idx === projects.length - 1
          const isRightCol = !isLastOdd && idx % 2 === 1
          const hasTopBorder = idx >= 2

          return (
            <article
              key={project.title}
              className={`flex flex-col bg-cream ${
                isLastOdd ? 'lg:col-span-2' : ''
              } ${idx > 0 ? 'border-t-2 border-ink' : ''} ${
                !hasTopBorder ? 'lg:border-t-0' : ''
              } ${isRightCol ? 'lg:border-l-2 lg:border-ink' : ''}`}
            >
              {/* Top colored index strip */}
              <div
                className={`flex items-center justify-between gap-3 border-b-2 border-ink px-6 py-4 sm:px-8 lg:px-12 ${theme.headerBg}`}
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  Project {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="border-2 border-ink bg-paper px-3 py-0.5 font-mono text-[11px] font-medium text-ink">
                  {project.date}
                </span>
              </div>

              {/* Project content: spans cleanly on odd final row while preserving 50/50 center divider */}
              {isLastOdd ? (
                <div className="grid grid-cols-1 divide-y-2 divide-ink lg:grid-cols-2 lg:divide-x-2 lg:divide-y-0">
                  <div className="flex flex-col px-6 py-8 sm:px-8 lg:px-12 lg:py-10">
                    <h3 className="mb-3 font-display text-[1.8rem] font-semibold tracking-[-0.02em] text-ink">
                      {project.title}
                    </h3>

                    <div className="mb-5 flex flex-wrap gap-2">
                      {techList.map((tech) => (
                        <span
                          key={tech}
                          className={`border-[1.5px] border-ink px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink ${theme.tagBg}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <p className="mb-8 text-[0.98rem] leading-[1.7] text-muted">
                      {project.description}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-3 pt-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`brutal-btn px-5 py-2.5 text-sm ${theme.btnBg}`}
                        >
                          <span>Live Demo</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="brutal-btn bg-paper px-5 py-2.5 text-sm hover:bg-lime"
                      >
                        <i className="fab fa-github text-base" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center bg-paper px-6 py-8 sm:px-8 lg:px-12 lg:py-10">
                    <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                      Key Highlights
                    </p>
                    <ul className="space-y-3">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-[0.95rem] leading-[1.55] text-ink">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-2.5 w-2.5 flex-shrink-0 border-[1.5px] border-ink bg-mint"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="flex flex-1 flex-col px-6 py-8 sm:px-8 lg:px-12 lg:py-10">
                  <h3 className="mb-3 font-display text-[1.8rem] font-semibold tracking-[-0.02em] text-ink">
                    {project.title}
                  </h3>

                  <div className="mb-5 flex flex-wrap gap-2">
                    {techList.map((tech) => (
                      <span
                        key={tech}
                        className={`border-[1.5px] border-ink px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink ${theme.tagBg}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mb-5 text-[0.98rem] leading-[1.7] text-muted">
                    {project.description}
                  </p>

                  <ul className="mb-8 flex-grow space-y-2.5">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-[0.93rem] text-ink">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-2.5 w-2.5 flex-shrink-0 border-[1.5px] border-ink bg-lime"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-3 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`brutal-btn px-5 py-2.5 text-sm ${theme.btnBg}`}
                      >
                        <span>Live Demo</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="brutal-btn bg-paper px-5 py-2.5 text-sm hover:bg-cream"
                    >
                      <i className="fab fa-github text-base" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
