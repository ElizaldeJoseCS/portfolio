import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { profile } from '@/data'
import { PAGES, pageFor } from '@/lib/nav'
import { cn } from '@/lib/cn'
import { Footer } from './Footer'

/** Head tags for a path that matches no route. Mirrors the emitted 404.html. */
const NOT_FOUND_META = {
  title: 'Not found — Jose Elizalde',
  description: 'That page does not exist on this site.',
}

/** The frame every page renders into: a sticky header, the page, a footer. */
export function SiteShell() {
  const { pathname } = useLocation()
  const page = pageFor(pathname)

  /*
    Each route ships its own HTML file with the right head tags already in it
    (see `staticRoutes` in vite.config.ts), so this only has to keep up with
    client-side navigation, where the document never reloads.
  */
  useEffect(() => {
    const meta = page ?? NOT_FOUND_META
    document.title = meta.title
    const tag = document.querySelector('meta[name="description"]')
    if (tag) tag.setAttribute('content', meta.description)
  }, [page])

  // A client-side navigation keeps the old scroll offset; reset it.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 sm:px-8">
        <Link to="/" className="group flex items-baseline gap-2">
          <span className="font-display text-lg font-bold text-fg transition-colors group-hover:text-accent">
            {profile.name}
          </span>
          <span className="hidden text-sm text-muted sm:inline">{profile.roles[0]}</span>
        </Link>

        <nav aria-label="Main">
          <ul className="-mx-3 flex items-center">
            {PAGES.map((p) => (
              <li key={p.path}>
                <NavLink
                  to={p.path}
                  end
                  className={({ isActive }) =>
                    cn(
                      'relative inline-flex min-h-[40px] items-center px-3 text-sm font-medium transition-colors',
                      isActive ? 'text-accent' : 'text-muted hover:text-fg',
                    )
                  }
                >
                  {p.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
