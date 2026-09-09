import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'

interface LoaderProps {
  onComplete: () => void
}

export default function Loader({ onComplete }: LoaderProps) {
  const [visible, setVisible] = useState(true)
  const prefersReducedMotion = usePrefersReducedMotion()
  useBodyScrollLock(visible)

  useEffect(() => {
    const holdMs = prefersReducedMotion ? 200 : 3000
    const timer = window.setTimeout(() => setVisible(false), holdMs)
    return () => window.clearTimeout(timer)
  }, [prefersReducedMotion])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading HYLIOX"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative flex flex-col items-center gap-6">
            <svg
              width="56"
              height="56"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 7v18M22 7v18M10 16h12"
                stroke="#D4FF4F"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
            <div className="relative overflow-hidden">
              <span className="text-mono-sm tracking-[0.4em] uppercase text-text-tertiary">
                Hyliox
              </span>
              <span
                className="absolute inset-0 text-mono-sm tracking-[0.4em] uppercase bg-clip-text text-transparent bg-[linear-gradient(90deg,transparent_0%,#D4FF4F_50%,transparent_100%)] bg-[length:200%_100%] animate-shimmer"
                aria-hidden="true"
              >
                Hyliox
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
