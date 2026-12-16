import { backdropImages } from '@/data/backdrop'

/**
 * The layer behind every page: a starfield in the banner's style (dots with a
 * red/blue colour fringe), a faint purple haze like its clouds, and any
 * pictures listed in `src/data/backdrop.ts`.
 *
 * Fixed to the window, so it stays put while the page scrolls over it, and
 * `pointer-events: none` so it can never catch a click.
 */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60vw 40vh at 0% 100%, rgb(155 143 184 / 0.10), transparent 70%),' +
            'radial-gradient(50vw 45vh at 100% 55%, rgb(155 143 184 / 0.08), transparent 70%),' +
            'radial-gradient(40vw 30vh at 85% 0%, rgb(40 40 255 / 0.07), transparent 70%)',
        }}
      />

      {STARS.map((star, i) => (
        <span
          key={i}
          className="backdrop-star absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
            boxShadow: `-${star.fringe}px 0 0 rgb(255 40 90 / 0.8), ${star.fringe}px 0 0 rgb(40 120 255 / 0.8)`,
          }}
        />
      ))}

      {backdropImages.map((image) => {
        // Never wider than the margin beside the 64rem content column.
        const width = `min(${image.width}px, calc((100vw - 64rem) / 2 - 2rem))`
        const fade = image.fade ?? true
        return (
          <img
            key={image.src}
            src={image.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute hidden min-[1360px]:block"
            style={{
              top: image.top,
              width,
              opacity: image.opacity ?? 0.35,
              transform: image.rotate ? `rotate(${image.rotate}deg)` : undefined,
              [image.side]: '1rem',
              ...(fade && {
                maskImage: FADE_MASK,
                WebkitMaskImage: FADE_MASK,
              }),
            }}
          />
        )
      })}
    </div>
  )
}

/** Feathered oval: solid in the middle, gone by the edges. */
const FADE_MASK = 'radial-gradient(ellipse 50% 50% at 50% 50%, #000 55%, transparent 100%)'

/**
 * Seeded rather than Math.random(), so the sky is the same on every visit and
 * on the server-rendered fallback as on the client.
 */
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rand = mulberry32(2026)
const STARS = Array.from({ length: 90 }, () => {
  const big = rand() > 0.85
  return {
    x: rand() * 100,
    y: rand() * 100,
    size: big ? 4 : 2,
    fringe: big ? 2 : 1,
    opacity: 0.35 + rand() * 0.5,
    delay: -rand() * 6,
  }
})
