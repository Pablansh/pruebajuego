import Container from './ui/Container'

const columns = [
  {
    title: 'Templates',
    links: ['Axiom', 'Ferrum', 'Noctua', 'Verso', 'View all →'],
  },
  {
    title: 'Company',
    links: ['About', 'Method', 'Pricing', 'FAQ'],
  },
  {
    title: 'Connect',
    links: ['X / Twitter', 'Instagram', 'Email us'],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-16 py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <span className="text-mono-sm uppercase tracking-[0.15em] text-text-tertiary">{col.title}</span>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-body text-text-secondary transition-colors hover:text-lime"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M10 7v18M22 7v18M10 16h12" stroke="#D4FF4F" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            <span className="text-body font-medium text-text-primary">Hyliox</span>
          </div>
          <p className="text-mono-sm text-text-tertiary">© {new Date().getFullYear()} Hyliox. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  )
}
