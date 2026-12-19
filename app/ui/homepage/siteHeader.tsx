import { CV_PATH, NAV_LINKS, PERSONAL_INFO } from '@/app/lib/constant'
import { LinkButton } from '@/app/ui/link-button'

const NAV_LINK_CLASS = 'inline-flex min-h-11 items-center text-ink-2 hover:text-ink'

/**
 * Top bar: name, section links, the CV and the hire action.
 * On phones the name and Email me share the first row and the links sit below,
 * so every link stays visible without a menu.
 */
export function SiteHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-7 gap-y-1 py-6">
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
    </header>
  )
}
