export default function SectionHeading({ label, title, className = '' }) {
  return (
    <div className={`border-b-2 border-ink bg-cream px-5 py-7 sm:px-8 lg:px-14 lg:py-8 ${className}`}>
      <p className="mb-1.5 font-sans text-xs font-medium text-muted sm:text-sm">
        {label}
      </p>
      <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-medium leading-tight tracking-[-0.02em] text-ink">
        {title}
      </h2>
    </div>
  )
}
