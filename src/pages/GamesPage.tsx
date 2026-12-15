import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { games, profile } from '@/data'
import type { Project } from '@/types'
import { MediaViewer } from '@/components/MediaViewer'
import { ButtonLink, Chip } from '@/components/ui'

/** The landing page: every game, large, one after another. */
export function GamesPage() {
  return (
    <>
      <section className="mb-14 max-w-3xl sm:mb-20">
        <p className="text-sm font-medium text-accent">Hi, I'm {profile.firstName}</p>
        <h1 className="mt-2 text-4xl font-bold leading-tight text-fg sm:text-5xl">
          I make games.
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Game developer and CS &amp; Engineering student at UCLA. I direct and program games in
          Unity and C# at UCLA ACM Studio and in game jams. Some of these you can play right here in
          the browser.
        </p>
        <p className="mt-4 text-sm text-muted">
          More{' '}
          <Link to="/about" className="text-fg underline decoration-line underline-offset-4 hover:text-accent">
            about me
          </Link>
          , my{' '}
          <Link to="/other" className="text-fg underline decoration-line underline-offset-4 hover:text-accent">
            software &amp; research
          </Link>
          , or my{' '}
          <Link to="/resume" className="text-fg underline decoration-line underline-offset-4 hover:text-accent">
            resume
          </Link>
          .
        </p>
      </section>

      <div className="space-y-20 sm:space-y-28">
        {games.map((game) => (
          <GameShowcase key={game.id} game={game} />
        ))}
      </div>
    </>
  )
}

function GameShowcase({ game }: { game: Project }) {
  return (
    <article
      id={game.id}
      aria-labelledby={`${game.id}-title`}
      className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-10"
    >
      <MediaViewer media={game.media} title={game.title} />

      <div className="min-w-0">
        <h2 id={`${game.id}-title`} className="text-3xl font-bold text-fg">
          {game.title}
        </h2>
        <p className="mt-2 text-lg text-fg/85">{game.tagline}</p>

        <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          <Meta label="Role">{game.role}</Meta>
          <Meta label="Year">{game.year}</Meta>
        </dl>
        {game.status && (
          <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {game.status}
          </p>
        )}

        <p className="mt-5 leading-relaxed text-muted">{game.description}</p>

        {game.details?.map((section) => (
          <div key={section.heading} className="mt-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-fg/70">
              {section.heading}
            </h3>
            {section.body && <p className="mt-2 leading-relaxed text-muted">{section.body}</p>}
            {section.bullets && (
              <ul className="mt-2 space-y-1.5 text-muted">
                {section.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 leading-relaxed">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Built with">
          {game.techStack.map((t) => (
            <li key={t}>
              <Chip>{t}</Chip>
            </li>
          ))}
        </ul>

        {game.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {game.links.map((link, i) => (
              <ButtonLink key={link.url} href={link.url} variant={i === 0 ? 'primary' : 'secondary'}>
                {link.label}
              </ButtonLink>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-1.5">
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium text-fg">{children}</dd>
    </div>
  )
}
