import { Link } from 'react-router-dom'
import { SectionHeading } from '@/components/ui'

export function NotFoundPage() {
  return (
    <div className="py-10">
      <SectionHeading level="h1" lead="That page does not exist on this site.">
        Not found
      </SectionHeading>
      <Link
        to="/"
        className="inline-flex min-h-[40px] items-center rounded-lg bg-accent px-4 text-sm font-medium text-bg transition-colors hover:bg-accent/85"
      >
        See the games
      </Link>
    </div>
  )
}
