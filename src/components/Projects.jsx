import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/portfolioData'
import ScrambleText from './ScrambleText'

// Load optional project cover images from src/assets/projects/
const projectCoverModules = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
})

function getProjectCover(projectId) {
  for (const [path, src] of Object.entries(projectCoverModules)) {
    const fileName = path.split('/').pop()?.split('.')[0]
    if (fileName === projectId) return src
  }
  return ''
}

function ProjectCard({ project }) {
  const coverSrc = getProjectCover(project.id)

  return (
    <article
      data-cursor="hot"
      className="group flex w-full shrink-0 flex-col border border-bone/10 bg-panel/60 md:w-[min(560px,42vw)] motion-reduce:md:w-full"
    >
      {/* Cover media or HUD grid placeholder */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-bone/10 bg-ink md:aspect-[16/8]">
        {coverSrc ? (
          <img
            src={coverSrc}
            alt={project.title}
            className="h-full w-full object-cover opacity-80 grayscale transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0"
          />
        ) : (
          <div className="hud-grid flex h-full w-full items-center justify-center font-mono text-xs uppercase tracking-[0.25em] text-dim">
            {project.id}
          </div>
        )}

        <span className="pointer-events-none absolute left-3 top-3 bg-ink/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-signal">
          {project.number} / {project.year}
        </span>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-bold tracking-tight text-bone md:text-[1.75rem]">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-bone/70 md:text-base">
          {project.description}
        </p>

        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-dim">
          {project.tags.map((tag) => (
            <li key={tag}>#{tag}</li>
          ))}
        </ul>

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-signal px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-bone"
              >
                Live ↗
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center border border-bone/30 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-bone transition-colors hover:border-signal hover:text-signal"
              >
                Code ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

// Selected work section with pinned horizontal scroll on desktop and stacked cards on mobile
export default function Projects() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const progressRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const progressBar = progressRef.current
    if (!section || !track) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80)

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBar) {
              gsap.set(progressBar, { scaleX: self.progress })
            }
          },
        },
      })
    })

    ScrollTrigger.refresh()

    return () => mm.revert()
  }, [])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full overflow-hidden py-24 md:flex md:h-screen md:flex-col md:justify-center md:pb-6 md:pt-20 motion-reduce:md:block motion-reduce:md:h-auto motion-reduce:md:py-28"
    >
      {/* Header row */}
      <div className="mx-auto mb-8 flex w-full max-w-[1440px] items-end justify-between gap-6 px-5 md:mb-4 md:px-10">
        <div>
          <ScrambleText
            text="02 / Selected work"
            as="p"
            className="mb-1.5 font-mono text-xs uppercase tracking-[0.3em] text-signal"
          />
          <h2 className="text-[clamp(2.4rem,5vw,5rem)] font-bold leading-none tracking-[-0.03em] text-bone">
            Projects
          </h2>
        </div>

        <p className="hidden font-mono text-xs uppercase tracking-[0.2em] text-dim md:block motion-reduce:md:hidden">
          {projects.length} projects · scroll →
        </p>
      </div>

      {/* Card track (vertical stack on mobile, pinned horizontal row on md+, 2-col grid under reduced motion) */}
      <div
        ref={trackRef}
        className="flex flex-col gap-6 px-5 md:w-max md:flex-row md:gap-8 md:px-10 motion-reduce:md:mx-auto motion-reduce:md:grid motion-reduce:md:w-full motion-reduce:md:max-w-[1440px] motion-reduce:md:grid-cols-2"
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Desktop horizontal scroll progress bar */}
      <div className="mx-auto mt-4 hidden w-full max-w-[1440px] px-5 md:block md:px-10 motion-reduce:md:hidden">
        <div className="h-px w-full bg-bone/10">
          <div ref={progressRef} className="h-full origin-left scale-x-0 bg-signal" />
        </div>
      </div>
    </section>
  )
}
