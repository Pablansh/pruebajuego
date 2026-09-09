import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface Particle {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  o: number
}

/** Subtle floating dust layer, canvas-based. Skips entirely on reduced motion or small screens. */
export default function DustParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return
    if (window.matchMedia('(max-width: 767px)').matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let particles: Particle[] = []
    let raf = 0
    let visible = true

    const setup = () => {
      const rect = canvas.parentElement?.getBoundingClientRect()
      width = rect?.width ?? window.innerWidth
      height = rect?.height ?? window.innerHeight
      canvas.width = width * devicePixelRatio
      canvas.height = height * devicePixelRatio
      ctx.scale(devicePixelRatio, devicePixelRatio)

      const count = Math.min(60, Math.floor((width * height) / 22000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.3,
        vy: -(Math.random() * 0.18 + 0.04),
        vx: (Math.random() - 0.5) * 0.06,
        o: Math.random() * 0.35 + 0.08,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        p.y += p.vy
        p.x += p.vx
        if (p.y < -4) p.y = height + 4
        if (p.x < -4) p.x = width + 4
        if (p.x > width + 4) p.x = -4
        ctx.beginPath()
        ctx.fillStyle = `rgba(250,250,250,${p.o})`
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (visible) raf = requestAnimationFrame(draw)
    }

    const onVisibility = () => {
      visible = document.visibilityState === 'visible'
      if (visible) raf = requestAnimationFrame(draw)
      else cancelAnimationFrame(raf)
    }

    setup()
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', setup)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', setup)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [prefersReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
