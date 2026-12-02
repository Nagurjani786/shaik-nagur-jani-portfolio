import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Crosshair dot + delayed ring cursor for mouse devices
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!hasFinePointer || prefersReduced) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    document.body.classList.add('has-cursor')
    gsap.set([dot, ring], {
      x: -100,
      y: -100,
      xPercent: -50,
      yPercent: -50,
      opacity: 1,
    })

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' })

    const handlePointerMove = (event) => {
      gsap.set(dot, { x: event.clientX, y: event.clientY })
      ringX(event.clientX)
      ringY(event.clientY)
    }

    const handlePointerOver = (event) => {
      const isHot =
        event.target instanceof Element &&
        Boolean(event.target.closest('a, button, input, textarea, [data-cursor="hot"]'))

      gsap.to(ring, {
        scale: isHot ? 1.8 : 1,
        borderColor: isHot ? '#ff5b1f' : 'rgba(232, 230, 223, 0.6)',
        duration: 0.25,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerover', handlePointerOver)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerover', handlePointerOver)
      gsap.killTweensOf([dot, ring])
      document.body.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[999] h-1.5 w-1.5 rounded-full bg-signal opacity-0"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[999] h-9 w-9 rounded-full border border-bone/60 opacity-0"
      />
    </>
  )
}
