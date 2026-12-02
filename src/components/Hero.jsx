import { Suspense, lazy, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { heroContent, personalInfo } from '../data/portfolioData'
import ScrambleText from './ScrambleText'

// Load the 3D scene lazily so Three.js stays in its own bundle chunk
const HeroScene = lazy(() => import('./HeroScene'))

// Hero section with split typographic display, interactive 3D core, and availability strip
export default function Hero() {
  const sectionRef = useRef(null)
  const dividerRef = useRef(null)

  const nameParts = personalInfo.name.trim().split(/\s+/)
  const firstWord = nameParts[0] || ''
  const restWords = nameParts.slice(1).join(' ')

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero="fade"]',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.12,
          delay: 0.3,
        },
      )

      if (dividerRef.current) {
        gsap.fromTo(
          dividerRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: 'power3.inOut',
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hud-grid flex min-h-screen flex-col justify-between overflow-hidden px-5 pb-10 pt-24 md:px-10"
    >
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left column: Eyebrow, name headline, divider, intro, and CTAs */}
        <div className="min-w-0">
          <p
            data-hero="fade"
            className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-signal"
          >
            {heroContent.eyebrow}
          </p>

          <h1 className="text-[clamp(3.2rem,11vw,9.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em]">
            <span className="block text-bone">
              <ScrambleText text={firstWord} trigger="mount" delay={200} />
            </span>
            {restWords && (
              <span className="block text-transparent [-webkit-text-stroke:1.5px_#e8e6df]">
                <ScrambleText text={restWords} trigger="mount" delay={500} />
              </span>
            )}
          </h1>

          <div
            ref={dividerRef}
            className="my-7 h-px max-w-xl origin-left bg-bone/25"
            aria-hidden="true"
          />

          <div data-hero="fade" className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-dim">
              {personalInfo.role}
            </p>
            <p className="max-w-xl text-lg text-bone/85 md:text-xl">
              {heroContent.intro}
            </p>
          </div>

          <div data-hero="fade" className="mt-8 flex flex-wrap gap-4">
            <a
              href={heroContent.ctaPrimary.href}
              className="group inline-flex items-center gap-3 bg-signal px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-bone"
            >
              <span>{heroContent.ctaPrimary.label}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>

            <a
              href={heroContent.ctaSecondary.href}
              className="inline-flex items-center border border-bone/30 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-bone transition-colors hover:border-signal hover:text-signal"
            >
              {heroContent.ctaSecondary.label}
            </a>
          </div>
        </div>

        {/* Right column: HUD frame hosting lazy 3D Three.js core */}
        <div
          data-hero="fade"
          className="hud-frame relative h-[48vh] min-h-[320px] border border-bone/10 bg-panel/40 lg:h-[70vh]"
        >
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>

          <span className="pointer-events-none absolute left-4 top-3.5 font-mono text-[10px] uppercase tracking-[0.25em] text-dim">
            core.view — drag to rotate
          </span>

          <span className="pointer-events-none absolute bottom-3.5 right-4 font-mono text-[10px] uppercase tracking-[0.25em] text-dim">
            {personalInfo.city}
          </span>
        </div>
      </div>

      {/* Bottom status strip */}
      <div
        data-hero="fade"
        className="mx-auto mt-10 flex w-full max-w-[1440px] items-center justify-between gap-4 border-t border-bone/10 pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-dim"
      >
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
          <span>{personalInfo.availability}</span>
        </div>
        <span className="hidden shrink-0 sm:inline">Scroll ↓</span>
      </div>
    </section>
  )
}
