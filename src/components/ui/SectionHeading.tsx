import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** A section title with an optional one-line lead under it. */
export function SectionHeading({
  children,
  lead,
  level = 'h2',
  className,
}: {
  children: ReactNode
  lead?: ReactNode
  level?: 'h1' | 'h2'
  className?: string
}) {
  const Tag = level
  return (
    <div className={cn('mb-6', className)}>
      <Tag
        className={cn(
          'font-bold text-accent',
          level === 'h1' ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl',
        )}
      >
        {children}
      </Tag>
      {lead && <p className="mt-2 max-w-2xl text-muted">{lead}</p>}
    </div>
  )
}
