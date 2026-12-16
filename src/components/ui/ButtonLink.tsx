import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * An outbound link styled as a button. Anything not on this site (or a PDF)
 * opens in a new tab and says so to assistive tech.
 */
export function ButtonLink({
  href,
  children,
  variant = 'secondary',
  newTab,
  download,
  className,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  newTab?: boolean
  download?: boolean
  className?: string
}) {
  const external = newTab ?? (/^https?:\/\//.test(href) || href.endsWith('.pdf'))
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      {...(download ? { download: '' } : {})}
      className={cn(
        'inline-flex min-h-[40px] items-center gap-1.5 rounded px-4 text-sm font-bold transition-colors',
        variant === 'primary'
          ? 'bg-accent text-bg hover:bg-leaf'
          : 'bg-surfaceAlt text-accent hover:text-leaf',
        className,
      )}
    >
      {children}
      {external && (
        <>
          <span aria-hidden="true">↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </>
      )}
    </a>
  )
}
