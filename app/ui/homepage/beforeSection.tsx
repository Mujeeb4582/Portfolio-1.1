import { EDUCATION, EXPERIENCE, PROJECTS } from '@/app/lib/constant'

/** Earlier roles, each with the products built there, then education. */
export function BeforeSection() {
  const earlier = EXPERIENCE.slice(1)

  return (
    <section id="before" aria-labelledby="before-heading" className="scroll-mt-32 py-20 sm:scroll-mt-24">
      <h2 id="before-heading" className="text-4xl font-semibold leading-tight tracking-[-0.025em]">
        Before AcceliDx: {earlier.length} remote roles
      </h2>

      <ol className="mt-10 divide-y divide-line border-y border-line">
        {earlier.map((job) => {
          const products = PROJECTS.filter((p) => p.company === job.company)
          return (
            <li
              key={job.company}
              className="grid gap-x-12 gap-y-4 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
            >
              <div>
                <h3 className="font-semibold">{job.company}</h3>
                <p className="text-ink-2">{job.role}</p>
                <p className="mt-1 font-jetbrains text-[13px] text-ink-2">{job.dateRange}</p>
              </div>
              <div className="min-w-0 space-y-4">
                {job.summary && <p className="max-w-[65ch] text-ink-2">{job.summary}</p>}
                {products.length > 0 && (
                  <ul className="space-y-4">
                    {products.map((p) => (
                      <li key={p.title}>
                        {p.liveUrl ? (
                          <a
                            href={p.liveUrl}
                            className="font-medium text-brand2 underline underline-offset-4 hover:text-brand1"
                          >
                            {p.title}
                          </a>
                        ) : (
                          <span className="font-medium">{p.title}</span>
                        )}
                        <p className="max-w-[65ch] text-ink-2">{p.description}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      <h3 className="mt-16 text-xl font-semibold">Education</h3>
      <ul className="mt-4 grid gap-8 md:grid-cols-2">
        {EDUCATION.map((e) => (
          <li key={e.institution}>
            <p className="font-medium">{e.institution}</p>
            <p className="text-ink-2">
              {e.degree}, {e.location}
            </p>
            {e.note && <p className="mt-1 max-w-[65ch] text-ink-2">{e.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  )
}
