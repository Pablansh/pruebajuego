import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react'
import { motion } from 'framer-motion'

type Variant = 'primary' | 'ghost'

interface CommonProps {
  variant?: Variant
  children: ReactNode
  className?: string
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-lime focus-visible:outline-offset-2'

const variants: Record<Variant, string> = {
  primary: 'bg-lime text-obsidian hover:bg-lime-dim',
  ghost: 'border border-border-strong text-text-primary hover:border-lime hover:text-lime bg-transparent',
}

// Native event handlers whose signatures clash with framer-motion's motion.* props.
type MotionConflicts = 'onAnimationStart' | 'onAnimationEnd' | 'onDrag' | 'onDragStart' | 'onDragEnd'

type ButtonProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, MotionConflicts>
type LinkProps = CommonProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, MotionConflicts> & { href: string }

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export function ButtonLink({ variant = 'primary', children, className = '', href, ...props }: LinkProps) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.a>
  )
}
