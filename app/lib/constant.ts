import type {
  AskQuestion,
  Education,
  Experience,
  NavLink,
  PersonalInfo,
  Project,
  Skill,
  SkillCategory,
} from '@/app/lib/types'

// ---------------------------------------------------------------------------
// Personal Info
// ---------------------------------------------------------------------------

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Mujeeb ur Rahman',
  title: 'Senior Full-Stack & AI Integration Engineer',
  email: 'mujeeburahman4582@gmail.com',
  whatsApp: '+92-3479334219',
  github: 'https://github.com/Mujeeb4582',
  linkedIn: 'https://www.linkedin.com/in/rahman-mujeeb/',
  location: 'Karachi, Pakistan. I work remotely.',
  bio: "I’m a senior full-stack and AI integration engineer with 3+ years of production work in TypeScript, Next.js, React, React Native, Node.js and Python. At AcceliDx, a Singapore health-tech startup, I was the sole developer of a women’s health app that is live with early testers, and I built real-time voice AI coaches for a smart mirror on the OpenAI Realtime API. Before that I worked on five products at Wonder Crafts and on React Native apps for a ride-hailing company and Saudi Arabia’s Ministry of Investment.",
}

// ---------------------------------------------------------------------------
// Hero questions: each answer is a fact from the CV, in my own words
// ---------------------------------------------------------------------------

export const ASK_QUESTIONS: AskQuestion[] = [
  {
    question: 'What did you build most recently?',
    answer:
      "A women’s health app at AcceliDx: web, admin panel and mobile, built in about four weeks as the sole developer and live with early testers. Before that, a voice AI coach for a smart mirror on the OpenAI Realtime API, which you can interrupt mid-sentence.",
    source: 'AcceliDx, April to December 2026',
  },
  {
    question: 'How do you test your work?',
    answer:
      "The Wellness Mirror has 6,800+ automated test cases, and six CI gates run on every pull request. On the women’s health app, 350+ pgTAP checks cover the database access rules, including that one user can’t read another user’s health data.",
    source: 'Vitest, Playwright, pgTAP, GitHub Actions',
  },
  {
    question: 'What do you build with?',
    answer:
      'TypeScript wherever I can. Next.js and React on the web, React Native and Expo on mobile, Node.js and FastAPI on the server, and Supabase with Postgres for data. I ship with Docker on Vercel and Hetzner.',
    source: 'The full list is in the stack section',
  },
]

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export const PROJECTS: Project[] = [
  {
    title: "Women’s Health Software",
    company: 'AcceliDx',
    description:
      "Cycle tracking and daily check-ins for a client, live in early access and used by the CEO, CTO and early testers. I was the sole developer of the web app, the admin panel and the Expo mobile app, which is tested on Android so far. Postgres row-level security keeps each woman’s data in her own rows, backed by 350+ pgTAP checks. Check-ins can be spoken; a self-hosted Whisper model transcribes them.",
    fact: { value: '4 weeks', label: 'to build the web, admin and mobile apps' },
    techStack: [
      'Next.js 16',
      'Expo',
      'Supabase',
      'PostgreSQL',
      'Whisper',
      'Resend',
      'Vercel',
      'pgTAP',
    ],
    liveUrl: 'https://women-health.accelidx.com',
  },
  {
    title: 'Wellness Mirror',
    company: 'AcceliDx',
    description:
      'A voice AI wellness coach for a 32-inch mirror and a phone, built on the OpenAI Realtime API. People can interrupt the coach mid-sentence, the OpenAI key never reaches the mirror, and six CI gates check, among other things, that profiles stay isolated. It is a prototype, paused before public release.',
    fact: { value: '6,800+', label: 'automated test cases' },
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'OpenAI Realtime API',
      'WebRTC',
      'Supabase',
      'pgTAP',
      'Playwright',
    ],
  },
  {
    title: 'Smart-Mirror and Health-Coach',
    company: 'AcceliDx',
    description:
      'An earlier mirror prototype and a web wellness platform, built with teammates. I led the realtime voice work and built the FastAPI backend for face and voice sign-in, the voice login with replay checks, and the lab-report upload that reads results with OCR.',
    techStack: ['FastAPI', 'Python', 'OpenAI Realtime API', 'InsightFace', 'WeSpeaker', 'Docker', 'Hetzner'],
  },
  {
    title: 'Buildable',
    company: 'Wonder Crafts',
    description:
      'An AI platform that automates professional real-estate work. I worked on the Next.js and Supabase app, the Python scrapers and the LLM features, traced with Langfuse, and deployed it on a VPS.',
    techStack: ['Next.js', 'Supabase', 'Python', 'Langfuse', 'Docker'],
    liveUrl: 'https://www.runbuildable.com/',
  },
  {
    title: 'Re-View',
    company: 'Wonder Crafts',
    description:
      'A survey platform for collecting answers to custom questions. I built features in Next.js and Ant Design on a Hasura GraphQL and Postgres backend on AWS, with Cypress tests.',
    techStack: ['Next.js', 'Ant Design', 'Hasura', 'GraphQL', 'AWS', 'Cypress'],
    liveUrl: 'https://re-view.ai/',
  },
  {
    title: 'LSTN',
    company: 'Wonder Crafts',
    description:
      'AI transcription software for the media industry, built with React, Redux and Firebase and tested end to end with Cypress.',
    techStack: ['React', 'Redux', 'Firebase', 'Cypress'],
    liveUrl: 'https://lstn.ai',
  },
  {
    title: 'WellShared',
    company: 'Wonder Crafts',
    description:
      'Contextual ad placement. I built the React and Firebase web app and the WellShared Chrome extension.',
    techStack: ['React', 'Redux', 'Firebase', 'Chrome Extension'],
    liveUrl: 'https://wellshared.ai/',
  },
  {
    title: 'Routinish',
    company: 'Wonder Crafts',
    description: 'A React Native and Firebase app for planning goals, habits and daily routines.',
    techStack: ['React Native', 'Firebase'],
  },
  {
    title: 'Ride-Hailing App',
    company: 'Techiosis',
    description:
      'An iOS and Android ride-hailing app with live driver tracking, route drawing and distance calculation on the Google Maps SDK. Ride status syncs in real time.',
    techStack: ['React Native', 'Redux', 'Zustand', 'Google Maps SDK', 'Firebase'],
  },
  {
    title: 'MISA App',
    company: 'RGX Labs',
    description:
      "A large React Native app that automates investment and licensing services for Saudi Arabia’s Ministry of Investment. I built the sign-in and access-control flows and the in-app chat, and connected the government backend APIs.",
    techStack: ['React Native', 'TypeScript', 'Zustand', 'REST APIs'],
  },
]

