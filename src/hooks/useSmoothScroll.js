import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

// Register ScrollTrigger once for the whole app
gsap.registerPlugin(ScrollTrigger)

// Connects Lenis smooth scrolling to GSAP's ticker and ScrollTrigger
export function useSmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    // Share one animation loop between Lenis and GSAP
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Smooth-scroll in-page anchor links like #about or #projects
    const handleAnchorClick = (event) => {
      if (!(event.target instanceof Element)) return
      const link = event.target.closest('a[href^="#"]')
      if (!link) return

      const href = link.getAttribute('href')
      if (!href || href === '#') return

      const target = document.querySelector(href)
      if (!target) return

      event.preventDefault()
      lenis.scrollTo(target, { offset: -60 })
    }

    document.addEventListener('click', handleAnchorClick)

    const handleLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', handleLoad)

    // Refresh once more after fonts/images settle
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 800)

    return () => {
      window.clearTimeout(refreshTimer)
      window.removeEventListener('load', handleLoad)
      document.removeEventListener('click', handleAnchorClick)
      gsap.ticker.remove(tick)
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
    }
  }, [])
}
