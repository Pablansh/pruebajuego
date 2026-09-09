/**
 * Hero background video source.
 *
 * Point this at your own hosted HLS manifest (Mux, Cloudflare Stream, a
 * self-hosted packager, etc). Leave it empty during development — the
 * hero automatically falls back to the animated gradient/grain treatment
 * below when there's no source, when hls.js fails to load it, or when
 * the viewer prefers reduced motion.
 */
export const HERO_VIDEO_SRC = ''

/** Poster shown while the stream loads / before playback starts. */
export const HERO_VIDEO_POSTER = ''
