import { EXPERIENCE, PROJECTS } from '@/app/lib/constant'

/** The current role and its products, each led by one fact from the CV set large. */
export function NowSection() {
  const [current] = EXPERIENCE
  const projects = PROJECTS.filter((p) => p.company === current.company)

  return (
    <section id="now" aria-labelledby="now-heading" className="scroll-mt-32 py-20 sm:scroll-mt-24">
      <h2 id="now-heading" className="text-4xl font-semibold leading-tight tracking-[-0.025em]">
        What I’m building at {current.company}
      </h2>
      <p className="mt-3 max-w-[65ch] text-ink-2">
        {current.role}, {current.dateRange}. {current.summary}
      </p>

      <div className="mt-12 grid gap-14 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="min-w-0">
            {project.fact && (
              <>
                <p className="font-jetbrains text-5xl leading-none font-medium tracking-[-0.02em] text-brand2 sm:text-[56px]">
                  {project.fact.value}
                </p>
                <p className="mt-2 text-[15px] text-ink-2">{project.fact.label}</p>
              </>
            )}
            <h3 className="mt-6 text-2xl font-semibold">{project.title}</h3>
            <p className="mt-2 max-w-[65ch] text-ink-2">{project.description}</p>
            <p className="mt-4 font-jetbrains text-[13px] text-ink-2">{project.techStack.join(', ')}</p>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                className="mt-3 inline-flex min-h-11 items-center text-brand2 underline underline-offset-4 hover:text-brand1"
              >
                Open the live app
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
