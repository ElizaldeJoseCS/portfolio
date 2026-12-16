import { experience, profile, publications, software } from '@/data'
import type { Publication } from '@/types'
import { CoverCard } from '@/components/CoverCard'
import { ButtonLink, InstitutionMark } from '@/components/ui'

/** Everything that is not a game: software projects, then papers. */
export function OtherPage() {
  return (
    <>
      <h1 className="text-3xl font-bold text-accent">other work</h1>
      <p className="mt-2 text-muted">Software projects and research outside of game development.</p>

      <section aria-labelledby="software" className="mt-10">
        <h2 id="software" className="mb-6 text-xl font-bold text-moss">
          software
        </h2>
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {software.map((project) => (
            <li key={project.id}>
              <CoverCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="published" className="mt-20">
        <h2 id="published" className="mb-6 text-xl font-bold text-moss">
          published work
        </h2>
        <ul className="space-y-10">
          {publications.map((paper) => (
            <li key={paper.id}>
              <Paper paper={paper} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

function Paper({ paper }: { paper: Publication }) {
  const logo = experience.find((e) => e.id === paper.experienceId)?.logo

  return (
    <article className="flex gap-5">
      {logo && <InstitutionMark logo={logo} className="hidden sm:block" />}
      <div className="min-w-0">
        <h3 className="text-xl font-bold leading-snug text-accent">{paper.title}</h3>
        <p className="mt-1 text-moss">
          {paper.venue} · {paper.year}
        </p>
        <p className="mt-2 text-sm text-muted">
          {paper.authors.map((author, i) => (
            <span key={author}>
              {i > 0 && ', '}
              {author === profile.name ? <strong className="text-fg">{author}</strong> : author}
            </span>
          ))}
        </p>

        <p className="mt-4 leading-relaxed text-fg/90">
          <span className="text-leaf">My part: </span>
          {paper.contribution}
        </p>

        <details className="group mt-3">
          <summary className="cursor-pointer text-accent underline underline-offset-4 hover:text-leaf">
            <span className="group-open:hidden">show abstract</span>
            <span className="hidden group-open:inline">hide abstract</span>
          </summary>
          <p className="mt-2 leading-relaxed text-muted">{paper.abstract}</p>
        </details>

        <div className="mt-4 flex flex-wrap gap-2">
          <ButtonLink href={paper.pdf} variant="primary">
            Read PDF
          </ButtonLink>
          {paper.doi && <ButtonLink href={paper.doi}>DOI</ButtonLink>}
        </div>
      </div>
    </article>
  )
}
