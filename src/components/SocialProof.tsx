import Section from './ui/Section'
import Container from './ui/Container'
import Eyebrow from './ui/Eyebrow'
import { testimonials } from '../data/testimonials'
import { useScrollReveal } from '../hooks/useScrollReveal'

const stats = [
  { value: '2,400+', label: 'templates shipped' },
  { value: '8', label: 'production-ready systems' },
  { value: '4.9/5', label: 'average buyer rating' },
]

export default function SocialProof() {
  const ref = useScrollReveal<HTMLDivElement>({ selector: '.testimonial-card', stagger: 0.06, y: 32 })

  return (
    <Section className="border-t border-border">
      <Container>
        <div className="mb-16 grid grid-cols-1 gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div className="flex flex-col gap-4">
            <Eyebrow>Social proof</Eyebrow>
            <h2 className="text-h1 max-w-2xl text-text-primary">People who stopped scrolling.</h2>
          </div>
          <div className="flex gap-10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span className="text-h2 font-display italic text-lime">{s.value}</span>
                <span className="text-mono-sm text-text-tertiary">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div ref={ref} className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
          {testimonials.map((t) => (
            <figure key={t.id} className="testimonial-card surface-card flex flex-col gap-6 p-7">
              <blockquote className="text-body text-text-primary">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="flex flex-col gap-0.5">
                <span className="text-body font-medium text-text-primary">{t.name}</span>
                <span className="text-mono-sm text-text-tertiary">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  )
}
