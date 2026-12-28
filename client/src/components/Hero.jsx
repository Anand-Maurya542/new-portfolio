import { useState } from 'react'
import { profile, codingProfiles, socials } from '../data/portfolioData'

function PortraitPlaceholder() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-end bg-gradient-to-b from-white via-[#F5F2EC] to-[#EAE4DA] px-6 pb-8 pt-6 text-ink">
      <svg
        viewBox="0 0 220 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[88%] w-[88%]"
        aria-hidden="true"
      >
        {/* Minimalist monochrome developer silhouette */}
        <circle cx="110" cy="68" r="36" fill="#FFFFFF" stroke="#111111" strokeWidth="3.2" />
        <path
          d="M78 60c0-20 14-35 34-35 16 0 28 8 33 22-8-4-16-6-26-6-17 0-30 7-41 19Z"
          fill="#111111"
        />
        {/* Glasses */}
        <rect x="86" y="64" width="20" height="14" rx="4" fill="#FAF7F2" stroke="#111111" strokeWidth="2.8" />
        <rect x="114" y="64" width="20" height="14" rx="4" fill="#FAF7F2" stroke="#111111" strokeWidth="2.8" />
        <line x1="106" y1="71" x2="114" y2="71" stroke="#111111" strokeWidth="2.8" />
        {/* Subtle smile */}
        <path d="M100 88c5 5 15 5 20 0" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
        {/* Shoulders / hoodie */}
        <path
          d="M42 214c4-46 28-80 68-80s64 34 68 80H42Z"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M90 138c6 12 14 18 20 18s14-6 20-18" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
        {/* Laptop badge on shirt */}
        <rect x="88" y="168" width="44" height="28" rx="4" fill="#E9F59B" stroke="#111111" strokeWidth="2.5" />
        <text
          x="110"
          y="186"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="12"
          fontWeight="600"
          fill="#111111"
        >
          AKM
        </text>
      </svg>
    </div>
  )
}

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b-2 border-ink bg-cream px-5 py-14 sm:px-8 sm:py-16 lg:px-14 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
        {/* Left column: Headline & CTA (sits below portrait on mobile just like reference) */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
          <p className="mb-4 font-display text-[1rem] font-normal text-ink sm:text-[1.15rem]">
            Hi, my name is{' '}
            <span className="font-medium underline decoration-lilac decoration-[4px] underline-offset-4">
              {profile.name}
            </span>
          </p>

          <h1 className="mb-6 font-display text-[clamp(2.4rem,5.3vw,4.65rem)] font-medium leading-[1.14] tracking-[-0.03em] text-ink">
            Turning ideas into
            <span className="mt-1 block">
              interactive{' '}
              <span className="inline-block -rotate-[2deg] border-2 border-ink bg-lime px-3 py-0.5 leading-[1.06] shadow-brutal-sm sm:px-4">
                realities
              </span>
            </span>
          </h1>

          <p className="mb-8 max-w-[540px] font-sans text-[0.95rem] leading-[1.7] text-muted sm:text-[1.02rem]">
            I&apos;m an MCA student at MNNIT Allahabad crafting scalable web applications, solving algorithmic challenges, and turning complex problems into simple, elegant software.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#projects"
              className="brutal-btn bg-lilac px-6 py-3 text-[0.95rem] sm:px-7 sm:py-3.5"
            >
              <span>Explore Now</span>
              <span aria-hidden="true" className="text-base leading-none">↗</span>
            </a>

            <a
              href={profile.resumePath}
              download={profile.resumeDownloadName}
              className="brutal-btn bg-paper px-6 py-3 text-[0.95rem] hover:bg-lime sm:px-7 sm:py-3.5"
            >
              <span>Download Resume</span>
              <span aria-hidden="true" className="text-base leading-none">↓</span>
            </a>
          </div>

          {/* Compact stat + coding profiles row */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            <span className="inline-flex items-center gap-2 border-2 border-ink bg-mint px-3 py-1 font-mono text-xs font-semibold text-ink">
              <span className="h-2 w-2 rounded-full bg-ink" aria-hidden="true" />
              {profile.stat.number} {profile.stat.label}
            </span>
            {codingProfiles.map((cp) => (
              <a
                key={cp.name}
                href={cp.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-3 py-1 font-mono text-xs font-medium text-ink transition-colors hover:bg-lime"
              >
                <i className={`${cp.icon} text-[11px]`} aria-hidden="true" />
                <span>{cp.name}</span>
              </a>
            ))}
            {socials.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.url.includes('github') ? 'GitHub' : 'LinkedIn'}
                className="inline-flex h-[30px] w-[30px] items-center justify-center border-2 border-ink bg-paper text-sm text-ink transition-colors hover:bg-lilac"
              >
                <i className={s.icon} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Right column: Signature pink polygon portrait + floating neobrutalist stickers */}
        <div className="order-1 flex items-center justify-center lg:order-2 lg:justify-end">
          <div className="relative h-[300px] w-[290px] sm:h-[370px] sm:w-[360px] lg:h-[400px] lg:w-[390px]">
            {/* Top-left lime speech bubble </> */}
            <div className="absolute left-0 top-2 z-20 sm:left-1 sm:top-4">
              <div className="relative flex h-[62px] w-[82px] items-center justify-center border-2 border-ink bg-lime shadow-brutal-sm sm:h-[72px] sm:w-[94px]">
                <span className="font-display text-[1.65rem] font-bold tracking-tight text-ink sm:text-[1.95rem]">
                  &lt;/&gt;
                </span>
                {/* Speech tail */}
                <svg
                  viewBox="0 0 20 15"
                  className="absolute -bottom-[13px] right-4 h-[15px] w-[20px]"
                  aria-hidden="true"
                >
                  <polygon points="1,0 19,0 15,13" fill="#E9F59B" />
                  <polyline points="1,2 15,13 19,2" fill="none" stroke="#111111" strokeWidth="2.1" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            {/* Pink angled backdrop card (matching the polygon in reference) */}
            <div
              className="absolute bottom-6 left-1/2 h-[225px] w-[220px] -translate-x-[44%] overflow-hidden border-[2.5px] border-ink bg-pink shadow-brutal sm:bottom-8 sm:h-[275px] sm:w-[270px] lg:h-[295px] lg:w-[290px]"
              style={{
                borderRadius: '28px 28px 36px 36px',
                transform: 'translateX(-44%) rotate(-6deg)',
              }}
            >
              {/* Soft inner highlight */}
              <div className="absolute inset-0 bg-gradient-to-tr from-pink via-[#F7AEE9] to-[#FBD1F3]" />
            </div>

            {/* Portrait frame floating slightly out of the pink backdrop */}
            <div
              className="absolute bottom-8 left-1/2 z-10 h-[250px] w-[205px] -translate-x-[44%] overflow-hidden border-[2.5px] border-ink bg-paper sm:bottom-10 sm:h-[305px] sm:w-[250px] lg:h-[325px] lg:w-[268px]"
              style={{
                borderRadius: '110px 110px 26px 26px',
              }}
            >
              {!imgFailed ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top grayscale contrast-110"
                />
              ) : (
                <PortraitPlaceholder />
              )}
            </div>

            {/* Bottom-left lilac circle badge */}
            <div
              className="absolute bottom-14 left-4 z-20 flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-lilac shadow-brutal-sm sm:bottom-16 sm:left-6 sm:h-14 sm:w-14"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="#111111" className="h-6 w-6">
                <path d="M5 3h14v6h-7l7 6v6l-7-6v6H5V9h7V3H5z" />
              </svg>
            </div>

            {/* Small pink triangle accent on top-right edge */}
            <svg
              viewBox="0 0 36 36"
              className="absolute right-0 top-[46%] z-20 h-7 w-7 rotate-12 sm:h-8 sm:w-8"
              aria-hidden="true"
            >
              <polygon points="18,4 32,30 4,30" fill="#F49BE4" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>

            {/* Bottom-right lime starburst */}
            <svg
              viewBox="0 0 100 100"
              className="absolute bottom-0 right-1 z-20 h-[72px] w-[72px] sm:h-[88px] sm:w-[88px]"
              aria-hidden="true"
            >
              <polygon
                points="50,2 58,28 84,12 69,36 96,42 70,54 88,78 60,67 52,96 42,68 16,84 30,58 4,48 31,40 16,14 42,30"
                fill="#E9F59B"
                stroke="#111111"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
