import Section from './ui/Section'
import Container from './ui/Container'
import Eyebrow from './ui/Eyebrow'
import { steps } from '../data/steps'
import { useScrollReveal } from '../hooks/useScrollReveal'
import type { Step } from '../types'

function StepRow({ step, index }: { step: Step; index: number }) {
  const ref = useScrollReveal<HTMLDivElement>({ y: 48 })
  const reversed = index % 2 === 1

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16 ${
        reversed ? 'md:[&>*:first-child]:order-2' : ''
      }`}
    >
      <div className="flex flex-col gap-5 md:sticky md:top-32 md:self-start">
        <span className="text-mono-sm text-lime">{step.number}</span>
        <h3 className="text-h2 text-text-primary">{step.title}</h3>
        <p className="text-body max-w-md text-text-secondary">{step.body}</p>
      </div>
      <div className="surface-card aspect-16/10 overflow-hidden">
        <img
          src={step.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <Section id="how-it-works" className="border-t border-border">
      <Container className="flex flex-col gap-20 md:gap-28">
        <div className="flex flex-col gap-4">
          <Eyebrow>The method</Eyebrow>
          <h2 className="text-h1 max-w-2xl text-text-primary">How it works.</h2>
        </div>

        {steps.map((step, i) => (
          <StepRow key={step.id} step={step} index={i} />
        ))}
      </Container>
    </Section>
  )
}
