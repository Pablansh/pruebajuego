import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

interface RevealOptions {
  y?: number
  opacity?: number
  duration?: number
  stagger?: number
  ease?: string
  /** re-run the query on this selector inside the container instead of animating the container itself */
  selector?: string
  start?: string
}

/**
 * Reveals children on scroll using GSAP ScrollTrigger.
 * No-ops entirely when the user prefers reduced motion.
 */
export function useScrollReveal<T extends HTMLElement>(options: RevealOptions = {}) {
  const ref = useRef<T | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion) return

    const targets = options.selector ? el.querySelectorAll(options.selector) : el

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y: options.y ?? 32, opacity: options.opacity ?? 0 },
        {
          y: 0,
          opacity: 1,
          duration: options.duration ?? 0.9,
          ease: options.ease ?? 'power3.out',
          stagger: options.stagger ?? 0,
          scrollTrigger: {
            trigger: el,
            start: options.start ?? 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, el)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion])

  return ref
}

export function refreshScrollTriggers() {
  ScrollTrigger.refresh()
}
