import { useEffect, useRef, useState } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/'

// Decodes text from random HUD glyphs into the final string once on mount or view
export default function ScrambleText({
  text,
  as: Tag = 'span',
  className = '',
  delay = 0,
  speed = 30,
  trigger = 'view',
}) {
  const containerRef = useRef(null)
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    if (!text) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let timeoutId = null
    let intervalId = null
    let observer = null
    let hasPlayed = false

    const play = () => {
      if (hasPlayed) return
      hasPlayed = true

      timeoutId = window.setTimeout(() => {
        let frame = 0

        intervalId = window.setInterval(() => {
          // Lock one more real character every 2 frames
          const lockedCount = Math.floor(frame / 2)
          let next = ''

          for (let i = 0; i < text.length; i += 1) {
            const char = text[i]
            if (char === ' ') {
              next += ' '
            } else if (i < lockedCount) {
              next += char
            } else {
              next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            }
          }

          setDisplay(next)

          if (lockedCount >= text.length) {
            window.clearInterval(intervalId)
            intervalId = null
            setDisplay(text)
          }

          frame += 1
        }, speed)
      }, delay)
    }

    if (trigger === 'mount') {
      play()
    } else if (containerRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            play()
            observer?.disconnect()
            observer = null
          }
        },
        { threshold: 0.4 },
      )
      observer.observe(containerRef.current)
    }

    return () => {
      if (timeoutId !== null) window.clearTimeout(timeoutId)
      if (intervalId !== null) window.clearInterval(intervalId)
      if (observer) observer.disconnect()
    }
  }, [text, delay, speed, trigger])

  return (
    <Tag ref={containerRef} aria-label={text} className={className}>
      <span aria-hidden="true">{display}</span>
    </Tag>
  )
}
