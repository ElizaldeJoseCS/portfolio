/**
 * Shared content contracts (spec §3.2).
 * These types are the single source of truth for everything in `src/data`.
 */

/**
 * Which side of the work a thing belongs to. `both` shows up under either
 * filter.
 *
 * This used to be called `worlds`, back when the site was two 3D worlds and
 * the tag decided which one a project was allowed to appear in. The worlds are
 * gone; the distinction is not, because it is genuinely useful to show someone
 * the software work without the game work. It is now a filter on one page
 * rather than a wall between two.
 */
export type Track = 'game' | 'swe' | 'both'

export interface ProjectLink {
  label: string
  url: string
}

export interface ProjectMedia {
  /**
   * `embed` is a third-party iframe — an itch.io HTML5 build, say. It is never
   * loaded until the visitor asks for it: a Unity WebGL build is tens of
   * megabytes and would otherwise download the moment a card is expanded.
   */
  type: 'image' | 'video' | 'embed'
  src?: string
  /** Alt text / caption. Required for images so the gallery stays accessible. */
  alt?: string
  /** Still shown before a `video` or `embed` is loaded. */
  poster?: string
  /** CSS aspect ratio ('16 / 9' by default) for embeds with an odd canvas. */
  aspect?: string
  /** Button copy for an `embed`. Defaults to "Play". */
  action?: string
  /**
   * The embedded page's *natural* CSS size, when it has one it cannot give up.
   * An itch.io HTML5 upload is a fixed-size Unity canvas centred in the frame,
   * so anything narrower than this crops it rather than shrinking it; give the
   * real numbers and `ProjectEmbed` scales the whole iframe to fit instead.
   */
  embedWidth?: number
  embedHeight?: number
  /**
   * The device pixel ratio the embedded page must be rendered at, when its UI
   * is laid out against the drawing buffer rather than the CSS box. A Unity
   * build with a constant-pixel UI is the case: it needs *pixels*, and a
   * frame-sized canvas at dpr 1 does not have them. `ProjectEmbed` reaches this
   * with CSS `zoom`, which — unlike `transform` — propagates into a
   * cross-origin frame.
   */
  embedMinDpr?: number
}

/**
 * One section of a long-form write-up, rendered below the summary when a
 * project card is expanded. A project's depth lives in `src/data`, never in
 * the component.
 */
export interface ProjectDetail {
  heading: string
  body?: string
  bullets?: string[]
}

export interface Project {
  id: string
  title: string
  tagline: string
  /** One-word genre / kind shown under the title on a cover card, itch.io style. */
  genre?: string
  /** Long-form copy shown on the project's own page. */
  description: string
  track: Track[]
  tags: string[]
  techStack: string[]
  role: string
  year: string
  links: ProjectLink[]
  media: ProjectMedia[]
  /** Section-by-section write-up, shown after `description`. */
  details?: ProjectDetail[]
  /** Where the thing actually is — "Live on a DigitalOcean VPS", "In development". */
  status?: string
  /** Featured projects lead the list and get a wider card. */
  featured: boolean
  highlighted?: boolean
}

/**
 * A school or employer mark. `src` is a file in `public/assets`; when it is
 * absent the UI renders `short` as a lettermark instead, so an entry never
 * breaks on a missing image. `alt`/`short` are required for that reason.
 */
export interface EntryLogo {
  /** Lettermark fallback — "UCLA", "CMU". Keep it to ~4 characters. */
  short: string
  /** The institution's full name, for assistive tech. */
  alt: string
  src?: string
}

/**
 * What an entry *is*, for the Experience page's filter.
 *
 * Deliberately separate from `kind`, which is the employment type shown in the
 * badge. They answer different questions and disagree on purpose: the CMU
 * position is `kind: 'internship'` and `area: 'research'`, and both facts are
 * worth showing. Collapsing them would mean losing either "this was an
 * internship" from the badge or "this was research" from the filter.
 */
export type ExperienceArea = 'research' | 'education' | 'other'

export interface ExperienceEntry {
  id: string
  role: string
  company: string
  location?: string
  /** ISO-ish "YYYY-MM". */
  start: string
  end: string | 'Present'
  /** Employment type. Drives the badge; see `area` for the filter. */
  kind: 'work' | 'internship' | 'education'
  description: string[]
  skills: string[]
  area: ExperienceArea
  url?: string
  logo?: EntryLogo
}

/**
 * A paper. `pdf` is a copy hosted here so a link never rots behind a paywall or
 * a dead conference site; `doi` is the canonical record when there is one.
 * Both open in a new tab, like the resume.
 */
export interface Publication {
  id: string
  title: string
  /** In publication order, exactly as printed. */
  authors: string[]
  venue: string
  year: string
  abstract: string
  /** Site-relative path to the hosted PDF. */
  pdf: string
  doi?: string
  /** What I actually did on it — this is a portfolio, not a bibliography. */
  contribution: string
  /**
   * Ties the paper back to the `ExperienceEntry` it came out of — which is
   * also where its filter category comes from, so a paper and the role that
   * produced it can never disagree.
   */
  experienceId?: string
}

export interface SkillGroup {
  category: string
  items: { name: string; level?: number; track?: Track[] }[]
}

export interface Profile {
  name: string
  firstName: string
  tagline: string
  bio: string[]
  roles: string[]
  location: string
  email: string
  socials: { label: string; url: string; icon?: string }[]
  resumes?: { label: string; url: string }[]
  /** Optional avatar in `public/assets`. Falls back to a generated monogram. */
  avatarUrl?: string
  interests?: string[]
  /** Short "what I do today" line for the About section. */
  today?: string
}

/**
 * One page of the site. The array in `src/lib/nav.ts` is the single source for
 * the menu bar, the Start menu and the sitemap.
 */
export interface NavPage {
  path: string
  /** Menu bar label. */
  label: string
  /** <title> and the window's title bar. */
  title: string
  /** <meta name="description">. */
  description: string
}
