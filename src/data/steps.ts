import type { Step } from '../types'
import { thumbUri } from '../lib/placeholder'

export const steps: Step[] = [
  {
    id: 'pick',
    number: '01',
    title: 'Pick a template',
    body: 'Browse 8 templates built for real use cases — SaaS, e-commerce, editorial, portfolio. Every layout ships as clean, semantic markup, not a page builder export.',
    image: thumbUri('step-pick', 'PREVIEW'),
  },
  {
    id: 'prompt',
    number: '02',
    title: 'Drop it into your tool',
    body: 'Each template comes with a structured prompt pack for Cursor, v0, and Lovable. Paste it in, point at your content, and the AI edits inside a system that already looks intentional.',
    image: thumbUri('step-prompt', 'PROMPT PACK'),
  },
  {
    id: 'ship',
    number: '03',
    title: 'Ship without the tells',
    body: 'No generic gradients, no centered-everything layouts, no default shadcn spacing. Just a site that reads like a studio built it — because one did.',
    image: thumbUri('step-ship', 'DEPLOY'),
  },
]
