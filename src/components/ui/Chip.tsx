import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** A small, quiet label — tech stack, skills, interests. */
export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded bg-surfaceAlt px-2 py-0.5 text-sm text-leaf',
        className,
      )}
    >
      {children}
    </span>
  )
}
