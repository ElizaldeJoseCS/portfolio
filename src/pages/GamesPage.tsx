import { games } from '@/data'
import { CoverCard } from '@/components/CoverCard'

/** The landing page: a grid of covers, like the itch.io profile. */
export function GamesPage() {
  return (
    <>
      <h1 className="sr-only">Games</h1>
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((game) => (
          <li key={game.id}>
            <CoverCard project={game} />
          </li>
        ))}
      </ul>
    </>
  )
}
