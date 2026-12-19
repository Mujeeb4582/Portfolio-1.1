import { CV_PATH, PERSONAL_INFO } from '@/app/lib/constant'
import { LinkButton } from '@/app/ui/link-button'

const TEXT_LINK_CLASS = 'inline-flex min-h-11 items-center text-brand2 underline underline-offset-4 hover:text-brand1'

/** Closing liquid-glass panel with every way to get in touch. */
export function ContactSection() {
  // wa.me wants the number as digits only
  const whatsAppUrl = `https://wa.me/${PERSONAL_INFO.whatsApp.replace(/\D/g, '')}`

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="liquid mb-10 flex flex-wrap items-center justify-between gap-6 rounded-[40px] p-8 sm:p-12"
    >
      <h2
        id="contact-heading"
        className="max-w-[18ch] text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl"
      >
        Hiring for a full-stack or AI role? Let’s talk.
      </h2>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <a href={PERSONAL_INFO.linkedIn} className={TEXT_LINK_CLASS}>
          LinkedIn
        </a>
        <a href={PERSONAL_INFO.github} className={TEXT_LINK_CLASS}>
          GitHub
        </a>
        <a href={whatsAppUrl} className={TEXT_LINK_CLASS}>
          WhatsApp
        </a>
        <LinkButton href={`mailto:${PERSONAL_INFO.email}`}>Email me</LinkButton>
      </div>
    </section>
  )
}

/** Location and a second route to the CV. */
export function SiteFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 pb-10 text-sm text-ink-2">
      <p>{PERSONAL_INFO.location}</p>
      <a href={CV_PATH} download className="inline-flex min-h-11 items-center hover:text-ink">
        Download CV
      </a>
    </footer>
  )
}
