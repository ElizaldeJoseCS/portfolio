/**
 * Pictures that float in the page margins behind everything. They appear once
 * the window is 1360px or wider, shrinking to fit the margin; any narrower and
 * they would sit on top of the content.
 *
 * To add one: put the file in `public/assets/backdrop/` and add an entry here.
 * Transparent PNGs or WebPs (a character cut out from its background) look best.
 * Use art you made or have permission to use: this is a public site.
 *
 *   { src: '/assets/backdrop/knight.webp', side: 'left', top: '18%', width: 220 }
 */
export interface BackdropImage {
  src: string
  /** Which page margin it sits in. */
  side: 'left' | 'right'
  /** Distance from the top of the window, as a CSS length — '20%', '420px'. */
  top: string
  /** Width in CSS pixels. Height follows the image. */
  width: number
  /** 0–1. Defaults to 0.35 so it stays background. */
  opacity?: number
  /** Degrees, for a little tilt. */
  rotate?: number
  /**
   * Soften the edges into the page. On by default, which is what you want for
   * a picture with its own background; turn it off for a clean cut-out.
   */
  fade?: boolean
}

export const backdropImages: BackdropImage[] = [
  // Left margin
  { src: '/assets/backdrop/frieren.webp', side: 'left', top: '19%', width: 200, opacity: 0.55, fade: false },
  { src: '/assets/backdrop/naruto.webp', side: 'left', top: '68%', width: 240, opacity: 0.4 },
  // Right margin
  { src: '/assets/backdrop/hollow-knight.webp', side: 'right', top: '19%', width: 230, opacity: 0.45 },
  { src: '/assets/backdrop/gwen.webp', side: 'right', top: '58%', width: 200, opacity: 0.4 },
]
