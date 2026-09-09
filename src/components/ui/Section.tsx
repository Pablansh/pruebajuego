import type { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  className?: string
  id?: string
  as?: 'section' | 'div'
}

export default function Section({ children, className = '', id, as = 'section' }: SectionProps) {
  const Tag = as
  return (
    <Tag id={id} className={`relative py-[clamp(80px,10vw,160px)] ${className}`}>
      {children}
    </Tag>
  )
}
