import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** A small, quiet label — tech stack, skills, interests. */
export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs text-fg/80',
        className,
      )}
    >
      {children}
    </span>
  )
}
