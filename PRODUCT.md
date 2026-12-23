# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers filling remote senior full-stack and AI integration roles. They scan a portfolio in under a minute to confirm the latest role, recent shipped work, the stack, and how to get in touch.

## Product Purpose

The personal portfolio of Mujeeb ur Rahman, Senior Full-Stack & AI Integration Engineer. It exists to turn a recruiter's quick scan into an email. Success is a hiring conversation started from the page.

## Positioning

Built production health-tech at AcceliDx (Apr to Dec 2026): sole developer of a live women's health app (web, admin and an Expo mobile app, tested on Android so far), and builder of real-time voice AI coaches for a smart mirror on the OpenAI Realtime API. The earlier Smart-Mirror and Health-Coach were built with teammates, so never call them solo work.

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

- Real facts from the CV: 3+ years in production, 5 products at Wonder Crafts, 6,800+ automated test cases and 6 CI gates on the Wellness Mirror, 350+ pgTAP checks on the women's health app, 1,300+ hours at Microverse.
- Live links: women-health.accelidx.com, runbuildable.com, re-view.ai, lstn.ai, wellshared.ai.
- Photo: `public/profile.jpg`.
- Absent, never to be invented: testimonials, client logos, usage or revenue metrics, voice start times (never measured), product screenshots (none are in the repo yet).

## Product Principles

1. Latest role and shipped work first; the history follows.
2. Every claim is a fact from the CV, never a made-up number.
3. Contact is one click from anywhere on the page.
4. Show the products working rather than describing them.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast 4.5:1 on every surface, including translucent ones; visible keyboard focus; reduced-motion and reduced-transparency fallbacks.
