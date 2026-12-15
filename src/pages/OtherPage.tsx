import { experience, profile, publications, software } from '@/data'
import type { Project, Publication } from '@/types'
import { MediaViewer } from '@/components/MediaViewer'
import { ButtonLink, Chip, InstitutionMark, SectionHeading } from '@/components/ui'

/** Everything that is not a game: software projects, then papers. */
export function OtherPage() {
  return (
    <>
      <SectionHeading
        level="h1"
        lead="Software projects and research outside of game development."
      >
        Other work
      </SectionHeading>

      <section aria-labelledby="software" className="mt-10">
        <h2 id="software" className="mb-6 text-2xl font-bold text-fg">
          Software projects
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {software.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section aria-labelledby="published" className="mt-20">
        <h2 id="published" className="mb-6 text-2xl font-bold text-fg">
          Published work
        </h2>
        <ul className="space-y-6">
          {publications.map((paper) => (
            <li key={paper.id}>
              <PaperCard paper={paper} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const hasMore = Boolean(project.details?.length) || project.media.length > 1

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
      {project.media[0]?.type === 'image' && (
        <img
          src={project.media[0].src}
          alt={project.media[0].alt ?? ''}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full border-b border-line object-cover"
        />
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-bold text-fg">{project.title}</h3>
          <span className="shrink-0 text-sm text-muted">{project.year}</span>
        </div>
        <p className="mt-1 text-fg/85">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

        {project.status && (
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {project.status}
          </p>
        )}

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Built with">
          {project.techStack.map((t) => (
            <li key={t}>
              <Chip>{t}</Chip>
            </li>
          ))}
        </ul>

        {hasMore && (
          <details className="group mt-4 border-t border-line pt-4">
            <summary className="flex cursor-pointer items-center gap-2 text-sm font-medium text-fg/80 hover:text-accent">
              <span aria-hidden="true" className="transition-transform group-open:rotate-90">
                ›
              </span>
              More details
            </summary>
            <div className="mt-3 space-y-4">
              {project.details?.map((section) => (
                <div key={section.heading}>
                  <h4 className="text-sm font-semibold text-fg">{section.heading}</h4>
                  {section.body && (
                    <p className="mt-1 text-sm leading-relaxed text-muted">{section.body}</p>
                  )}
                  {section.bullets && (
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              {project.media.length > 1 && (
                <MediaViewer media={project.media.slice(1)} title={project.title} />
              )}
            </div>
          </details>
        )}

        {project.links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            {project.links.map((link, i) => (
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

function PaperCard({ paper }: { paper: Publication }) {
  const logo = experience.find((e) => e.id === paper.experienceId)?.logo

  return (
    <article className="rounded-xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex gap-4">
        {logo && <InstitutionMark logo={logo} className="hidden sm:block" />}
        <div className="min-w-0">
          <h3 className="text-lg font-bold leading-snug text-fg">{paper.title}</h3>
          <p className="mt-1 text-sm text-muted">
            {paper.authors.map((author, i) => (
              <span key={author}>
                {i > 0 && ', '}
                {author === profile.name ? (
                  <strong className="font-semibold text-fg">{author}</strong>
                ) : (
                  author
                )}
              </span>
            ))}
          </p>
          <p className="mt-1 text-sm text-fg/80">
            {paper.venue} · {paper.year}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-muted">
            <span className="font-semibold text-fg">My part: </span>
            {paper.contribution}
          </p>

          <details className="group mt-3">
            <summary className="flex cursor-pointer items-center gap-2 text-sm font-medium text-fg/80 hover:text-accent">
              <span aria-hidden="true" className="transition-transform group-open:rotate-90">
                ›
              </span>
              Abstract
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-muted">{paper.abstract}</p>
          </details>

          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={paper.pdf} variant="primary">
              Read PDF
            </ButtonLink>
            {paper.doi && <ButtonLink href={paper.doi}>DOI</ButtonLink>}
          </div>
        </div>
      </div>
    </article>
  )
}
