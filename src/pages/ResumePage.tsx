import { useState } from 'react'
import { profile } from '@/data'
import { ButtonLink, SectionHeading } from '@/components/ui'
import { cn } from '@/lib/cn'

/**
 * Both resumes, one at a time, in the browser's own PDF viewer. The game dev
 * one comes first because that is what the site is about.
 *
 * Mobile browsers (iOS Safari especially) render an inline PDF as a single
 * static page or not at all, so the open/download buttons are not optional
 * extras: on a phone they are the way in.
 */
export function ResumePage() {
  const resumes = profile.resumes ?? []
  const [index, setIndex] = useState(0)
  const current = resumes[index]

  return (
    <>
      <SectionHeading level="h1" lead="Pick the version that fits the role.">
        resume
      </SectionHeading>

      {current && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="tablist" aria-label="Resume version" className="inline-flex rounded-lg border border-line bg-surface p-1">
              {resumes.map((resume, i) => (
                <button
                  key={resume.url}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  onClick={() => setIndex(i)}
                  className={cn(
                    'min-h-[36px] rounded-md px-4 text-sm font-medium transition-colors',
                    i === index ? 'bg-accent text-bg' : 'text-muted hover:text-fg',
                  )}
                >
                  {resume.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <ButtonLink href={current.url}>Open in new tab</ButtonLink>
              <ButtonLink href={current.url} variant="primary" download newTab={false}>
                Download PDF
              </ButtonLink>
            </div>
          </div>

          <div role="tabpanel" className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
            <iframe
              key={current.url}
              src={`${current.url}#view=FitH`}
              title={`${profile.name} — ${current.label} resume`}
              className="block h-[80vh] min-h-[560px] w-full bg-white"
            />
          </div>
        </>
      )}
    </>
  )
}
