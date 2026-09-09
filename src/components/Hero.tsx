import { motion, type Variants } from 'framer-motion'
import HlsBackgroundVideo from './HlsBackgroundVideo'
import DustParticles from './DustParticles'
import Eyebrow from './ui/Eyebrow'
import { Button } from './ui/Button'
import Container from './ui/Container'
import { HERO_VIDEO_SRC, HERO_VIDEO_POSTER } from '../config/media'

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const fade: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 * i, ease: EASE_OUT_EXPO },
  }),
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden">
      <HlsBackgroundVideo src={HERO_VIDEO_SRC} poster={HERO_VIDEO_POSTER} />
      <div className="absolute inset-0 bg-obsidian/50" aria-hidden="true" />
      <DustParticles />

      <Container className="relative z-10 flex flex-col items-center gap-8 text-center">
        <motion.div variants={fade} initial="hidden" animate="show" custom={0}>
          <Eyebrow>Templates · 2026</Eyebrow>
        </motion.div>

        <motion.h1
          variants={fade}
          initial="hidden"
          animate="show"
          custom={1}
          className="text-h1 max-w-4xl font-medium text-text-primary"
        >
          Ship a site that{' '}
          <span className="font-display italic font-normal text-lime">doesn&rsquo;t feel</span>{' '}
          like AI made it.
        </motion.h1>

        <motion.p
          variants={fade}
          initial="hidden"
          animate="show"
          custom={2}
          className="text-body max-w-lg text-text-secondary"
        >
          8 premium templates. Cursor / v0 / Lovable ready.
        </motion.p>

        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-2 flex flex-wrap items-center justify-center gap-4"
        >
          <Button variant="primary" onClick={() => scrollToId('templates')}>
            Browse templates →
          </Button>
          <Button variant="ghost" onClick={() => scrollToId('how-it-works')}>
            See the method
          </Button>
        </motion.div>
      </Container>

      <div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-text-tertiary sm:flex"
        aria-hidden="true"
      >
        <span className="text-mono-sm tracking-[0.3em] uppercase">Scroll</span>
        <span className="h-10 w-px animate-pulse bg-border-strong" />
      </div>
    </section>
  )
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
