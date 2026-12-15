import { useState } from 'react'
import type { ProjectMedia } from '@/types'
import { cn } from '@/lib/cn'
import { ProjectEmbed } from './ProjectEmbed'
import { ProjectVideo } from './ProjectVideo'

/**
 * One large stage plus a strip of thumbnails beneath it.
 *
 * Only the selected item is mounted, which matters twice over: a playable
 * embed is never fetched until it is both selected *and* started, and
 * switching away from a running game or video unmounts it, which is what
 * actually stops its audio.
 */
export function MediaViewer({ media, title }: { media: ProjectMedia[]; title: string }) {
  const [index, setIndex] = useState(0)
  const current = media[index]
  if (!current) return null

  return (
    <div>
      <div className="overflow-hidden rounded-xl border border-line bg-black">
        <Stage key={index} media={current} title={title} />
      </div>

      {media.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label={`${title} media`}>
          {media.map((item, i) => (
            <li key={i} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                aria-label={thumbLabel(item, i)}
                className={cn(
                  'relative block h-14 w-24 overflow-hidden rounded-md border-2 bg-surface transition-colors',
                  i === index ? 'border-accent' : 'border-transparent opacity-70 hover:opacity-100',
                )}
              >
                {thumbSrc(item) && (
                  <img
                    src={thumbSrc(item)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                )}
                {item.type !== 'image' && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-black/35 text-xs font-semibold text-white"
                  >
                    {item.type === 'embed' ? '▶ Play' : '▶'}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Stage({ media, title }: { media: ProjectMedia; title: string }) {
  if (media.type === 'embed') return <ProjectEmbed media={media} title={title} />

  if (media.type === 'video') {
    // Portrait phone captures would otherwise tower over the text beside them.
    const portrait = isPortrait(media.aspect)
    return (
      <div className={cn(portrait && 'flex justify-center bg-black')}>
        <ProjectVideo media={media} className={cn(portrait && 'max-h-[70vh] w-auto max-w-full')} />
      </div>
    )
  }

  return (
    <img
      src={media.src}
      alt={media.alt ?? title}
      decoding="async"
      className="aspect-[16/10] w-full object-cover"
    />
  )
}

const thumbSrc = (m: ProjectMedia) => (m.type === 'image' ? m.src : m.poster)

const thumbLabel = (m: ProjectMedia, i: number) =>
  m.type === 'embed' ? (m.action ?? 'Play in browser') : (m.alt ?? `Media ${i + 1}`)

function isPortrait(aspect?: string) {
  if (!aspect) return false
  const [w, h] = aspect.split('/').map((n) => parseFloat(n))
  return Boolean(w && h && h > w)
}
