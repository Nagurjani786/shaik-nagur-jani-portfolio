import {
  academy,
  footerContent,
  navLinks,
  personalInfo,
  socialLinks,
} from '../data/portfolioData'

const CURRENT_YEAR = new Date().getFullYear()

// Site footer with navigation, external profiles, brand watermark, and TAP Academy credit
export default function Footer() {
  const socials = [
    { label: 'GitHub', href: socialLinks.github },
    { label: 'LinkedIn', href: socialLinks.linkedin },
    { label: 'Instagram', href: socialLinks.instagram },
  ].filter((item) => Boolean(item.href))

  return (
    <footer className="w-full overflow-hidden border-t border-bone/10 px-5 pb-8 pt-16 md:px-10">
      <div className="mx-auto max-w-[1440px]">
        {/* Three-column footer directory */}
        <div className="mb-14 grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-signal">
              Navigate
            </h2>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-bone/75 transition-colors hover:text-signal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-signal">
              Elsewhere
            </h2>
            <ul className="space-y-2.5">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-bone/75 transition-colors hover:text-signal"
                  >
                    {item.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:text-right">
            <h2 className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-signal">
              Say hello
            </h2>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-block break-all text-sm text-bone/75 transition-colors hover:text-signal"
            >
              {personalInfo.email}
            </a>
            <p className="mt-2 font-mono text-xs text-dim">
              {personalInfo.city}
            </p>
          </div>
        </div>

        {/* Oversized brand watermark */}
        <div aria-hidden="true" className="my-8 flex select-none justify-center overflow-hidden">
          <span className="whitespace-nowrap text-[13.5vw] font-bold uppercase leading-none tracking-[-0.05em] text-bone/[0.07]">
            {personalInfo.brandName}
          </span>
        </div>

        {/* Legal and academy credit row */}
        <div className="flex flex-col gap-3 border-t border-bone/10 pt-6 font-mono text-[11px] uppercase tracking-[0.15em] text-dim md:flex-row md:items-center md:justify-between">
          <p>
            © {CURRENT_YEAR} {personalInfo.name} · {footerContent.tagline}
          </p>
          <p>
            Trained at{' '}
            <a
              href={academy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-signal"
            >
              {academy.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
