import { profile } from '@/data'
import { SocialIcon } from './ui'

/** Every off-site link, on every page. */
export function Footer() {
  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <SocialLinks />
      </div>
    </footer>
  )
}

/** Icon + label links to GitHub, LinkedIn, itch.io and email. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={className ?? 'flex flex-wrap items-center gap-x-5 gap-y-2'}>
      {profile.socials.map((social) => {
        const external = !social.url.startsWith('mailto:')
        return (
          <li key={social.url}>
            <a
              href={social.url}
              {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              className="inline-flex min-h-[36px] items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
            >
              <SocialIcon name={social.icon} className="h-4 w-4 shrink-0" />
              {social.label}
              {external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
