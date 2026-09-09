import { useState } from 'react'
import Section from './ui/Section'
import Eyebrow from './ui/Eyebrow'
import { faqItems } from '../data/faq'
import type { FaqItem } from '../types'

function FaqRow({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  return (
    <div
      className={`border-l-2 pl-6 transition-colors duration-300 ${open ? 'border-lime' : 'border-transparent'}`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`${item.id}-panel`}
        id={`${item.id}-trigger`}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="text-body font-medium text-text-primary sm:text-lg">{item.question}</span>
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border-strong text-text-secondary transition-transform duration-300 ${
            open ? 'rotate-45 border-lime text-lime' : ''
          }`}
          aria-hidden="true"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
      </button>
      <div
        id={`${item.id}-panel`}
        role="region"
        aria-labelledby={`${item.id}-trigger`}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p
            className={`text-body max-w-2xl pb-6 text-text-secondary transition-opacity duration-300 ${
              open ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null)

  return (
    <Section id="faq" className="border-t border-border">
      <div className="mx-auto w-full max-w-3xl px-6">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="text-h1 text-text-primary">Questions, answered.</h2>
        </div>

        <div className="flex flex-col divide-y divide-border">
          {faqItems.map((item) => (
            <FaqRow
              key={item.id}
              item={item}
              open={openId === item.id}
              onToggle={() => setOpenId((current) => (current === item.id ? null : item.id))}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}