// ---------------------------------------------------------------------------
// Experience (products for each company come from PROJECTS)
// ---------------------------------------------------------------------------

export const EXPERIENCE: Experience[] = [
  {
    company: 'AcceliDx',
    role: 'Senior Full-Stack Web Developer',
    dateRange: 'Apr 2026 – Dec 2026',
    location: 'Remote',
    summary: "An early-stage health-tech startup in Singapore, where I owned products from the client’s spec to deployment.",
  },
  {
    company: 'Wonder Crafts',
    role: 'Full-Stack Web Developer',
    dateRange: 'May 2023 – Apr 2026',
    location: 'Remote',
    summary: 'Front end and back end on five web and mobile products in real estate, media and marketing.',
  },
  {
    company: 'Techiosis',
    role: 'React Native Developer (Part-time)',
    dateRange: 'May 2025 – Dec 2025',
    location: 'Remote',
  },
  {
    company: 'RGX Labs',
    role: 'React Native Developer (Part-time)',
    dateRange: 'Nov 2024 – Apr 2025',
    location: 'Remote',
  },
  {
    company: 'Microverse',
    role: 'Mentor (Volunteer)',
    dateRange: 'Nov 2022 – May 2023',
    location: 'Remote',
    summary:
      'I reviewed code for 8 to 10 junior developers every week over Zoom, Slack and Google Meet, and showed them cleaner ways to structure and debug their work.',
  },
]

// ---------------------------------------------------------------------------
// Education
// ---------------------------------------------------------------------------

export const EDUCATION: Education[] = [
  {
    institution: 'Microverse',
    degree: 'Full-Stack Web Development Program (Full-time)',
    location: 'San Francisco, USA (Remote)',
    note: '1,300+ hours of algorithms, data structures and full-stack work, pair programming every day, and 30+ projects.',
  },
  {
    institution: 'NUCES-FAST',
    degree: 'Electrical Engineering',
    location: 'Pakistan',
    note: "C, C++, Python, PLCs and embedded systems. Dean’s List in three semesters.",
  },
]

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------

/** Display order and headings for the stack section. */
export const SKILL_GROUPS: { category: SkillCategory; label: string }[] = [
  { category: 'LLM/AI', label: 'AI and voice' },
  { category: 'Frontend', label: 'Web' },
  { category: 'Mobile', label: 'Mobile' },
  { category: 'Backend', label: 'Backend and data' },
  { category: 'Tools', label: 'Testing and shipping' },
]

