import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experience } from '../data/portfolioData'
import ScrambleText from './ScrambleText'

// Journey timeline section with scroll-filled progress line and node activation
export default function Journey() {
  const sectionRef = useRef(null)
  const listRef = useRef(null)
  const fillRef = useRef(null)
  const itemRefs = useRef([])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      itemRefs.current.forEach((item) => item?.classList.add('is-on'))
      return
    }

    const ctx = gsap.context(() => {
      if (fillRef.current && listRef.current) {
        gsap.fromTo(
          fillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: listRef.current,
              start: 'top 70%',
              end: 'bottom 60%',
              scrub: true,
            },
          },
        )
      }

      itemRefs.current.forEach((item) => {
        if (!item) return

        // Light up each timeline square node when the scroll fill reaches it
        ScrollTrigger.create({
          trigger: item,
          start: 'top 65%',
          onEnter: () => item.classList.add('is-on'),
          onLeaveBack: () => item.classList.remove('is-on'),
        })

        // One-time horizontal slide + fade entrance
        gsap.fromTo(
          item,
          { opacity: 0, x: 30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              once: true,
            },
          },
        )
      })

      ScrollTrigger.refresh()
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="w-full px-5 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* Left column: Sticky heading */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ScrambleText
            text="03 / Journey"
            as="p"
            className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-signal"
          />
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-bone">
            Where I&apos;ve been learning and building.
          </h2>
        </div>

        {/* Right column: Ordered timeline with scroll-scrubbed signal line */}
        <ol ref={listRef} className="relative space-y-12 pl-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-[7px] top-2 w-px bg-bone/15"
          />
          <div
            ref={fillRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-[7px] top-2 w-px origin-top bg-signal"
          />

          {experience.map((item, index) => (
            <li
              key={`${item.period}-${item.org}`}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              className="relative [&.is-on_.node]:scale-100 [&.is-on_.node]:bg-signal"
            >
              <span
                aria-hidden="true"
                className="node absolute -left-10 top-1.5 h-[15px] w-[15px] scale-75 border border-signal bg-ink transition-all duration-300"
              />

              <p className="font-mono text-xs uppercase tracking-[0.25em] text-dim">
                {item.period}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-bone md:text-3xl">
                {item.role}
              </h3>
              <p className="mt-1 font-mono text-sm text-signal">
                {item.org}
              </p>
              <p className="mt-3 max-w-xl leading-relaxed text-bone/70">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
