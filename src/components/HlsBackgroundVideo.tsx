import { useEffect, useRef, useState } from 'react'
import type Hls from 'hls.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface HlsBackgroundVideoProps {
  src: string
  poster?: string
  className?: string
}

/**
 * Full-bleed HLS background video. Falls back to a static animated
 * gradient when there's no source, the stream fails, or the viewer
 * prefers reduced motion — the fallback carries the same visual weight
 * so the hero never looks broken. hls.js itself (~30kb) is only fetched
 * when there's actually a stream to play and the browser needs it.
 */
export default function HlsBackgroundVideo({ src, poster, className = '' }: HlsBackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [failed, setFailed] = useState(!src)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!src || prefersReducedMotion) return
    const video = videoRef.current
    if (!video) return

    let hls: Hls | null = null
    let cancelled = false

    async function setup() {
      if (!video) return
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = src
      } else {
        const { default: HlsLib } = await import('hls.js')
        if (cancelled) return
        if (!HlsLib.isSupported()) {
          setFailed(true)
          return
        }
        hls = new HlsLib({ maxBufferLength: 20 })
        hls.loadSource(src)
        hls.attachMedia(video)
        hls.on(HlsLib.Events.ERROR, (_event, data) => {
          if (data.fatal) setFailed(true)
        })
      }

      const playPromise = video.play()
      if (playPromise) playPromise.catch(() => setFailed(true))
    }

    setup()

    return () => {
      cancelled = true
      hls?.destroy()
    }
  }, [src, prefersReducedMotion])

  if (failed || !src || prefersReducedMotion) {
    return (
      <div
        className={`absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(212,255,79,0.14),transparent_60%),linear-gradient(180deg,#141414_0%,#0a0a0a_100%)] ${className}`}
        aria-hidden="true"
      >
        <div className="grain-overlay" />
      </div>
    )
  }

  return (
    <video
      ref={videoRef}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      muted
      loop
      playsInline
      autoPlay
      poster={poster}
      aria-hidden="true"
      onError={() => setFailed(true)}
    />
  )
}
