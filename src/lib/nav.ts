import { games, software } from '../data/projects'
import type { NavPage, Project } from '../types'

/**
 * The site, as data.
 *
 * The header nav, the per-page <title>/<meta>, and the per-route HTML files
 * emitted at build time (see vite.config.ts) all read this array, so adding a
 * page is one entry here plus a route in `App`. `public/sitemap.xml` has to be
 * updated by hand to match.
 *
 * Order is menu order. Games lives at `/`: there is no separate home page, the
 * games are the first thing a visitor sees.
 */
export const PAGES: NavPage[] = [
  {
    path: '/about',
    label: 'About',
    title: 'About — Jose Elizalde',
    description:
      'Game developer and CS & Engineering student at UCLA. Background, experience, skills and contact.',
  },
  {
    path: '/',
    label: 'Games',
    title: 'Jose Elizalde — Game Developer',
    description:
      'Games by Jose Elizalde: Jump the Gun, Cloudy Critters, Shellscape and One Tap Cook. Unity, C# and gameplay programming.',
  },
  {
    path: '/other',
    label: 'Other',
    title: 'Other work — Jose Elizalde',
    description:
      'Software projects and published research: a daily Codeforces trainer, a Robinhood portfolio bot, embedded C++, and a CHI 2026 paper.',
  },
  {
    path: '/resume',
    label: 'Resume',
    title: 'Resume — Jose Elizalde',
    description: 'Game development and software engineering resumes for Jose Elizalde.',
  },
]

export const pageFor = (pathname: string): NavPage | undefined =>
  PAGES.find((p) => p.path === pathname)

/*
  Every game and software project also has a page of its own, the way an
  itch.io game does: /games/<id> and /other/<id>. The cover grids link to them.
*/

export const projectPath = (project: Project) =>
  `${project.track.includes('game') ? '/games' : '/other'}/${project.id}`

export interface ProjectPage {
  path: string
  title: string
  description: string
}

export const PROJECT_PAGES: ProjectPage[] = [...games, ...software].map((project) => ({
  path: projectPath(project),
  title: `${project.title} — Jose Elizalde`,
  description: project.tagline,
}))

export const projectFor = (pathname: string): ProjectPage | undefined =>
  PROJECT_PAGES.find((p) => p.path === pathname.replace(/\/$/, ''))
