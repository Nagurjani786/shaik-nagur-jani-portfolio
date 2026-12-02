import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// Interactive Three.js "signal core" centerpiece for the Hero section
export default function HeroScene() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const width = container.clientWidth || 1
    const height = container.clientHeight || 1

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.z = 7

    const group = new THREE.Group()
    scene.add(group)

    // 1. Outer wireframe shell
    const shellBaseGeo = new THREE.IcosahedronGeometry(1.9, 1)
    const shellGeo = new THREE.EdgesGeometry(shellBaseGeo)
    shellBaseGeo.dispose()
    const shellMat = new THREE.LineBasicMaterial({
      color: 0xff5b1f,
      transparent: true,
      opacity: prefersReduced ? 0.9 : 0,
    })
    const shell = new THREE.LineSegments(shellGeo, shellMat)
    group.add(shell)

    // 2. Inner point cloud core
    const coreGeo = new THREE.IcosahedronGeometry(1.15, 4)
    const coreMat = new THREE.PointsMaterial({
      color: 0xe8e6df,
      size: 0.025,
      transparent: true,
      opacity: 0.8,
    })
    const core = new THREE.Points(coreGeo, coreMat)
    group.add(core)

    // 3. Tilted orbit ring
    const orbitCurve = new THREE.EllipseCurve(0, 0, 2.7, 2.7, 0, Math.PI * 2, false, 0)
    const ringGeo = new THREE.BufferGeometry().setFromPoints(orbitCurve.getPoints(128))
    const ringMat = new THREE.LineBasicMaterial({
      color: 0xe8e6df,
      transparent: true,
      opacity: 0.18,
    })
    const ring = new THREE.LineLoop(ringGeo, ringMat)
    ring.rotation.x = Math.PI / 2.4
    group.add(ring)

    // Materialise intro initial state
    group.scale.setScalar(prefersReduced ? 1 : 0.6)

    let targetTiltX = 0
    let targetTiltY = 0
    let dragSpinX = 0
    let dragSpinY = 0
    let autoSpinY = 0
    let isDragging = false
    let lastX = 0
    let lastY = 0
    let isVisible = true
    let rafId = 0

    const startTime = performance.now()

    const handlePointerDown = (event) => {
      isDragging = true
      lastX = event.clientX
      lastY = event.clientY
    }

    const handlePointerMove = (event) => {
      const normX = (event.clientX / window.innerWidth) * 2 - 1
      const normY = (event.clientY / window.innerHeight) * 2 - 1
      targetTiltY = normX * 0.4
      targetTiltX = normY * 0.25

      if (isDragging) {
        dragSpinY += (event.clientX - lastX) * 0.01
        dragSpinX += (event.clientY - lastY) * 0.01
        lastX = event.clientX
        lastY = event.clientY
      }
    }

    const handlePointerUp = () => {
      isDragging = false
    }

    const handleResize = () => {
      const nextWidth = container.clientWidth || 1
      const nextHeight = container.clientHeight || 1
      camera.aspect = nextWidth / nextHeight
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(nextWidth, nextHeight)
    }

    const animate = (now) => {
      if (!isVisible) {
        rafId = 0
        return
      }

      const elapsedSec = (now - startTime) / 1000

      if (!prefersReduced) {
        // Ease-out materialise intro over ~1 second
        if (elapsedSec < 1) {
          const progress = Math.min(elapsedSec, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          group.scale.setScalar(0.6 + 0.4 * eased)
          shellMat.opacity = 0.9 * eased
        } else {
          group.scale.setScalar(1)
          shellMat.opacity = 0.9
        }

        autoSpinY += 0.0025
        core.rotation.y = -elapsedSec * 0.15
      }

      const desiredX = targetTiltX + dragSpinX
      const desiredY = targetTiltY + dragSpinY + autoSpinY
      group.rotation.x += (desiredX - group.rotation.x) * 0.06
      group.rotation.y += (desiredY - group.rotation.y) * 0.06

      renderer.render(scene, camera)
      rafId = window.requestAnimationFrame(animate)
    }

    const startLoop = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate)
      }
    }

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        isVisible = Boolean(entry?.isIntersecting)
        if (isVisible) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.05 },
    )
    observer.observe(container)

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    renderer.domElement.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerUp)
    window.addEventListener('resize', handleResize)

    startLoop()

    return () => {
      stopLoop()
      observer.disconnect()
      resizeObserver.disconnect()
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
      window.removeEventListener('resize', handleResize)

      shellGeo.dispose()
      shellMat.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()

      renderer.dispose()
      renderer.forceContextLoss()

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive 3D shape — drag to rotate"
      data-cursor="hot"
      className="h-full w-full touch-pan-y cursor-grab active:cursor-grabbing"
    />
  )
}
