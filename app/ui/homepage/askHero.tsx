'use client'

import { useState } from 'react'
import { Mic } from 'lucide-react'
import { ASK_QUESTIONS, CV_PATH, PERSONAL_INFO } from '@/app/lib/constant'
import { LinkButton } from '@/app/ui/link-button'

/**
 * Hero: headline, one sentence, and a liquid-glass panel where the visitor taps
 * one of three questions and reads an answer taken from the CV.
 */
export function AskHero() {
  const [picked, setPicked] = useState(0)
  const current = ASK_QUESTIONS[picked]

  return (
    <section id="top" aria-labelledby="hero-heading" className="pb-24 pt-14 text-center sm:pt-20">
      <h1
        id="hero-heading"
        className="mx-auto min-w-0 max-w-[14ch] text-5xl font-semibold leading-[1.02] tracking-[-0.035em] text-balance [overflow-wrap:break-word] sm:text-[72px]"
      >
        I build AI you can talk to.
      </h1>
      <p className="mx-auto mt-6 max-w-[40ch] text-xl text-balance text-ink-2">
        I’m the only developer at AcceliDx, a health-tech startup.
      </p>

      {/* actions sit above the panel so the hire action is on the first screen at 1280x800 */}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <LinkButton href={`mailto:${PERSONAL_INFO.email}`}>Email me</LinkButton>
        <LinkButton variant="ghost" href={CV_PATH} download>
          Download CV
        </LinkButton>
      </div>

      <div className="liquid mx-auto mt-12 max-w-[840px] rounded-[40px] p-5 text-left sm:p-7">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-brand1 text-on-accent"
          >
            <Mic className="size-[22px]" />
          </span>
          <p className="text-[15px] text-ink-2">Pick a question. The answers come from my CV.</p>
        </div>

        <div role="group" aria-label="Questions" className="mt-5 flex flex-wrap gap-2">
          {ASK_QUESTIONS.map((q, i) => (
            <button
              key={q.question}
              type="button"
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
              className="min-h-11 cursor-pointer rounded-full border border-line bg-ground-2 px-5 text-[15px] font-medium text-ink transition-colors duration-150 ease-out hover:border-brand2 active:scale-[0.98] aria-pressed:border-brand1 aria-pressed:bg-ground aria-pressed:text-brand2"
            >
              {q.question}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="mt-5 rounded-[26px] bg-ground px-6 py-5">
          {/* key restarts the entrance so each new answer settles in */}
          <div key={picked} className="animate-reply">
            <p className="text-[19px] leading-[1.55]">{current.answer}</p>
            <p className="mt-3 font-jetbrains text-[13px] text-ink-2">{current.source}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
