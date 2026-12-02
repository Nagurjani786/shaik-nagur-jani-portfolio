import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { aboutContent, academy, personalInfo, skillGroups } from '../data/portfolioData'
import ScrambleText from './ScrambleText'

// Load optional portrait asset if present in src/assets/about/
const portraitModules = import.meta.glob('../assets/about/about-portrait.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})
const portraitSrc = Object.values(portraitModules)[0] || ''

// About section with grayscale HUD portrait, count-up stats, and skill modules
export default function About() {
  const sectionRef = useRef(null)
  const statsRef = useRef(null)
  const statValueRefs = useRef([])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      // Staggered reveal for left portrait and right text/stats/skills
      gsap.fromTo(
        '[data-about="reveal"]',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        },
      )

      // Count-up animation for each stat value when the stats row scrolls in
      aboutContent.stats.forEach((stat, index) => {
        const valueEl = statValueRefs.current[index]
        if (!valueEl) return

        const counter = { current: 0 }
        valueEl.textContent = '0'

        gsap.to(counter, {
          current: stat.value,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%',
            once: true,
          },
          onUpdate: () => {
            valueEl.textContent = String(Math.round(counter.current))
          },
        })
      })

      ScrollTrigger.refresh()
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full px-5 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <ScrambleText
          text={aboutContent.label}
          as="p"
          className="mb-10 font-mono text-xs uppercase tracking-[0.3em] text-signal"
        />

        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Left column: HUD-framed portrait */}
          <div data-about="reveal">
            <div className="hud-frame relative aspect-[4/5] w-full max-w-[420px] overflow-hidden border border-bone/10 bg-panel">
              {portraitSrc ? (
                <>
                  <img
                    src={portraitSrc}
                    alt={`${personalInfo.name} — Software Development Engineer, Java Full Stack Software Engineer, Associate Java Software Engineer, Backend Development Engineer, ${academy.name} student`}
                    className="h-full w-full object-cover grayscale contrast-125"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-signal opacity-25 mix-blend-multiply"
                  />
                </>
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 text-center font-mono text-xs uppercase tracking-[0.2em] text-dim">
                  Portrait placeholder — add src/assets/about/about-portrait.png
                </div>
              )}

              <span className="pointer-events-none absolute bottom-3 left-3.5 bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-bone/80">
                ID · {personalInfo.brandName}
              </span>
            </div>
          </div>

          {/* Right column: Heading, bio, count-up stats, and skill modules */}
          <div className="min-w-0 space-y-10">
            <h2
              data-about="reveal"
              className="text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-bone"
            >
              {aboutContent.heading}
            </h2>

            <p
              data-about="reveal"
              className="max-w-2xl text-lg leading-relaxed text-bone/75 md:text-xl"
            >
              {aboutContent.paragraph}
            </p>

            <dl
              ref={statsRef}
              data-about="reveal"
              className="grid grid-cols-3 gap-6 border-y border-bone/10 py-8"
            >
              {aboutContent.stats.map((stat, index) => (
                <div key={stat.label} className="min-w-0">
                  <dd className="text-4xl font-bold tracking-tight text-bone md:text-6xl">
                    <span
                      ref={(el) => {
                        statValueRefs.current[index] = el
                      }}
                      className="tabular-nums"
                    >
                      {stat.value}
                    </span>
                    {stat.suffix && <span className="text-signal">{stat.suffix}</span>}
                  </dd>
                  <dt className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-dim md:text-xs">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>

            <div
              data-about="reveal"
              className="grid gap-px border border-bone/10 bg-bone/10 sm:grid-cols-2"
            >
              {skillGroups.map((group, index) => (
                <div
                  key={group.title}
                  className="bg-ink p-6 transition-colors duration-200 hover:bg-panel"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-signal">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[11px] text-dim">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="border border-bone/15 px-2.5 py-1 font-mono text-xs text-bone/85"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
