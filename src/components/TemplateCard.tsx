import { motion } from 'framer-motion'
import type { Template } from '../types'

const spanClasses: Record<Template['span'], string> = {
  large: 'md:col-span-8',
  medium: 'md:col-span-6',
  small: 'md:col-span-4',
}

export default function TemplateCard({ template }: { template: Template }) {
  return (
    <motion.article
      className={`group surface-card col-span-12 flex flex-col overflow-hidden ${spanClasses[template.span]} ${
        template.featured ? 'border-lime/40 shadow-[0_0_0_1px_rgba(212,255,79,0.12),0_24px_60px_-24px_rgba(212,255,79,0.25)]' : ''
      }`}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      <a href={`#template-${template.id}`} className="flex h-full flex-col focus-visible:outline-none">
        <div className="relative aspect-16/10 w-full overflow-hidden border-b border-border">
          <img
            src={template.accentImage}
            alt={`${template.title} template preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.04]"
          />
          {template.featured && (
            <span className="absolute left-4 top-4 rounded-full bg-lime px-3 py-1 text-mono-sm font-medium text-obsidian">
              Featured
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1.5 p-6">
          <span className="text-mono-sm uppercase tracking-[0.15em] text-text-tertiary">{template.category}</span>
          <h3 className="text-h3 text-text-primary">{template.title}</h3>
          <p className="text-body text-text-secondary">{template.subtitle}</p>
        </div>
      </a>
    </motion.article>
  )
}
