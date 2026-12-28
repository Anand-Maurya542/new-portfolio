import { useState } from 'react'
import { profile } from '../data/portfolioData'

const links = [
  { href: '#projects', label: 'My work' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
]

const tickerItems = [
  'Open to SDE Internships',
  'MNNIT Allahabad · MCA',
  '800+ DSA Problems Solved',
  'Full-Stack Web Developer',
  'LeetCode & Codeforces',
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-cream">
      {/* Top announcement ticker strip */}
      <div className="overflow-hidden border-b-2 border-ink bg-lilac-bar py-1.5">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
            <span
              key={idx}
              className="mx-5 inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.01em] text-ink sm:text-xs"
            >
              <span>{item}</span>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-3.5 w-3.5 flex-shrink-0"
                aria-hidden="true"
              >
                <rect x="2" y="3.5" width="12" height="9" rx="1" />
                <path d="M2.5 4.5 8 8.5l5.5-4" />
              </svg>
            </span>
          ))}
        </div>
      </div>

      {/* Main grid-divided navigation bar */}
      <nav
        aria-label="Primary"
        className="flex h-[68px] w-full items-stretch border-b-2 border-ink bg-cream"
      >
        {/* Brand cell */}
        <a
          href="#hero"
          className="flex items-center border-r-2 border-ink px-5 font-display text-[1.4rem] font-semibold tracking-[-0.03em] text-ink transition-colors hover:bg-lime/40 sm:px-8 lg:min-w-[230px] lg:justify-center lg:px-10 lg:text-[1.55rem]"
        >
          Anand.dev
        </a>

        {/* Center nav links cell */}
        <div className="hidden flex-1 items-center justify-center border-r-2 border-ink px-6 md:flex">
          <ul className="flex items-center gap-8 lg:gap-11">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-display text-[0.98rem] font-medium text-ink transition-all hover:underline hover:decoration-2 hover:underline-offset-4"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Spacer on mobile */}
        <div className="flex-1 md:hidden" />

        {/* Hire Me cell */}
        <a
          href="#contact"
          className="hidden items-center justify-center border-r-2 border-ink px-7 font-display text-[0.98rem] font-medium text-ink transition-colors hover:bg-lilac sm:flex lg:px-9"
        >
          Hire Me
        </a>

        {/* Resume icon lime square cell */}
        <a
          href={profile.resumePath}
          download={profile.resumeDownloadName}
          title="Download Resume"
          aria-label="Download Resume"
          className="flex w-[66px] flex-shrink-0 items-center justify-center border-l-2 border-ink bg-lime text-ink transition-colors hover:bg-pink sm:w-[74px] sm:border-l-0"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="12" y1="18" x2="12" y2="12" />
            <polyline points="9 15 12 18 15 15" />
          </svg>
        </a>

        {/* Mobile hamburger cell */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="flex w-[60px] flex-shrink-0 items-center justify-center border-l-2 border-ink bg-cream text-ink transition-colors hover:bg-lilac md:hidden"
        >
          {menuOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-6 w-6">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-6 w-6">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="border-b-2 border-ink bg-cream md:hidden">
          <ul className="flex flex-col divide-y-2 divide-ink">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-6 py-4 font-display text-lg font-medium text-ink transition-colors hover:bg-lime"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="block bg-lilac px-6 py-4 font-display text-lg font-semibold text-ink transition-colors hover:bg-pink"
              >
                Hire Me ↗
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
