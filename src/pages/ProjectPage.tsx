import type { ReactNode } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { games, software } from '@/data'
import { MediaViewer } from '@/components/MediaViewer'
import { ButtonLink, Chip } from '@/components/ui'
import { NotFoundPage } from './NotFoundPage'

/**
 * A single game or project, laid out like an itch.io game page: the playable
 * build or media up top, then the write-up underneath.
 */
export function ProjectPage({ kind }: { kind: 'games' | 'other' }) {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  /*
    Opened from a cover grid: going "back" is literally history.back(), so the
    grid comes back scrolled to where it was. Opened from a shared link there is
    no grid behind it, so the link just goes to the grid.
  */
  const cameFromList = (location.state as { fromList?: boolean } | null)?.fromList === true
  const list = kind === 'games' ? games : software
  const project = list.find((p) => p.id === id)
  if (!project) return <NotFoundPage />

  return (
    <article>
      <Link
        to={kind === 'games' ? '/' : '/other'}
        onClick={(e) => {
          if (!cameFromList) return
          e.preventDefault()
          navigate(-1)
        }}
        className="text-base text-accent underline underline-offset-4 hover:text-leaf"
      >
        ← all {kind === 'games' ? 'games' : 'other work'}
      </Link>

      <header className="mt-6">
        <h1 className="text-3xl font-bold leading-tight text-accent sm:text-4xl">{project.title}</h1>
        {project.genre && <p className="mt-1 text-xl text-moss">{project.genre}</p>}
        <p className="mt-3 text-lg text-fg">{project.tagline}</p>
      </header>

      <div className="mt-6">
        <MediaViewer media={project.media} title={project.title} />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          <p className="leading-relaxed text-fg/90">{project.description}</p>

          {project.details?.map((section) => (
            <section key={section.heading} className="mt-8">
              <h2 className="text-xl font-bold text-accent">{section.heading}</h2>
              {section.body && <p className="mt-2 leading-relaxed text-fg/90">{section.body}</p>}
              {section.bullets && (
                <ul className="mt-2 space-y-2 text-fg/90">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex gap-3 leading-relaxed">
                      <span aria-hidden="true" className="text-leaf">
                        *
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside className="space-y-5 border-t border-line pt-6 text-sm lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <Fact label="Role">{project.role}</Fact>
          <Fact label="Year">{project.year}</Fact>
          {project.status && <Fact label="Status">{project.status}</Fact>}
          <div>
            <p className="text-moss">Made with</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {project.techStack.map((t) => (
                <li key={t}>
                  <Chip>{t}</Chip>
                </li>
              ))}
            </ul>
          </div>
          {project.links.length > 0 && (
            <div className="flex flex-col items-start gap-2">
              {project.links.map((link, i) => (
                <ButtonLink key={link.url} href={link.url} variant={i === 0 ? 'primary' : 'secondary'}>
                  {link.label}
                </ButtonLink>
              ))}
            </div>
          )}
        </aside>
      </div>
    </article>
  )
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-moss">{label}</p>
      <p className="mt-0.5 text-fg">{children}</p>
    </div>
  )
}
