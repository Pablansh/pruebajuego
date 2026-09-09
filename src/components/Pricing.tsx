import Section from './ui/Section'
import Container from './ui/Container'
import Eyebrow from './ui/Eyebrow'
import { Button } from './ui/Button'
import { pricingTiers } from '../data/pricing'
import { useScrollReveal } from '../hooks/useScrollReveal'

function Check({ included }: { included: boolean }) {
  if (included) {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="shrink-0 text-lime">
        <path d="M4 9.5l3 3 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="shrink-0 text-text-tertiary">
      <path d="M5 5l8 8M13 5l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export default function Pricing() {
  const ref = useScrollReveal<HTMLDivElement>({ selector: '.pricing-card', stagger: 0.08, y: 32 })

  return (
    <Section id="pricing" className="border-t border-border">
      <Container>
        <div className="mb-14 flex flex-col gap-4">
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="text-h1 max-w-2xl text-text-primary">Pick a tier, not a plan.</h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className={`pricing-card surface-card flex flex-col gap-7 p-8 ${
                tier.highlighted
                  ? 'border-lime/50 shadow-[0_0_0_1px_rgba(212,255,79,0.16),0_32px_80px_-32px_rgba(212,255,79,0.3)] md:-translate-y-3'
                  : ''
              }`}
            >
              <div className="flex flex-col gap-3">
                <span className="text-mono-sm uppercase tracking-[0.15em] text-text-tertiary">{tier.eyebrow}</span>
                <h3 className="text-h2 text-text-primary">{tier.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-h1 font-display italic text-lime">{tier.price}</span>
                  <span className="text-mono-sm text-text-tertiary">/ {tier.priceNote}</span>
                </div>
                <p className="text-body text-text-secondary">{tier.description}</p>
              </div>

              <ul className="flex flex-col gap-3">
                {tier.features.map((f) => (
                  <li key={f.label} className="flex items-center gap-3 text-body">
                    <Check included={f.included} />
                    <span className={f.included ? 'text-text-primary' : 'text-text-tertiary'}>{f.label}</span>
                  </li>
                ))}
              </ul>

              <Button variant={tier.highlighted ? 'primary' : 'ghost'} className="mt-auto w-full">
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-mono-sm text-text-tertiary">All prices one-shot, no subscription.</p>
      </Container>
    </Section>
  )
}
