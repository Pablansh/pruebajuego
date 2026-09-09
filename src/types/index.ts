export interface Template {
  id: string
  title: string
  subtitle: string
  category: string
  featured?: boolean
  span: 'small' | 'medium' | 'large'
  accentImage: string
}

export interface Step {
  id: string
  number: string
  title: string
  body: string
  image: string
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
}

export interface PricingFeature {
  label: string
  included: boolean
}

export interface PricingTier {
  id: string
  eyebrow: string
  name: string
  price: string
  priceNote: string
  description: string
  features: PricingFeature[]
  cta: string
  highlighted?: boolean
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}
