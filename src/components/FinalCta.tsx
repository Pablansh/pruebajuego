import Section from './ui/Section'
import Container from './ui/Container'
import Eyebrow from './ui/Eyebrow'
import Marquee from './Marquee'
import { Button } from './ui/Button'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function FinalCta() {
  const ref = useScrollReveal<HTMLDivElement>({ y: 32 })

  return (
    <Section className="relative overflow-hidden border-t border-border !pb-0">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-[radial-gradient(ellipse_at_50%_100%,rgba(212,255,79,0.16),transparent_65%)]"
        aria-hidden="true"
      />

      <Container>
        <div ref={ref} className="flex flex-col items-center gap-8 text-center">
          <Eyebrow>Last call</Eyebrow>
          <h2 className="text-display max-w-3xl text-text-primary">
            Ready to ship?
            <br />
            Or still scrolling references?
          </h2>
          <Button variant="primary" onClick={() => document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' })}>
            Browse templates →
          </Button>
        </div>
      </Container>

      <div className="relative mt-20">
        <Marquee text="BUILT WITH AI · NOT BY AI · " />
      </div>
    </Section>
  )
}
