import { useState } from 'react'
import SectionHeading from './SectionHeading'
import { contact, profile } from '../data/portfolioData'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for restricted clipboard contexts
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="border-b-2 border-ink bg-cream">
      <SectionHeading label="Get in touch" title="Let's build something together" />

      <div className="grid grid-cols-1 divide-y-2 divide-ink lg:grid-cols-2 lg:divide-x-2 lg:divide-y-0">
        {/* Left: Direct mail + social links */}
        <div className="flex flex-col justify-between bg-paper px-5 py-8 sm:px-8 lg:px-14 lg:py-11">
          <div>
            <p className="mb-6 text-[0.98rem] leading-[1.75] text-muted">{contact.intro}</p>

            <div className="space-y-3">
              <div className="flex items-stretch gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5 border-2 border-ink bg-cream px-4 py-3.5 text-sm font-medium text-ink shadow-brutal-sm transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-lime hover:shadow-none"
                >
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center border-2 border-ink bg-lime text-base">
                    ✉
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                      Email
                    </span>
                    <span className="block truncate font-display text-[0.98rem] font-medium">
                      {contact.email}
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`brutal-btn flex-shrink-0 px-4 text-xs font-semibold uppercase tracking-[0.05em] ${
                    copied ? 'bg-mint' : 'bg-paper hover:bg-lime'
                  }`}
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 border-2 border-ink bg-cream px-4 py-3.5 text-sm font-medium text-ink shadow-brutal-sm transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-lilac hover:shadow-none"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center border-2 border-ink bg-lilac font-display text-sm font-bold">
                  in
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                    LinkedIn
                  </span>
                  <span className="block font-display text-[0.98rem] font-medium">
                    Anand Maurya
                  </span>
                </span>
              </a>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 border-2 border-ink bg-cream px-4 py-3.5 text-sm font-medium text-ink shadow-brutal-sm transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-mint hover:shadow-none"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center border-2 border-ink bg-mint font-mono text-xs font-bold">
                  GH
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                    GitHub
                  </span>
                  <span className="block font-display text-[0.98rem] font-medium">
                    {contact.githubHandle}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Availability card + primary email CTA */}
        <div className="flex items-center bg-cream px-5 py-8 sm:px-8 lg:px-14 lg:py-11">
          <div className="w-full border-2 border-ink bg-lilac-soft p-7 shadow-brutal sm:p-8">
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink/75">
              Direct Mail Only
            </p>
            <h3 className="mb-2 font-display text-[1.55rem] font-semibold leading-tight text-ink">
              Currently Available
            </h3>
            <p className="mb-5 text-sm leading-relaxed text-ink/80">
              Actively seeking SDE internship opportunities. Have a role, project idea, or question? Reach out directly via email.
            </p>

            <div className="mb-6 flex flex-wrap gap-2">
              {contact.badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-block border-[1.5px] border-ink bg-paper px-3 py-1 font-mono text-[11px] font-medium text-ink"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${contact.email}`}
                className="brutal-btn flex-1 bg-lime px-5 py-3 text-sm font-semibold"
              >
                <span>Email Me</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={profile.resumePath}
                download={profile.resumeDownloadName}
                className="brutal-btn flex-1 bg-paper px-5 py-3 text-sm font-semibold hover:bg-pink"
              >
                <span>Download Resume</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
