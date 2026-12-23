import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  ASK_QUESTIONS,
  EXPERIENCE,
  PERSONAL_INFO,
  PROJECTS,
  SITE_URL,
  SKILL_GROUPS,
  SKILLS,
} from '@/app/lib/constant'
import robots from '@/app/robots'
import sitemap from '@/app/sitemap'
import { AskHero } from '@/app/ui/homepage/askHero'
import { BeforeSection } from '@/app/ui/homepage/beforeSection'
import { ContactSection, SiteFooter } from '@/app/ui/homepage/contactSection'
import { NowSection } from '@/app/ui/homepage/nowSection'
import { SiteHeader } from '@/app/ui/homepage/siteHeader'
import { StackSection } from '@/app/ui/homepage/stackSection'

const mailto = `mailto:${PERSONAL_INFO.email}`

describe('SEO files', () => {
  it('point robots.txt and the sitemap at the same site address', () => {
    expect(robots().sitemap).toBe(`${SITE_URL}/sitemap.xml`)
    expect(sitemap()[0].url).toBe(SITE_URL)
  })
})

describe('SiteHeader', () => {
  it('links to each section, the CV and email', () => {
    render(<SiteHeader />)
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    expect(within(nav).getByRole('link', { name: 'Recent' })).toHaveAttribute('href', '#recent')
    expect(within(nav).getByRole('link', { name: 'Before' })).toHaveAttribute('href', '#before')
    expect(within(nav).getByRole('link', { name: 'Stack' })).toHaveAttribute('href', '#stack')
    expect(within(nav).getByRole('link', { name: 'CV' })).toHaveAttribute('href', '/mujeeb-resume.pdf')
    expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', mailto)
  })
})

describe('AskHero', () => {
  it('shows the headline and the first answer by default', () => {
    render(<AskHero />)
    expect(screen.getByRole('heading', { level: 1, name: 'I build AI you can talk to.' })).toBeInTheDocument()
    expect(screen.getByText(ASK_QUESTIONS[0].answer)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: ASK_QUESTIONS[0].question })).toHaveAttribute('aria-pressed', 'true')
  })

  it('swaps the answer and pressed state when another question is picked', async () => {
    const user = userEvent.setup()
    render(<AskHero />)
    await user.click(screen.getByRole('button', { name: ASK_QUESTIONS[1].question }))
    expect(screen.getByText(ASK_QUESTIONS[1].answer)).toBeInTheDocument()
    expect(screen.queryByText(ASK_QUESTIONS[0].answer)).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: ASK_QUESTIONS[1].question })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: ASK_QUESTIONS[0].question })).toHaveAttribute('aria-pressed', 'false')
  })

  it('offers email as the primary action and the CV as a download', () => {
    render(<AskHero />)
    expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', mailto)
    const cv = screen.getByRole('link', { name: 'Download CV' })
    expect(cv).toHaveAttribute('href', '/mujeeb-resume.pdf')
    expect(cv).toHaveAttribute('download')
  })
})

describe('NowSection', () => {
  it('leads with the AcceliDx role and dates', () => {
    render(<NowSection />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('What I built at AcceliDx')
    expect(screen.getByText(/Senior Full-Stack Web Developer, Apr 2026 – Dec 2026/)).toBeInTheDocument()
  })

  it('shows only the most recent employer’s projects with their facts', () => {
    render(<NowSection />)
    const current = PROJECTS.filter((p) => p.company === EXPERIENCE[0].company)
    expect(screen.getAllByRole('article')).toHaveLength(current.length)
    current.forEach((p) => {
      expect(screen.getByRole('heading', { level: 3, name: p.title })).toBeInTheDocument()
      if (p.fact) expect(screen.getByText(p.fact.value)).toBeInTheDocument()
    })
    expect(screen.getByRole('link', { name: 'Open the live app' })).toHaveAttribute(
      'href',
      'https://women-health.accelidx.com'
    )
  })
})

describe('BeforeSection', () => {
  it('lists every earlier role with its products, linking the live ones', () => {
    render(<BeforeSection />)
    EXPERIENCE.slice(1).forEach((job) => {
      expect(screen.getByRole('heading', { level: 3, name: job.company })).toBeInTheDocument()
    })
    PROJECTS.filter((p) => p.company !== EXPERIENCE[0].company).forEach((p) => {
      if (p.liveUrl) expect(screen.getByRole('link', { name: p.title })).toHaveAttribute('href', p.liveUrl)
      else expect(screen.getByText(p.title)).toBeInTheDocument()
    })
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('4 remote roles')
  })

  it('includes education', () => {
    render(<BeforeSection />)
    expect(screen.getByText('NUCES-FAST')).toBeInTheDocument()
    expect(screen.getByText(/Full-Stack Web Development Program/)).toBeInTheDocument()
  })
})

describe('live project links', () => {
  it('links every project that has a live URL, across Now and Before', () => {
    const { container } = render(
      <>
        <NowSection />
        <BeforeSection />
      </>
    )
    const live = PROJECTS.filter((p) => p.liveUrl).map((p) => p.liveUrl)
    const hrefs = [...container.querySelectorAll('a[href^="http"]')].map((a) => a.getAttribute('href'))
    expect(hrefs.sort()).toEqual([...live].sort())
  })
})

describe('StackSection', () => {
  it('renders every skill group and every skill', () => {
    render(<StackSection />)
    SKILL_GROUPS.forEach((g) => expect(screen.getByText(g.label)).toBeInTheDocument())
    const listed = screen
      .getAllByRole('definition')
      .flatMap((dd) => (dd.textContent ?? '').split(', '))
    expect(listed.sort()).toEqual(SKILLS.map((s) => s.name).sort())
  })
})

describe('ContactSection and SiteFooter', () => {
  it('links to email, LinkedIn, GitHub and WhatsApp', () => {
    render(<ContactSection />)
    expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', mailto)
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', PERSONAL_INFO.linkedIn)
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', PERSONAL_INFO.github)
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', 'https://wa.me/923479334219')
  })

  it('footer shows the location and a CV download', () => {
    render(<SiteFooter />)
    expect(screen.getByText(PERSONAL_INFO.location)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('download')
  })
})
