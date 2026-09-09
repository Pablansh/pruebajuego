import { useEffect, useState } from 'react'
import Container from './ui/Container'
import { ButtonLink } from './ui/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'glass border-b border-border' : 'bg-transparent'
      }`}
    >
      <Container className="flex items-center justify-between py-4">
        <a href="#" className="flex items-center gap-2 focus-visible:outline-none">
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M10 7v18M22 7v18M10 16h12" stroke="#D4FF4F" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
          <span className="text-body font-medium tracking-tight text-text-primary">Hyliox</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <a href="#templates" className="text-body text-text-secondary transition-colors hover:text-text-primary">
            Templates
          </a>
          <a href="#how-it-works" className="text-body text-text-secondary transition-colors hover:text-text-primary">
            Method
          </a>
          <a href="#pricing" className="text-body text-text-secondary transition-colors hover:text-text-primary">
            Pricing
          </a>
          <a href="#faq" className="text-body text-text-secondary transition-colors hover:text-text-primary">
            FAQ
          </a>
        </nav>
        <ButtonLink href="#templates" variant="primary" className="px-5 py-2.5 text-sm">
          Browse →
        </ButtonLink>
      </Container>
    </header>
  )
}
