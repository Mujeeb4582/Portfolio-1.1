// app/lib/types.ts
// TypeScript interfaces for all portfolio data structures.
// This is the single source of truth for data shapes.
// All content constants in constant.ts must satisfy these interfaces.

export type SkillCategory = 'Frontend' | 'Backend' | 'Mobile' | 'LLM/AI' | 'Tools'
export type SkillProficiency = 'core' | 'proficient' | 'familiar'

/** One fact from the CV, set large on a project. */
export interface ProjectFact {
  value: string
  label: string
}

export interface Project {
  title: string
  /** Must match an Experience.company so the project lists under that employer. */
  company: string
  description: string
  techStack: string[]
  fact?: ProjectFact
  liveUrl?: string
}

export interface Experience {
  company: string
  role: string
  dateRange: string
  location: 'Remote'
  /** Shown when the role has no products to list, or to frame them. */
  summary?: string
}

export interface Education {
  institution: string
  degree: string
  location: string
  note?: string
}

export interface Skill {
  name: string
  category: SkillCategory
  proficiency: SkillProficiency
}

export interface PersonalInfo {
  name: string
  title: string
  email: string
  whatsApp: string
  github: string
  linkedIn: string
  location: string
  bio: string
}

/** A question a visitor can tap in the hero, answered from the CV. */
export interface AskQuestion {
  question: string
  answer: string
  source: string
}

export interface NavLink {
  label: string
  href: string
}
