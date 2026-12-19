import { SKILL_GROUPS, SKILLS } from '@/app/lib/constant'

/** The full stack, grouped the way a hiring manager scans for it. */
export function StackSection() {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="scroll-mt-32 py-20 sm:scroll-mt-24">
      <h2 id="stack-heading" className="text-4xl font-semibold leading-tight tracking-[-0.025em]">
        What I work with
      </h2>
      <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category}>
            <dt className="font-semibold">{group.label}</dt>
            <dd className="mt-2 text-ink-2">
              {SKILLS.filter((s) => s.category === group.category)
                .map((s) => s.name)
                .join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
