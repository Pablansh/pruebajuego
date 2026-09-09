interface MarqueeProps {
  text: string
  className?: string
}

/** CSS-driven infinite marquee. Pauses on hover/focus; frozen under reduced motion. */
export default function Marquee({ text, className = '' }: MarqueeProps) {
  // Repeat the phrase enough times to fill any viewport, then duplicate that
  // whole run so translateX(-50%) loops seamlessly between two equal halves.
  const run = Array.from({ length: 6 }, () => text).join('')

  return (
    <div
      className={`group relative flex overflow-hidden border-y border-border py-5 ${className}`}
      role="presentation"
    >
      <div className="flex shrink-0 animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {Array.from({ length: 2 }).map((_, i) => (
          <span key={i} className="text-h3 font-display italic text-text-tertiary shrink-0" aria-hidden={i === 1}>
            {run}
          </span>
        ))}
      </div>
    </div>
  )
}