export const SKILLS: Skill[] = [
  // Frontend — core
  { name: 'React', category: 'Frontend', proficiency: 'core' },
  { name: 'Next.js', category: 'Frontend', proficiency: 'core' },
  { name: 'TypeScript', category: 'Frontend', proficiency: 'core' },
  { name: 'JavaScript', category: 'Frontend', proficiency: 'core' },
  { name: 'HTML5', category: 'Frontend', proficiency: 'core' },
  { name: 'CSS3', category: 'Frontend', proficiency: 'core' },
  { name: 'TailwindCSS', category: 'Frontend', proficiency: 'core' },
  // Frontend — proficient
  { name: 'Redux', category: 'Frontend', proficiency: 'proficient' },
  { name: 'Zustand', category: 'Frontend', proficiency: 'proficient' },
  { name: 'shadcn/ui', category: 'Frontend', proficiency: 'proficient' },
  { name: 'Ant Design', category: 'Frontend', proficiency: 'proficient' },
  { name: 'Material Tailwind', category: 'Frontend', proficiency: 'proficient' },
  { name: 'Bootstrap', category: 'Frontend', proficiency: 'proficient' },
  { name: 'SCSS', category: 'Frontend', proficiency: 'proficient' },
  // Backend — core
  { name: 'Node.js', category: 'Backend', proficiency: 'core' },
  { name: 'PostgreSQL', category: 'Backend', proficiency: 'core' },
  { name: 'Supabase', category: 'Backend', proficiency: 'core' },
  { name: 'Python', category: 'Backend', proficiency: 'core' },
  // Backend — proficient
  { name: 'Express.js', category: 'Backend', proficiency: 'proficient' },
  { name: 'FastAPI', category: 'Backend', proficiency: 'proficient' },
  { name: 'Ruby on Rails', category: 'Backend', proficiency: 'proficient' },
  { name: 'REST APIs', category: 'Backend', proficiency: 'proficient' },
  { name: 'GraphQL (Hasura)', category: 'Backend', proficiency: 'proficient' },
  { name: 'SQL', category: 'Backend', proficiency: 'proficient' },
  { name: 'Firebase', category: 'Backend', proficiency: 'proficient' },
  { name: 'MySQL', category: 'Backend', proficiency: 'proficient' },
  // Backend — familiar
  { name: 'MongoDB', category: 'Backend', proficiency: 'familiar' },
  { name: 'Ruby', category: 'Backend', proficiency: 'familiar' },
  // Mobile — core
  { name: 'React Native', category: 'Mobile', proficiency: 'core' },
  { name: 'Expo', category: 'Mobile', proficiency: 'core' },
  // Mobile — proficient
  { name: 'Google Maps SDK', category: 'Mobile', proficiency: 'proficient' },
  // LLM/AI — proficient
  { name: 'OpenAI API', category: 'LLM/AI', proficiency: 'proficient' },
  { name: 'OpenAI Realtime API', category: 'LLM/AI', proficiency: 'proficient' },
  { name: 'Whisper', category: 'LLM/AI', proficiency: 'proficient' },
  { name: 'Gemini API', category: 'LLM/AI', proficiency: 'proficient' },
  { name: 'Langfuse', category: 'LLM/AI', proficiency: 'proficient' },
  { name: 'Prompt Engineering', category: 'LLM/AI', proficiency: 'proficient' },
  { name: 'Streaming Responses', category: 'LLM/AI', proficiency: 'proficient' },
  // Tools — core
  { name: 'Git', category: 'Tools', proficiency: 'core' },
  { name: 'GitHub', category: 'Tools', proficiency: 'core' },
  { name: 'GitHub Actions', category: 'Tools', proficiency: 'core' },
  { name: 'Vercel', category: 'Tools', proficiency: 'core' },
  // Tools — proficient
  { name: 'Docker', category: 'Tools', proficiency: 'proficient' },
  { name: 'Vitest', category: 'Tools', proficiency: 'proficient' },
  { name: 'Playwright', category: 'Tools', proficiency: 'proficient' },
  { name: 'Cypress', category: 'Tools', proficiency: 'proficient' },
  { name: 'pgTAP', category: 'Tools', proficiency: 'proficient' },
  { name: 'TDD', category: 'Tools', proficiency: 'proficient' },
  { name: 'Hetzner', category: 'Tools', proficiency: 'proficient' },
  { name: 'Dokploy', category: 'Tools', proficiency: 'proficient' },
  // Tools — familiar
  { name: 'RSpec', category: 'Tools', proficiency: 'familiar' },
  { name: 'Capybara', category: 'Tools', proficiency: 'familiar' },
  { name: 'AWS', category: 'Tools', proficiency: 'familiar' },
  { name: 'Render', category: 'Tools', proficiency: 'familiar' },
  { name: 'Netlify', category: 'Tools', proficiency: 'familiar' },
]

// ---------------------------------------------------------------------------
// Navigation Links
// ---------------------------------------------------------------------------

export const NAV_LINKS: NavLink[] = [
  { label: 'Recent', href: '#recent' },
  { label: 'Before', href: '#before' },
  { label: 'Stack', href: '#stack' },
]

/** Canonical address, used by the metadata, sitemap and robots.txt. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mujeeb-portfolio-v1.vercel.app'

/** Path of the downloadable CV in /public. */
export const CV_PATH = '/mujeeb-resume.pdf'
