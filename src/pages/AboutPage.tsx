import { experience, profile, skills } from '@/data'
import type { ExperienceEntry } from '@/types'
import { SocialLinks } from '@/components/Footer'
import { Chip, InstitutionMark } from '@/components/ui'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "2025-10" → "Oct 2025". */
function formatMonth(value: string) {
  if (value === 'Present') return value
  const [year, month] = value.split('-')
  const m = MONTHS[Number(month) - 1]
  return m ? `${m} ${year}` : year
}

export function AboutPage() {
  const work = experience.filter((e) => e.kind !== 'education')
  const education = experience.filter((e) => e.kind === 'education')

  return (
    <>
      <section className="grid gap-8 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
        {profile.avatarUrl && (
          <img
            src={profile.avatarUrl}
            alt={`Portrait of ${profile.name}`}
            className="aspect-square w-40 rounded-2xl border border-line object-cover md:w-full"
          />
        )}
        <div className="min-w-0">
          <h1 className="text-3xl font-bold text-fg sm:text-4xl">About</h1>
          <p className="mt-3 text-lg text-fg/85">{profile.tagline}</p>
          <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-muted">
            {profile.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <SocialLinks className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2" />
        </div>
      </section>

      {profile.today && (
        <section aria-labelledby="now" className="mt-14 rounded-xl border border-line bg-surface p-5 sm:p-6">
          <h2 id="now" className="text-sm font-semibold uppercase tracking-wider text-accent">
            Right now
          </h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-fg/85">{profile.today}</p>
        </section>
      )}

      <section aria-labelledby="experience" className="mt-16">
        <h2 id="experience" className="mb-6 text-2xl font-bold text-fg">
          Experience
        </h2>
        <Timeline entries={work} />
      </section>

      <section aria-labelledby="education" className="mt-16">
        <h2 id="education" className="mb-6 text-2xl font-bold text-fg">
          Education
        </h2>
        <Timeline entries={education} />
      </section>

      <section aria-labelledby="skills" className="mt-16">
        <h2 id="skills" className="mb-6 text-2xl font-bold text-fg">
          Skills
        </h2>
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category}>
              <dt className="mb-2 text-sm font-semibold uppercase tracking-wider text-fg/70">
                {group.category}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <Chip>{item.name}</Chip>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {profile.interests && profile.interests.length > 0 && (
        <section aria-labelledby="interests" className="mt-16">
          <h2 id="interests" className="mb-4 text-2xl font-bold text-fg">
            Interests
          </h2>
          <ul className="flex flex-wrap gap-1.5">
            {profile.interests.map((interest) => (
              <li key={interest}>
                <Chip>{interest}</Chip>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

function Timeline({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <ol className="space-y-4">
      {entries.map((entry) => (
        <li key={entry.id} className="rounded-xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex gap-4">
            {entry.logo && <InstitutionMark logo={entry.logo} className="hidden sm:block" />}
            <div className="min-w-0 flex-1">
              <div className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-bold text-fg">{entry.role}</h3>
                <p className="shrink-0 text-sm text-muted">
                  {formatMonth(entry.start)} – {formatMonth(entry.end)}
                </p>
              </div>
              <p className="mt-0.5 text-sm text-fg/80">
                {entry.url ? (
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="underline decoration-line underline-offset-4 hover:text-accent"
                  >
                    {entry.company}
                  </a>
                ) : (
                  entry.company
                )}
                {entry.location && <span className="text-muted"> · {entry.location}</span>}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
                {entry.description.map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}
