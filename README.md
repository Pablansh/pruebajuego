# Hyliox — Premium Templates Landing

Single-page, dark, cinematic portfolio landing page. React + Vite + TypeScript +
Tailwind CSS + GSAP (ScrollTrigger) + Framer Motion + hls.js.

## Stack

- **React 19 + Vite + TypeScript**
- **Tailwind CSS v4** — theme tokens defined in `src/index.css` via `@theme`
  (colors, fonts, radius, easing, keyframes)
- **GSAP + ScrollTrigger** — scroll-in section reveals (`src/hooks/useScrollReveal.ts`)
- **Framer Motion** — hover/tap micro-interactions, hero entrance, loader fade
- **hls.js** — hero background video, lazy-loaded on demand (see below)

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
npm run lint      # oxlint
```

## Project structure

```
src/
  components/       # section + shared UI components
    ui/              # Button, Container, Section, Eyebrow — small primitives
  data/             # content: templates, pricing, faq, testimonials, steps
  hooks/            # useScrollReveal, usePrefersReducedMotion, useBodyScrollLock
  lib/              # gsap setup, placeholder thumbnail generator
  config/           # media.ts — hero video source
  types/            # shared TS interfaces
```

## Hero background video

`src/config/media.ts` holds `HERO_VIDEO_SRC` (an `.m3u8` URL). It ships empty —
the hero automatically falls back to an animated gradient + grain treatment
when there's no source, the stream fails to load, or the viewer has
`prefers-reduced-motion` enabled. Point it at your own HLS manifest (Mux,
Cloudflare Stream, a self-hosted packager) to enable the video background.
`hls.js` (~180kb gzipped) is only fetched on demand, when a source is set and
the browser lacks native HLS support (i.e. not Safari).

## Content

All copy and template/pricing/FAQ data lives in `src/data/*.ts` — edit there,
no JSX hunting required. Template thumbnails are deterministic inline SVG
placeholders (`src/lib/placeholder.ts`) so the project ships with zero
external image requests; swap `template.accentImage` for real exported
AVIF/WebP screenshots for production.

## Accessibility & performance notes

- All interactive elements are keyboard-reachable; focus rings are 2px lime,
  offset (see `:focus-visible` in `src/index.css`).
- `prefers-reduced-motion` disables the loader hold, GSAP scroll reveals,
  the dust particle layer, the hero video/parallax, and the marquee.
- Below-the-fold sections are code-split with `React.lazy` + `Suspense`; the
  hero stays in the critical bundle.
- Template/step thumbnails use `loading="lazy"` + `decoding="async"`.
