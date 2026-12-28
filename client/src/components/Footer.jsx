import { codingProfiles, socials } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="flex flex-col items-stretch justify-between bg-cream sm:flex-row">
      <div className="flex items-center justify-between border-b-2 border-ink px-5 py-5 sm:border-b-0 sm:border-r-2 sm:px-8 lg:px-14">
        <p className="font-mono text-xs font-medium text-ink sm:text-[0.8rem]">
          © 2026 <span className="font-semibold">Anand Kumar Maurya</span>
        </p>
      </div>

      <div className="flex flex-1 flex-wrap items-center justify-center gap-6 px-5 py-4 sm:justify-end sm:px-8">
        {codingProfiles.map((cp) => (
          <a
            key={cp.name}
            href={cp.url}
            target="_blank"
            rel="noreferrer"
            className="font-display text-sm font-medium text-ink underline-offset-4 hover:underline"
          >
            {cp.name}
          </a>
        ))}
        {socials.map((s) => {
          const label = s.url.includes('github') ? 'GitHub' : 'LinkedIn'
          return (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="font-display text-sm font-medium text-ink underline-offset-4 hover:underline"
            >
              {label}
            </a>
          )
        })}
      </div>

      <a
        href="#hero"
        aria-label="Back to top"
        title="Back to top"
        className="flex h-14 w-full items-center justify-center border-t-2 border-ink bg-lime font-display text-sm font-semibold text-ink transition-colors hover:bg-lilac sm:h-auto sm:w-[74px] sm:border-l-2 sm:border-t-0"
      >
        <span className="sm:hidden">Back to top </span>↑
      </a>
    </footer>
  )
}
