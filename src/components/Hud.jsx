import { useEffect, useMemo, useState } from 'react'
import { heroContent, navLinks, personalInfo } from '../data/portfolioData'

function formatTime(timezone) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).format(new Date())
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 3)
    .toUpperCase()
}

// Fixed top HUD bar with brand badge, rotating status feed, navigation links, and live clock
export default function Hud() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [statusIndex, setStatusIndex] = useState(0)
  const [timeText, setTimeText] = useState(() => formatTime(personalInfo.timezone))

  const initials = useMemo(() => getInitials(personalInfo.brandName), [])
  const statusLines = heroContent.statusLines || []

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    const statusInterval = window.setInterval(() => {
      if (statusLines.length > 1) {
        setStatusIndex((prev) => (prev + 1) % statusLines.length)
      }
    }, 3500)

    const clockInterval = window.setInterval(() => {
      setTimeText(formatTime(personalInfo.timezone))
    }, 1000)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.clearInterval(statusInterval)
      window.clearInterval(clockInterval)
    }
  }, [statusLines.length])

  const showSurface = scrolled || menuOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        showSurface ? 'border-bone/10 bg-ink/80 backdrop-blur-md' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
        {/* Left: Initials badge + brand name */}
        <a
          href="#home"
          aria-label={`${personalInfo.brandName} — Home`}
          className="flex items-center gap-3 text-bone transition-colors hover:text-signal"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-signal font-mono text-xs font-semibold text-signal">
            {initials}
          </span>
          <span className="hidden font-mono text-xs uppercase tracking-[0.2em] sm:inline">
            {personalInfo.brandName}
          </span>
        </a>

        {/* Centre: Live status indicator (lg and up) */}
        <div
          aria-live="polite"
          className="hidden items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-dim lg:flex"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" aria-hidden="true" />
          <span>{statusLines[statusIndex] || ''}</span>
        </div>

        {/* Right: Desktop nav links + live timezone clock */}
        <div className="hidden items-center gap-6 md:flex">
          <nav aria-label="Primary" className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs uppercase tracking-[0.18em] text-bone/70 transition-colors hover:text-signal"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <span
            title={personalInfo.timezone}
            className="font-mono text-xs tabular-nums text-dim"
          >
            {timeText}
          </span>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="hud-mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="font-mono text-xs uppercase tracking-[0.18em] text-bone transition-colors hover:text-signal md:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile dropdown panel */}
      {menuOpen && (
        <div
          id="hud-mobile-menu"
          className="border-t border-bone/10 bg-ink/95 px-5 pb-6 pt-2 backdrop-blur-md md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-bone/10 py-4 text-2xl font-semibold text-bone transition-colors hover:text-signal"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-dim">
            <span>{personalInfo.city}</span>
            <span title={personalInfo.timezone} className="tabular-nums">
              {timeText}
            </span>
          </div>
        </div>
      )}
    </header>
  )
}
