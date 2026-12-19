import { CV_PATH, NAV_LINKS, PERSONAL_INFO } from '@/app/lib/constant'
import { LinkButton } from '@/app/ui/link-button'

const NAV_LINK_CLASS = 'inline-flex min-h-11 items-center text-ink-2 hover:text-ink'

/**
 * Top bar: name, section links, the CV and the hire action.
 * On phones the name and Email me share the first row and the links sit below,
 * so every link stays visible without a menu. It sticks to the top so Email me is always in reach.
 */
export function SiteHeader() {
  return (
    <header className="site-bar sticky top-0 z-20 border-b border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-7 gap-y-1 px-6 py-3 sm:px-10">
        <a href="#top" className="inline-flex min-h-11 items-center font-bold text-ink">
          {PERSONAL_INFO.name}
        </a>
        <nav
          aria-label="Sections"
          className="order-last flex w-full items-center gap-x-7 text-[15px] sm:order-none sm:ml-auto sm:w-auto"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={NAV_LINK_CLASS}>
              {link.label}
            </a>
          ))}
          <a href={CV_PATH} download className={NAV_LINK_CLASS}>
            CV
          </a>
        </nav>
        <LinkButton href={`mailto:${PERSONAL_INFO.email}`}>Email me</LinkButton>
      </div>
    </header>
  )
}
