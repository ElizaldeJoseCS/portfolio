import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { profile } from '@/data'
import { pageFor, PAGES, projectFor } from '@/lib/nav'
import { cn } from '@/lib/cn'
import { Backdrop } from './Backdrop'
import { Footer } from './Footer'

/** Head tags for a path that matches no route. Mirrors the emitted 404.html. */
const NOT_FOUND_META = {
  title: 'Not found — Jose Elizalde',
  description: 'That page does not exist on this site.',
}

/**
 * The frame every page renders into, laid out like the itch.io profile: the
 * banner across the top, a row of underlined links under it, then the page.
 */
export function SiteShell() {
  const { pathname } = useLocation()
  const meta = pageFor(pathname) ?? projectFor(pathname) ?? NOT_FOUND_META

  /*
    Each route ships its own HTML file with the right head tags already in it
    (see `staticRoutes` in vite.config.ts), so this only has to keep up with
    client-side navigation, where the document never reloads.
  */
  useEffect(() => {
    document.title = meta.title
    const tag = document.querySelector('meta[name="description"]')
    if (tag) tag.setAttribute('content', meta.description)
  }, [meta])

  useScrollMemory()

  return (
    <div className="flex min-h-screen flex-col">
      <Backdrop />
      <Banner />
      <Header />
      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-5 pb-24 pt-8 sm:px-8">
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}

/** Scroll offsets by history entry, so going back lands where you left. */
const scrollByEntry = new Map<string, number>()

/**
 * Switching tabs leaves the scroll position alone; opening a game shows its
 * title; going back (the browser's back button, or a
 * "← all games" link, which calls history.back()) returns to the exact spot
 * you were at on that page.
 *
 * Keyed by `location.key` rather than path, so two visits to the grid in one
 * session each keep their own position. The offset is recorded continuously
 * rather than at the moment of leaving, because by the time a navigation is
 * observed the new page has already replaced the old one.
 */
function useScrollMemory() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const keyRef = useRef(location.key)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    const record = () => scrollByEntry.set(keyRef.current, window.scrollY)
    window.addEventListener('scroll', record, { passive: true })
    return () => window.removeEventListener('scroll', record)
  }, [])

  // Layout effect: runs before the browser paints, so the page never flashes
  // at the wrong offset first.
  useLayoutEffect(() => {
    const leftAt = scrollByEntry.get(keyRef.current) ?? 0
    keyRef.current = location.key


    // 'instant', not the page's smooth scrolling: a visible glide on every
    // click reads as the page jumping around.
    /*
      Record where we landed straight away. A scroll event only fires if the
      offset actually changed, so after a tab switch that leaves you exactly
      where you were, nothing would be recorded for this page, and the next
      switch would read "no position" as the top.
    */
    const go = (top: number) => {
      window.scrollTo({ top, behavior: 'instant' })
      scrollByEntry.set(location.key, window.scrollY)
    }

    if (navigationType === 'POP') {
      go(scrollByEntry.get(location.key) ?? 0)
      return
    }

    // Switching between the top-level pages: leave the scroll position alone.
    if (pageFor(location.pathname)) {
      go(leftAt)
      return
    }

    /*
      Opening a single game or project: show its title. If you were scrolled
      past the link row, land with the link row at the top of the window;
      otherwise stay where you were.
    */
    const nav = document.getElementById('site-nav')
    const navTop = nav ? nav.getBoundingClientRect().top + window.scrollY : 0
    go(Math.min(leftAt, navTop))
  }, [location.key, location.pathname, navigationType])
}

/** The whole banner, on every page, the way itch.io shows it. */
function Banner() {
  return (
    <Link to="/" aria-label={`${profile.name} — games`} className="block bg-black">
      <img
        src="/assets/banner.webp"
        alt=""
        width={2400}
        height={1276}
        decoding="async"
        className="block h-auto w-full"
      />
    </Link>
  )
}

function Header() {
  return (
    <header id="site-nav" className="mx-auto w-full max-w-5xl px-5 pt-8 sm:px-8">
      <nav aria-label="Main" className="font-nav flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <Link
          to="/"
          className="mr-2 inline-flex items-center gap-2 text-xl font-bold text-accent underline decoration-2 underline-offset-[6px] hover:text-leaf sm:text-2xl"
        >
          <ControllerIcon />
          {profile.name.toLowerCase().replace(' ', '.')}
        </Link>
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
          {PAGES.map((p) => (
            <li key={p.path}>
              <NavLink
                to={p.path}
                end={p.path === '/'}
                className={({ isActive }) =>
                  cn(
                    'inline-flex min-h-[40px] items-center text-base underline decoration-2 underline-offset-[6px] transition-colors sm:text-lg',
                    isActive ? 'text-leaf' : 'text-accent hover:text-leaf',
                  )
                }
              >
                {p.label.toLowerCase()}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function ControllerIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 shrink-0 text-leaf" fill="currentColor">
      <path d="M6.5 6h11a5.5 5.5 0 0 1 5.44 4.7l.83 5.6A3.2 3.2 0 0 1 20.6 20a3.2 3.2 0 0 1-2.55-1.27L16.6 16.8a1.5 1.5 0 0 0-1.2-.6H8.6a1.5 1.5 0 0 0-1.2.6l-1.45 1.93A3.2 3.2 0 0 1 3.4 20a3.2 3.2 0 0 1-3.17-3.7l.83-5.6A5.5 5.5 0 0 1 6.5 6zm1.25 3a.9.9 0 0 0-.9.9v1.1H5.75a.9.9 0 0 0 0 1.8H6.85v1.1a.9.9 0 0 0 1.8 0v-1.1h1.1a.9.9 0 0 0 0-1.8h-1.1V9.9a.9.9 0 0 0-.9-.9zm8.4.9a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3zm2.6 2.6a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3z" />
    </svg>
  )
}
