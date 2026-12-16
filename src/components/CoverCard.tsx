import { Link } from 'react-router-dom'
import type { Project } from '@/types'
import { projectPath } from '@/lib/nav'

/**
 * One cell of the cover grid, the way itch.io draws a game on a profile: the
 * cover, the title in mint, the genre in dark green, then a grey tag.
 */
export function CoverCard({ project }: { project: Project }) {
  const cover = project.media.find((m) => m.type === 'image')?.src ?? project.media[0]?.poster
  const tag = tagFor(project)

  return (
    <Link to={projectPath(project)} state={{ fromList: true }} className="group block">
      <div className="aspect-[16/10] overflow-hidden bg-surface">
        {cover ? (
          <img
            src={cover}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl text-moss">▶</div>
        )}
      </div>
      <h2 className="mt-4 text-2xl font-bold leading-tight text-accent group-hover:underline group-hover:underline-offset-4">
        {project.title}
      </h2>
      {project.genre && <p className="mt-1 text-xl text-moss">{project.genre}</p>}
      {tag && (
        <span className="mt-2 inline-block rounded bg-surfaceAlt px-2 py-0.5 text-lg text-leaf">
          {tag}
        </span>
      )}
    </Link>
  )
}

/** The grey pill under the genre: what you can do with it right now. */
function tagFor(project: Project) {
  if (project.media.some((m) => m.type === 'embed')) return 'Play in browser'
  if (project.status?.toLowerCase().includes('development')) return 'In development'
  if (project.links.some((l) => /live/i.test(l.label))) return 'Live'
  return undefined
}
