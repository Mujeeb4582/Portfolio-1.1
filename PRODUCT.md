# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers filling remote senior full-stack and AI integration roles. They scan a portfolio in under a minute to confirm the current role, recent shipped work, the stack, and how to get in touch.

## Product Purpose

The personal portfolio of Mujeeb ur Rahman, Senior Full-Stack & AI Integration Engineer. It exists to turn a recruiter's quick scan into an email. Success is a hiring conversation started from the page.

## Positioning

Sole developer of production health-tech at AcceliDx: a women's health app on web, Android and iOS, and a smart-mirror voice companion on the OpenAI Realtime API with face and voice sign-in. Few portfolios can show real-time voice AI, biometric sign-in and row-level-security testing shipped by one person.

## Operating Context

Visitors arrive from LinkedIn, Wellfound, job applications and the CV's portfolio link, on desktop and on phones. They compare the page against the downloadable CV (`public/mujeeb-resume.pdf`).

## Capabilities and Constraints

- Primary action: email to hire. Secondary: download the CV.
- Content source of truth: `app/lib/constant.ts`, kept in sync with the CV.
- Stack: Next.js (App Router), React, Tailwind CSS v4, shadcn/ui, Vitest.

## Brand Commitments

- Dark ground (`#1A1E23` / `#292F36`) with teal accent `#12F7D6` (`#98FAEC` secondary), as locked in `app/globals.css`.
- Inter for UI and headings, JetBrains Mono for code and data.

## Evidence on Hand

- Real facts from the CV: 3+ years in production, 5 products at Wonder Crafts, ~11,000 automated tests and 6 CI gates on the smart-mirror project, pre-warmed voice sessions under 300 ms, 1,300+ hours at Microverse.
- Live links: women-health.accelidx.com, runbuildable.com, re-view.ai, lstn.ai, wellshared.ai.
- Photo: `public/profile.jpg`.
- Absent, never to be invented: testimonials, client logos, usage or revenue metrics, product screenshots (none are in the repo yet).

## Product Principles

1. Current role and shipped work first; the history follows.
2. Every claim is a fact from the CV, never a made-up number.
3. Contact is one click from anywhere on the page.
4. Show the products working rather than describing them.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast 4.5:1 on every surface, including translucent ones; visible keyboard focus; reduced-motion and reduced-transparency fallbacks.
