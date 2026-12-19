import { AskHero } from '@/app/ui/homepage/askHero'
import { BeforeSection } from '@/app/ui/homepage/beforeSection'
import { ContactSection, SiteFooter } from '@/app/ui/homepage/contactSection'
import { NowSection } from '@/app/ui/homepage/nowSection'
import { SiteHeader } from '@/app/ui/homepage/siteHeader'
import { StackSection } from '@/app/ui/homepage/stackSection'

export default function Home() {
  return (
    // the soft teal light behind the hero is what the glass panel blurs
    <div className="min-h-screen bg-[radial-gradient(50%_50%_at_50%_45%,var(--color-glow),transparent_70%)] bg-size-[100%_1100px] bg-no-repeat">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SiteHeader />
        <main id="content">
          <AskHero />
          <NowSection />
          <BeforeSection />
          <StackSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
