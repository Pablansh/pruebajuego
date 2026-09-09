import type { ReactNode } from 'react'

export default function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-eyebrow text-lime ${className}`}>{children}</p>
}
