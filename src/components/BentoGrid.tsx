import Section from './ui/Section'
import Container from './ui/Container'
import Eyebrow from './ui/Eyebrow'
import TemplateCard from './TemplateCard'
import { templates } from '../data/templates'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function BentoGrid() {
  const ref = useScrollReveal<HTMLDivElement>({ selector: '.surface-card', stagger: 0.08, y: 40 })

  return (
    <Section id="templates">
      <Container>
        <div className="mb-14 flex flex-col gap-4">
          <Eyebrow>The library</Eyebrow>
          <h2 className="text-h1 max-w-2xl text-text-primary">8 templates, zero filler.</h2>
          <p className="text-body max-w-xl text-text-secondary">
            Each one built for a different use case, none of them built to look the same.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-12 gap-6">
          {templates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
